// Penjaga mutu bank soal: soal tanpa sumber resmi tidak boleh lolos.
const test = require('node:test');
const assert = require('node:assert');
const { BAGIAN, SOAL } = require('../soal.js');
test('setiap soal lengkap dan bersumber', () => {
  assert.ok(SOAL.length > 0, 'bank soal kosong');
  const id = new Set(), tanya = new Set(), bagian = new Set(BAGIAN.map(b => b.id));
  for (const s of SOAL) {
    assert.match(s.id, /^[a-z]+\d{2,}$/); assert.ok(!id.has(s.id), 'id ganda ' + s.id); id.add(s.id);
    assert.ok(!tanya.has(s.tanya), 'soal ganda ' + s.id); tanya.add(s.tanya);
    assert.ok(bagian.has(s.bagian), s.id);
    assert.equal(new Set(s.pilihan).size, 4, s.id + ' harus 4 pilihan berbeda');
    assert.ok(Number.isInteger(s.benar) && s.benar >= 0 && s.benar < 4, s.id);
    assert.ok(s.alasan.length > 30, s.id + ' tanpa pembahasan');
    assert.ok(Number.isInteger(s.hal) && s.hal > 0, s.id + ' tanpa halaman sumber');
    for (const i of s.istilah) assert.equal(i.length, 3, s.id);
  }
});
test('jawaban benar tidak ketahuan dari panjangnya', () => {
  const p = SOAL.filter(s => s.pilihan.every((x, i) => i === s.benar || x.length < s.pilihan[s.benar].length)).length;
  assert.ok(p / SOAL.length < 0.5, `${p} dari ${SOAL.length} jawaban benar adalah pilihan terpanjang`);
});
test('halaman topik sesuai dengan bank soal terbaru', () => {
  const fs = require('node:fs'), path = require('node:path'), akar = path.join(__dirname, '..');
  const html = fs.readdirSync(akar).filter(f => f.endsWith('.html')).map(f => fs.readFileSync(path.join(akar, f), 'utf8')).join('');
  const esc = s => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
  for (const s of SOAL) assert.ok(html.includes(esc(s.tanya)) && html.includes(esc(s.alasan)), s.id + ': jalankan node buat-halaman.js');
});
