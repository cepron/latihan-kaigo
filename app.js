{
  'use strict';
  const $ = id => document.getElementById(id), layar = $('layar');
  const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
  const KUNCI = 'latihan-kaigo-v1', HURUF = 'ABCD';
  const peta = new Map(SOAL.map(s => [s.id, s])), namaBagian = Object.fromEntries(BAGIAN.map(b => [b.id, b.nama]));
  let data = { riwayat: {}, sesi: null, simulasi: [] };
  try { data = Object.assign(data, JSON.parse(localStorage.getItem(KUNCI) || '{}')); } catch (e) { /* mulai dari kosong */ }
  // Soal bisa ditarik atau diperbaiki setelah sesi tersimpan.
  if (data.sesi) { data.sesi.butir = data.sesi.butir.filter(b => peta.has(b.id)); if (!data.sesi.butir.length) data.sesi = null; else data.sesi.di = Math.min(data.sesi.di, data.sesi.butir.length - 1); }
  function simpan() {
    try { localStorage.setItem(KUNCI, JSON.stringify(data)); }
    catch (e) { $('peringatan').textContent = 'Browser ini tidak bisa menyimpan kemajuanmu.'; $('peringatan').hidden = false; }
  }
  let detak;
  const tampil = html => { clearInterval(detak); layar.innerHTML = html; scrollTo(0, 0); };
  const klik = (id, f) => { const e = $(id); if (e) e.onclick = f; };
  const lingkar = (persen, isi) => `<div class="maru"><svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="43" stroke="#ffffff38" stroke-width="9"/>${persen ? `<circle cx="50" cy="50" r="43" stroke="#ff6a5c" stroke-width="9" pathLength="100" stroke-dasharray="${persen} 100"/>` : ''}</svg><div>${isi}</div></div>`;

  function beranda() {
    const k = Logika.kemajuan(SOAL, data.riwayat), salah = Logika.yangSalah(SOAL, data.riwayat).length;
    const s = data.sesi, sisa = s && s.butir.filter(b => b.jawab === null).length;
    const sim = Logika.pilihSimulasi(SOAL, UJIAN), akhir = data.simulasi[data.simulasi.length - 1];
    tampil(`<header class="kepala"><div class="lebar"><h1>Latihan Kaigo</h1>
      <div class="pahlawan">${lingkar(k.kuasai / k.total * 100, `<b>${k.kuasai}</b><small>dari ${k.total}</small>`)}
        <div><h2>${k.kuasai ? 'soal sudah kamu kuasai' : 'Siap ujian SSW perawat lansia'}</h2><p>Soal dianggap dikuasai setelah dijawab benar dua kali berturut-turut.</p></div></div>
      ${s ? `<button id="lanjut" class="utama">Lanjutkan ${s.mode === 'simulasi' ? 'simulasi' : 'latihan'}, sisa ${sisa} soal</button>` : '<button id="latih" class="utama">Latihan 10 soal</button>'}
      <div class="duo"><button id="salah" class="tepi" ${salah ? '' : 'disabled'}>${salah ? `Ulangi ${salah} yang salah` : 'Belum ada yang salah'}</button><button id="simulasi" class="tepi">Simulasi ujian</button></div>
      </div></header>
      <main class="lebar isi"><h2>Latihan per bagian</h2><div class="topik">${BAGIAN.map(b => { const x = Logika.kemajuan(SOAL, data.riwayat, b.id); return `<button data-b="${b.id}"><b>${esc(b.nama)}</b><span>${x.kuasai}/${x.total}</span><small lang="ja">${esc(b.jepang)}</small><i><u style="width:${x.kuasai / x.total * 100}%"></u></i></button>`; }).join('')}</div>
      <p class="redup" style="margin-top:18px">Ujian aslinya ${UJIAN.bagian.reduce((n, b) => n + b.jumlah, 0)} soal dalam ${UJIAN.menit} menit, lulus dengan nilai ${UJIAN.lulus * 100}% atau lebih. ${sim.penuh ? '' : `Simulasi di sini memakai ${sim.soal.length} soal dalam ${sim.menit} menit dengan perbandingan bagian yang mendekati.`}${akhir ? ` Simulasi terakhirmu: ${akhir.persen}%.` : ''}</p></main>`);
    const mulai = (mode, soal, o) => { data.sesi = Logika.buatSesi(mode, soal, { kini: Date.now(), ...o }); simpan(); lanjut(); };
    klik('lanjut', lanjut);
    klik('latih', () => mulai('latihan', Logika.pilihLatihan(SOAL, data.riwayat, 10, Date.now())));
    klik('salah', () => mulai('latihan', Logika.acak(Logika.yangSalah(SOAL, data.riwayat)).slice(0, 10)));
    klik('simulasi', () => { const x = Logika.pilihSimulasi(SOAL, UJIAN); mulai('simulasi', x.soal, { menit: x.menit }); });
    layar.querySelectorAll('[data-b]').forEach(e => { e.onclick = () => mulai('latihan', Logika.pilihLatihan(SOAL.filter(x => x.bagian === e.dataset.b), data.riwayat, 10, Date.now())); });
  }

  const pembahasan = s => `<p>${esc(s.alasan)}</p>${s.istilah.length ? `<dl>${s.istilah.map(i => `<div><dt lang="ja">${esc(i[0])}</dt><dd><span lang="ja">${esc(i[1])}</span>, ${esc(i[2])}</dd></div>`).join('')}</dl>` : ''}<p class="sumber">Sumber: ${esc(SUMBER.nama)}, halaman ${s.hal}. <button class="tautan" data-lapor="${s.id}">Laporkan soal</button></p>`;

  function lanjut() {
    const s = data.sesi, sim = s.mode === 'simulasi';
    if (sim && Date.now() >= s.batas) return selesai();
    const b = s.butir[s.di], q = peta.get(b.id), buka = !sim && b.jawab !== null, habis = s.di === s.butir.length - 1;
    tampil(`<header class="kepala kecil"><div class="lebar"><div class="bar"><button id="keluar" class="tepi">Keluar</button><span>Soal ${s.di + 1} dari ${s.butir.length}</span>${sim ? '<span id="jam" role="timer"></span>' : '<span></span>'}</div><div class="batang"><u style="width:${(s.di + 1) / s.butir.length * 100}%"></u></div></div></header>
      <main class="lebar isi"><p class="redup">${esc(namaBagian[q.bagian])}</p><h2 class="tanya">${esc(q.tanya)}</h2>
      <div class="pilihan">${b.urut.map((asli, i) => { const betul = buka && asli === q.benar, keliru = buka && asli === b.jawab && !betul; return `<button data-p="${asli}" ${buka ? 'disabled' : ''} ${sim ? `aria-pressed="${b.jawab === asli}"` : ''} class="${betul ? 'betul' : keliru ? 'keliru' : ''}"><span>${HURUF[i]}</span><div>${betul ? '<em>Jawaban benar</em>' : keliru ? '<em>Jawabanmu</em>' : ''}${esc(q.pilihan[asli])}</div></button>`; }).join('')}</div>
      ${buka ? `<section class="bahas" id="bahas" role="status"><h2>${b.jawab === q.benar ? 'Benar' : 'Belum tepat'}</h2>${pembahasan(q)}</section>` : ''}
      ${sim ? `<div class="maju"><button id="mundur" class="tepi" ${s.di ? '' : 'disabled'}>Kembali</button><button id="terus" class="utama">${habis ? 'Selesai dan lihat nilai' : 'Berikutnya'}</button></div><p id="kosong" class="redup" role="status"></p>` : buka ? `<div class="maju"><button id="terus" class="utama">${habis ? 'Lihat hasil' : 'Soal berikutnya'}</button></div>` : ''}</main>`);
    layar.querySelectorAll('[data-p]').forEach(e => { e.onclick = () => {
      b.jawab = Number(e.dataset.p);
      if (!sim) Logika.catat(data.riwayat, q.id, b.jawab === q.benar, Date.now());
      simpan();
      if (sim) layar.querySelectorAll('[data-p]').forEach(x => x.setAttribute('aria-pressed', x === e));
      else { const y = scrollY; lanjut(); scrollTo(0, y); $('bahas').scrollIntoView({ block: 'nearest' }); $('terus').focus({ preventScroll: true }); }
    }; });
    klik('keluar', () => { simpan(); beranda(); });
    klik('mundur', () => { s.di--; simpan(); lanjut(); });
    let diingatkan = false;
    klik('terus', () => {
      if (!habis) { s.di++; simpan(); return lanjut(); }
      const lewat = s.butir.filter(x => x.jawab === null).length;
      if (sim && lewat && !diingatkan) { diingatkan = true; $('kosong').textContent = `Masih ada ${lewat} soal kosong. Tekan Selesai sekali lagi untuk tetap mengakhiri.`; return; }
      selesai();
    });
    if (sim) {
      const jam = () => { const t = Math.max(0, Math.ceil((s.batas - Date.now()) / 1000)); $('jam').textContent = `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`; if (!t) selesai(); };
      jam(); if (data.sesi) detak = setInterval(jam, 1000);
    }
  }

  function selesai() {
    clearInterval(detak);
    const s = data.sesi, sim = s.mode === 'simulasi', n = Logika.nilai(s, SOAL, UJIAN.lulus);
    if (sim) {
      s.butir.forEach(b => { if (b.jawab !== null) Logika.catat(data.riwayat, b.id, b.jawab === peta.get(b.id).benar, Date.now()); });
      data.simulasi.push({ kapan: Date.now(), persen: n.persen, benar: n.benar, total: n.total });
      data.simulasi = data.simulasi.slice(-50);
    }
    data.sesi = null; simpan();
    tampil(`<header class="kepala"><div class="lebar"><h1>${sim ? 'Hasil simulasi' : 'Hasil latihan'}</h1><div style="margin-top:18px"><p class="angka">${sim ? n.persen + '%' : `${n.benar}/${n.total}`}</p><p style="margin-top:8px">${sim ? `${n.benar} dari ${n.total} benar. ${n.lulus ? 'Di atas batas lulus' : 'Di bawah batas lulus'} ${UJIAN.lulus * 100}%.` : n.benar === n.total ? 'Semua benar.' : 'Soal yang salah akan muncul lagi lebih dulu.'}</p></div></div></header>
      <main class="lebar isi">${sim ? `<h2>Nilai per bagian</h2><div style="margin:10px 0 28px">${BAGIAN.filter(b => n.per[b.id]).map(b => `<p style="margin-top:10px" class="bar"><span>${esc(b.nama)}</span><b>${n.per[b.id].benar}/${n.per[b.id].total}</b></p><div class="batang"><u style="width:${n.per[b.id].benar / n.per[b.id].total * 100}%"></u></div>`).join('')}</div>` : ''}
      <h2>Bahas lagi</h2><div class="ulas">${s.butir.map(b => { const q = peta.get(b.id), ok = b.jawab === q.benar; return `<details><summary>${ok ? 'Benar' : b.jawab === null ? 'Kosong' : 'Salah'}: ${esc(q.tanya)}</summary><p><b>Jawaban:</b> ${esc(q.pilihan[q.benar])}</p>${ok || b.jawab === null ? '' : `<p><b>Jawabanmu:</b> ${esc(q.pilihan[b.jawab])}</p>`}${pembahasan(q)}</details>`; }).join('')}</div>
      <div class="maju"><button id="pulang" class="utama">Kembali ke beranda</button></div></main>`);
    klik('pulang', beranda);
  }

  // ---------- Lapor soal ----------
  let dilapor;
  layar.addEventListener('click', e => { const t = e.target.closest('[data-lapor]'); if (!t) return; dilapor = t.dataset.lapor; $('lapor-isi').value = ''; $('lapor-hasil').textContent = ''; $('d-lapor').showModal(); });
  $('lapor-tutup').onclick = () => $('d-lapor').close();
  $('lapor-kirim').textContent = LAPOR.whatsapp || LAPOR.email ? 'Kirim laporan' : 'Salin laporan';
  $('f-lapor').onsubmit = async e => {
    e.preventDefault();
    const isi = `Laporan soal ${dilapor} (Latihan Kaigo)\nSoal: ${peta.get(dilapor).tanya}\nMasalah: ${$('lapor-isi').value.trim()}`;
    if (LAPOR.whatsapp) open(`https://wa.me/${LAPOR.whatsapp}?text=${encodeURIComponent(isi)}`, '_blank', 'noopener');
    else if (LAPOR.email) location.href = `mailto:${LAPOR.email}?subject=${encodeURIComponent('Laporan soal ' + dilapor)}&body=${encodeURIComponent(isi)}`;
    else { try { await navigator.clipboard.writeText(isi); $('lapor-hasil').textContent = 'Laporan tersalin. Kirimkan ke pembuat aplikasi.'; } catch (x) { $('lapor-isi').value = isi; $('lapor-isi').select(); $('lapor-hasil').textContent = 'Salin teks di atas, lalu kirimkan ke pembuat aplikasi.'; } return; }
    $('lapor-hasil').textContent = 'Selesaikan pengiriman di aplikasi yang terbuka.';
  };

  if (IKLAN.client && IKLAN.slot) {
    const sk = document.createElement('script'); sk.async = true; sk.crossOrigin = 'anonymous';
    sk.src = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=' + encodeURIComponent(IKLAN.client); document.head.append(sk);
    const ins = document.createElement('ins'); ins.className = 'adsbygoogle'; Object.assign(ins.dataset, { adClient: IKLAN.client, adSlot: IKLAN.slot });
    $('iklan').replaceChildren(ins); (window.adsbygoogle = window.adsbygoogle || []).push({});
  }
  beranda();
  if ('serviceWorker' in navigator && !window.claude && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').catch(() => {});
}
