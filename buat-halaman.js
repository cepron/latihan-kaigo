// Membuat halaman yang bisa ditemukan Google (satu per topik) dan kebijakan privasi.
// Jalankan setiap kali soal.js atau config.js berubah:  node buat-halaman.js https://alamat-situs/
const fs = require('fs'), path = require('path'), vm = require('vm');
const { SOAL, BAGIAN, SUMBER, UJIAN } = require('./soal.js');
const situs = process.argv[2] ? process.argv[2].replace(/\/*$/, '/') : '';
const jendela = {}; vm.runInNewContext(fs.readFileSync(path.join(__dirname, 'config.js'), 'utf8'), { window: jendela });
const { IKLAN, LAPOR } = jendela;
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const nama = { dasar: 'dasar-perawatan-lansia', tubuh: 'mekanisme-mental-dan-tubuh', komunikasi: 'keterampilan-komunikasi', dukungan: 'dukungan-kehidupan', praktik: 'soal-praktik' };
const iklan = IKLAN.client && IKLAN.slot ? `<aside id="iklan" aria-label="Iklan"><ins class="adsbygoogle" data-ad-client="${esc(IKLAN.client)}" data-ad-slot="${esc(IKLAN.slot)}"></ins></aside><script async crossorigin="anonymous" src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${esc(IKLAN.client)}"></script><script>(adsbygoogle=window.adsbygoogle||[]).push({})</script>` : '';

function halaman(berkas, judul, ringkas, isi) {
  fs.writeFileSync(path.join(__dirname, berkas), `<!DOCTYPE html>
<html lang="id"><head><meta charset="utf-8"><title>${esc(judul)}</title>
<meta name="description" content="${esc(ringkas)}">
<meta name="viewport" content="width=device-width,initial-scale=1">
${situs ? `<link rel="canonical" href="${esc(situs + berkas)}">\n` : ''}<link rel="icon" href="icon-192.png"><link rel="stylesheet" href="style.css"></head>
<body><header class="kepala"><div class="lebar"><p><a href="./">Latihan Kaigo</a></p><h1 class="besar">${esc(judul)}</h1></div></header>
<main class="lebar isi artikel">${isi}</main>${iklan}
<footer>Aplikasi latihan mandiri, bukan aplikasi resmi penyelenggara ujian. Soal disusun dari buku materi resmi dan belum diperiksa pengajar kaigo. <a href="./">Buka aplikasi</a> <a href="kebijakan-privasi.html">Kebijakan privasi</a></footer></body></html>
`);
}

const jumlahUjian = UJIAN.bagian.reduce((n, b) => n + b.jumlah, 0);
for (const b of BAGIAN) {
  const s = SOAL.filter(x => x.bagian === b.id);
  halaman(nama[b.id] + '.html', `Contoh soal SSW kaigo: ${b.nama.toLowerCase().replace('soal praktik: ', '')}`,
    `${s.length} contoh soal SSW kaigo (Tokutei Ginou perawat lansia) bagian ${b.nama.toLowerCase()}, lengkap dengan jawaban, pembahasan bahasa Indonesia, dan istilah Jepang.`,
    `<p>Bagian <span lang="ja">${b.jepang}</span> berisi ${b.jumlah} dari ${jumlahUjian} soal pada ujian keterampilan SSW kaigo. Berikut ${s.length} soal latihan dengan jawaban dan pembahasannya.</p>
<p><a class="ajak" href="./">Kerjakan sebagai kuis</a></p>
${s.map((q, i) => { const g = i % 4, p = q.pilihan.slice(1); p.splice(g, 0, q.pilihan[0]); // letak jawaban digilir, tetap sama setiap kali dibuat
      return `<section><h2>${i + 1}. ${esc(q.tanya)}</h2><ol type="A">${p.map(x => `<li>${esc(x)}</li>`).join('')}</ol><details><summary>Lihat jawaban</summary><p><b>${'ABCD'[g]}. ${esc(q.pilihan[0])}</b></p><p>${esc(q.alasan)}</p>${q.istilah.length ? `<ul>${q.istilah.map(t => `<li><b lang="ja">${esc(t[0])}</b> (<span lang="ja">${esc(t[1])}</span>): ${esc(t[2])}</li>`).join('')}</ul>` : ''}<p class="sumber">Sumber: <a href="${SUMBER.alamat}">${esc(SUMBER.nama)}</a>, halaman ${q.hal}.</p></details></section>`; }).join('\n')}
<h2>Bagian lain</h2><ul>${BAGIAN.filter(x => x !== b).map(x => `<li><a href="${nama[x.id]}.html">${esc(x.nama)}</a></li>`).join('')}</ul>`);
}

halaman('kebijakan-privasi.html', 'Kebijakan privasi', 'Data apa yang disimpan aplikasi Latihan Kaigo dan untuk apa.',
  `<p>Latihan Kaigo bisa dipakai tanpa akun, dan tidak meminta nama atau nomor telepon.</p>
<h2>Data yang disimpan di HP kamu</h2><p>Jawaban, kemajuan, dan nilai simulasi disimpan di browser HP kamu. Kami tidak menerima data itu. Kamu bisa menghapusnya lewat pengaturan data situs di browser.</p>
<h2>Penyedia hosting</h2><p>Seperti situs lain, penyedia hosting dapat mencatat data teknis kunjungan, misalnya alamat IP, untuk keamanan layanan.</p>
<h2>Iklan</h2>${IKLAN.client ? `<p>Situs ini menampilkan iklan dari Google. Google dan mitranya memakai cookie untuk menayangkan iklan berdasarkan kunjungan kamu ke situs ini atau situs lain. Kamu bisa mematikan iklan yang dipersonalisasi di <a href="https://adssettings.google.com">Setelan Iklan Google</a>. Penjelasan cara Google memakai data ada di <a href="https://policies.google.com/technologies/partner-sites">halaman kebijakan Google</a>.</p>` : '<p>Saat ini situs belum menampilkan iklan. Halaman ini akan diperbarui sebelum iklan dipasang.</p>'}
<h2>Laporan soal</h2><p>${LAPOR.email ? `Kalau kamu mengirim laporan, kami menerima alamat email dan isi pesanmu, dan memakainya hanya untuk memperbaiki soal. Hubungi kami di <a href="mailto:${esc(LAPOR.email)}">${esc(LAPOR.email)}</a>.` : 'Tombol laporan hanya menyalin teks di HP kamu. Tidak ada yang terkirim otomatis.'}</p>`);

if (situs) {
  const semua = ['', ...Object.values(nama).map(n => n + '.html'), 'kebijakan-privasi.html'];
  fs.writeFileSync(path.join(__dirname, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${semua.map(u => `<url><loc>${esc(situs + u)}</loc></url>`).join('\n')}\n</urlset>\n`);
}
console.log('Selesai:', Object.values(nama).length, 'halaman topik dan kebijakan privasi.', situs ? 'sitemap.xml dibuat.' : 'Tambahkan alamat situs untuk membuat sitemap.xml.');
