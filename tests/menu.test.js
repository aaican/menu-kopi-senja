const test = require("node:test");
const assert = require("node:assert");
const { KONDISI, WAKTU, MENU, tentukanKondisi, tentukanWaktu, rekomendasi } = require("../js/menu.js");

const semuaKondisi = Object.keys(KONDISI);
const semuaWaktu = Object.keys(WAKTU);

test("setiap kombinasi cuaca × waktu × filter suhu menghasilkan tepat 3 menu unik", () => {
  for (const k of semuaKondisi)
    for (const w of [undefined, ...semuaWaktu])
      for (const s of [undefined, "panas", "dingin"]) {
        const hasil = rekomendasi(k, { waktu: w, suhu: s });
        assert.strictEqual(hasil.length, 3, `${k}/${w}/${s}`);
        assert.strictEqual(new Set(hasil.map((r) => r.menu.id)).size, 3);
        if (s) hasil.forEach((r) => assert.strictEqual(r.menu.suhu, s));
      }
});

test("tanpa filter suhu, semua rekomendasi cocok dengan cuaca", () => {
  for (const k of semuaKondisi)
    for (const w of semuaWaktu)
      rekomendasi(k, { waktu: w }).forEach((r) => {
        assert.strictEqual(r.kurangCocok, false);
        assert.ok(r.menu.skor[k] >= 3, `${r.menu.nama} kurang cocok untuk ${k}`);
      });
});

test("mode acak tetap memberi 3 menu yang cocok", () => {
  for (const k of semuaKondisi)
    for (let i = 0; i < 50; i++) {
      const hasil = rekomendasi(k, { acak: Math.random });
      assert.strictEqual(hasil.length, 3);
      hasil.forEach((r) => assert.ok(r.menu.skor[k] >= 3));
    }
});

test("cuaca panas → minuman dingin, hujan/badai → minuman panas", () => {
  rekomendasi("panas").forEach((r) => assert.strictEqual(r.menu.suhu, "dingin"));
  rekomendasi("hujan").forEach((r) => assert.strictEqual(r.menu.suhu, "panas"));
  rekomendasi("badai").forEach((r) => assert.strictEqual(r.menu.suhu, "panas"));
});

test("waktu menaikkan menu favoritnya", () => {
  // Saat berawan dan sore, "Awan Kapas yang Melamun" (favorit pagi & sore) tetap di 3 besar.
  const nama = (opsi) => rekomendasi("berawan", opsi).map((r) => r.menu.id);
  assert.ok(nama({ waktu: "sore" }).includes("awan-kapas-melamun"));
  const sore = rekomendasi("cerah", { waktu: "sore" });
  const siang = rekomendasi("cerah", { waktu: "siang" });
  assert.notDeepStrictEqual(sore.map((r) => r.menu.id), siang.map((r) => r.menu.id));
});

test("filter suhu yang bertentangan dengan cuaca menandai menu kurang cocok", () => {
  const hasil = rekomendasi("panas", { suhu: "panas" });
  assert.ok(hasil.every((r) => r.kurangCocok));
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

test("tentukanWaktu memetakan jam dengan benar", () => {
  assert.strictEqual(tentukanWaktu(5), "pagi");
  assert.strictEqual(tentukanWaktu(10), "pagi");
  assert.strictEqual(tentukanWaktu(11), "siang");
  assert.strictEqual(tentukanWaktu(15), "sore");
  assert.strictEqual(tentukanWaktu(18), "sore");
  assert.strictEqual(tentukanWaktu(19), "malam");
  assert.strictEqual(tentukanWaktu(0), "malam");
  assert.strictEqual(tentukanWaktu(4), "malam");
});

test("data menu lengkap dan nama unik", () => {
  assert.strictEqual(new Set(MENU.map((m) => m.nama)).size, MENU.length);
  MENU.forEach((m) => {
    semuaKondisi.forEach((k) => assert.ok(k in m.skor, `${m.nama}:${k}`));
    assert.ok(m.waktu.length > 0 && m.waktu.every((w) => w in WAKTU), m.nama);
  });
});
