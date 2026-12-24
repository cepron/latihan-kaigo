// Jalankan: node --test tests/*.test.js
const test = require('node:test');
const assert = require('node:assert');
const { Logika: L } = require('../logika.js');
const kini = 1e12, hari = 864e5;
const bank = (a, b) => [...Array(a)].map((_, i) => ({ id: 'a' + i, bagian: 'a', pilihan: [1, 2, 3, 4], benar: 1 })).concat([...Array(b)].map((_, i) => ({ id: 'b' + i, bagian: 'b', pilihan: [1, 2, 3, 4], benar: 0 })));
const format = { menit: 60, bagian: [{ id: 'a', jumlah: 40 }, { id: 'b', jumlah: 5 }] };

test('simulasi penuh memakai susunan ujian', () => {
  const s = L.pilihSimulasi(bank(50, 9), format);
  assert.equal(s.soal.length, 45); assert.equal(s.menit, 60); assert.equal(s.penuh, true);
  assert.equal(new Set(s.soal.map(x => x.id)).size, 45);
});
test('bank kecil: simulasi menyusut sebanding', () => {
  const s = L.pilihSimulasi(bank(20, 3), format);
  assert.equal(s.soal.filter(x => x.bagian === 'a').length, 20);
  assert.equal(s.soal.filter(x => x.bagian === 'b').length, 2);
  assert.equal(s.menit, 30); assert.equal(s.penuh, false);
});
test('latihan mendahulukan soal yang salah, lalu yang baru', () => {
  const r = { a0: { n: 1, b: 0, kotak: 0, akhir: kini }, a1: { n: 1, b: 1, kotak: 1, akhir: kini }, a2: { n: 1, b: 1, kotak: 1, akhir: kini - 2 * hari } };
  const p = L.pilihLatihan(bank(5, 0), r, 5, kini).map(s => s.id);
  assert.deepEqual(p.slice(0, 2).sort(), ['a0', 'a2']); assert.equal(p[4], 'a1');
});
test('salah mengembalikan ke kotak awal', () => {
  const r = {};
  L.catat(r, 'x', true, 1); L.catat(r, 'x', true, 2); assert.equal(r.x.kotak, 2);
  L.catat(r, 'x', false, 3); assert.deepEqual(r.x, { n: 3, b: 2, kotak: 0, akhir: 3 });
});
test('batas lulus tepat di 60 persen, tidak dibulatkan ke atas', () => {
  const b = bank(45, 0), s = L.buatSesi('simulasi', b, { kini, menit: 60 });
  s.butir.forEach((x, i) => { x.jawab = i < 27 ? 1 : 0; });
  assert.equal(L.nilai(s, b, 0.6).lulus, true);
  s.butir[0].jawab = null;
  assert.equal(L.nilai(s, b, 0.6).lulus, false); assert.equal(L.nilai(s, b, 0.6).persen, 57);
});
test('pilihan diacak tanpa hilang', () => {
  const s = L.buatSesi('latihan', bank(3, 0), { kini });
  s.butir.forEach(b => assert.deepEqual(b.urut.slice().sort(), [0, 1, 2, 3]));
});
