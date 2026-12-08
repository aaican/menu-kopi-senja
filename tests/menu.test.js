const test = require("node:test");
const assert = require("node:assert");
const { KONDISI, MENU, tentukanKondisi, rekomendasi } = require("../js/menu.js");

test("setiap kondisi menghasilkan tepat 3 rekomendasi unik", () => {
  for (const k of Object.keys(KONDISI)) {
    const hasil = rekomendasi(k);
    assert.strictEqual(hasil.length, 3, k);
    assert.strictEqual(new Set(hasil.map((m) => m.id)).size, 3, k);
  }
});

test("mode acak tetap memberi 3 menu yang cocok", () => {
  for (const k of Object.keys(KONDISI)) {
    for (let i = 0; i < 50; i++) {
      const hasil = rekomendasi(k, 3, Math.random);
      assert.strictEqual(hasil.length, 3);
      hasil.forEach((m) => assert.ok(m.skor[k] >= 3, `${m.nama} kurang cocok untuk ${k}`));
    }
  }
});

test("cuaca panas merekomendasikan minuman dingin, hujan merekomendasikan minuman panas", () => {
  rekomendasi("panas").forEach((m) => assert.strictEqual(m.suhu, "dingin"));
  rekomendasi("hujan").forEach((m) => assert.strictEqual(m.suhu, "panas"));
  rekomendasi("badai").forEach((m) => assert.strictEqual(m.suhu, "panas"));
});

test("tentukanKondisi memetakan kode WMO dengan benar", () => {
  assert.strictEqual(tentukanKondisi(0, 33), "panas");
  assert.strictEqual(tentukanKondisi(0, 26), "cerah");
  assert.strictEqual(tentukanKondisi(3, 26), "berawan");
  assert.strictEqual(tentukanKondisi(45, 24), "berawan");
  assert.strictEqual(tentukanKondisi(61, 25), "hujan");
  assert.strictEqual(tentukanKondisi(81, 27), "hujan");
  assert.strictEqual(tentukanKondisi(95, 25), "badai");
  assert.strictEqual(tentukanKondisi(1, 15), "dingin");
  assert.strictEqual(tentukanKondisi(73, 0), "dingin");
});

test("nama menu unik dan setiap menu punya skor untuk semua kondisi", () => {
  assert.strictEqual(new Set(MENU.map((m) => m.nama)).size, MENU.length);
  MENU.forEach((m) => Object.keys(KONDISI).forEach((k) => assert.ok(k in m.skor, `${m.nama}:${k}`)));
});
