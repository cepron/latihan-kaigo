// Aturan latihan dan simulasi. Tidak menyentuh layar, jadi bisa diuji dengan Node.
(function (root) {
  'use strict';
  const HARI = 864e5;
  // Jarak ulang per kotak: salah kembali ke kotak 0, benar naik satu kotak.
  const JEDA = [0, 1, 3, 7, 21];

  function acak(a, rng = Math.random) {
    a = a.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  }
  const jatuhTempo = (r, kini) => r && kini - r.akhir >= JEDA[r.kotak] * HARI;

  // Urutan latihan: yang sudah waktunya diulang, lalu yang belum pernah, lalu yang paling lama tidak dibuka.
  function pilihLatihan(bank, riwayat, n, kini, rng) {
    const kelas = s => { const r = riwayat[s.id]; return !r ? 1 : jatuhTempo(r, kini) ? 0 : 2; };
    return acak(bank, rng).sort((a, b) => kelas(a) - kelas(b) || (kelas(a) === 2 ? riwayat[a.id].akhir - riwayat[b.id].akhir : 0)).slice(0, n);
  }
  const yangSalah = (bank, riwayat) => bank.filter(s => riwayat[s.id] && riwayat[s.id].kotak === 0);

  // Simulasi mengikuti susunan ujian. Kalau bank soal belum cukup, jumlah dan waktunya menyusut sebanding.
  function pilihSimulasi(bank, format, rng) {
    const soal = [];
    const muat = Math.min(1, ...format.bagian.map(b => bank.filter(s => s.bagian === b.id).length / b.jumlah));
    for (const b of format.bagian) soal.push(...acak(bank.filter(s => s.bagian === b.id), rng).slice(0, Math.floor(b.jumlah * muat)));
    const penuh = format.bagian.reduce((n, b) => n + b.jumlah, 0);
    return { soal, menit: Math.ceil(format.menit * soal.length / penuh), penuh: soal.length === penuh };
  }

  // Sesi menyimpan urutan pilihan yang diacak supaya jawaban tidak dihafal dari hurufnya.
  function buatSesi(mode, soal, { kini, menit = 0, rng } = {}) {
    return { mode, mulai: kini, batas: menit ? kini + menit * 6e4 : 0, di: 0,
      butir: soal.map(s => ({ id: s.id, urut: acak(s.pilihan.map((_, i) => i), rng), jawab: null })) };
  }

  function catat(riwayat, id, betul, kini) {
    const r = riwayat[id] || { n: 0, b: 0, kotak: 0, akhir: 0 };
    riwayat[id] = { n: r.n + 1, b: r.b + (betul ? 1 : 0), kotak: betul ? Math.min(r.kotak + 1, JEDA.length - 1) : 0, akhir: kini };
  }

  function nilai(sesi, bank, lulus) {
    const peta = new Map(bank.map(s => [s.id, s])), per = {};
    let benar = 0, total = 0;
    for (const b of sesi.butir) {
      const s = peta.get(b.id);
      if (!s) continue; // soal ditarik setelah sesi dibuat
      const p = per[s.bagian] || (per[s.bagian] = { benar: 0, total: 0 });
      p.total++; total++;
      if (b.jawab === s.benar) { p.benar++; benar++; }
    }
    return { benar, total, persen: total ? Math.floor(benar / total * 100) : 0, lulus: total > 0 && benar / total >= lulus, per };
  }

  // Dikuasai = benar minimal dua kali berturut-turut di hari berbeda atau sesi berbeda.
  function kemajuan(bank, riwayat, bagian) {
    const s = bagian ? bank.filter(x => x.bagian === bagian) : bank;
    return { total: s.length, kuasai: s.filter(x => riwayat[x.id] && riwayat[x.id].kotak >= 2).length, dicoba: s.filter(x => riwayat[x.id]).length };
  }
  root.Logika = { acak, pilihLatihan, yangSalah, pilihSimulasi, buatSesi, catat, nilai, kemajuan };
})(typeof module !== 'undefined' ? module.exports : window);
