/*
 * Daftar menu Kopi Senja — semua nama dan racikan fiktif.
 * Setiap menu punya skor kecocokan (0–5) untuk tiap kondisi cuaca.
 */
(function (root) {
  "use strict";

  const KONDISI = {
    panas:   { label: "Panas Terik",   ikon: "🔥", sapaan: "Matahari lagi semangat banget. Yang dingin-dingin dulu, ya." },
    cerah:   { label: "Cerah",         ikon: "☀️", sapaan: "Langit bersih, cocok buat kopi yang ceria." },
    berawan: { label: "Berawan",       ikon: "☁️", sapaan: "Awan lagi rebahan. Kopi yang kalem pas buat nemenin." },
    hujan:   { label: "Hujan",         ikon: "🌧️", sapaan: "Rintik di luar, hangat di dalam cangkir." },
    badai:   { label: "Badai Petir",   ikon: "⛈️", sapaan: "Di luar bergemuruh. Diam di sini, pesan yang paling menghangatkan." },
    dingin:  { label: "Dingin Menggigit", ikon: "🥶", sapaan: "Udara menggigit. Saatnya kopi yang memeluk dari dalam." },
  };

  const MENU = [
    {
      id: "gerimis-di-ujung-sendok",
      nama: "Gerimis di Ujung Sendok",
      deskripsi: "Kopi tubruk gula aren dengan taburan kayu manis yang turun pelan seperti hujan pertama.",
      suhu: "panas", harga: 24000,
      skor: { panas: 0, cerah: 2, berawan: 3, hujan: 5, badai: 4, dingin: 4 },
    },
    {
      id: "pelukan-jahe-nenek-sihir",
      nama: "Pelukan Jahe Nenek Sihir",
      deskripsi: "Espresso, susu kental, jahe bakar, dan sejumput rempah rahasia yang katanya bisa mengusir masuk angin.",
      suhu: "panas", harga: 28000,
      skor: { panas: 0, cerah: 1, berawan: 2, hujan: 5, badai: 5, dingin: 5 },
    },
    {
      id: "petir-dalam-poci",
      nama: "Petir dalam Poci",
      deskripsi: "Double shot robusta Temanggung, cokelat hitam, dan cabai rawit tipis. Menyetrum, tapi sopan.",
      suhu: "panas", harga: 32000,
      skor: { panas: 0, cerah: 1, berawan: 2, hujan: 4, badai: 5, dingin: 4 },
    },
    {
      id: "selimut-kabut-merapi",
      nama: "Selimut Kabut Merapi",
      deskripsi: "Latte oat dengan busa tebal beraroma vanila bakar, selembut kabut pagi di lereng gunung.",
      suhu: "panas", harga: 30000,
      skor: { panas: 0, cerah: 2, berawan: 4, hujan: 4, badai: 3, dingin: 5 },
    },
    {
      id: "surat-cinta-dari-ubi-ungu",
      nama: "Surat Cinta dari Ubi Ungu",
      deskripsi: "Latte ubi ungu dan espresso, manisnya pelan-pelan seperti balasan yang lama ditunggu.",
      suhu: "panas", harga: 29000,
      skor: { panas: 0, cerah: 2, berawan: 4, hujan: 3, badai: 2, dingin: 4 },
    },
    {
      id: "awan-kapas-melamun",
      nama: "Awan Kapas yang Melamun",
      deskripsi: "Cappuccino hangat dengan krim susu karamel asin yang mengambang malas di atasnya.",
      suhu: "panas", harga: 27000,
      skor: { panas: 0, cerah: 3, berawan: 5, hujan: 3, badai: 2, dingin: 3 },
    },
    {
      id: "senja-yang-lupa-pulang",
      nama: "Senja yang Lupa Pulang",
      deskripsi: "Kopi susu gula aren dengan sirup jeruk bali. Rasa andalan rumah, cocok di segala cuaca.",
      suhu: "dingin", harga: 25000,
      skor: { panas: 3, cerah: 4, berawan: 4, hujan: 2, badai: 1, dingin: 2 },
    },
    {
      id: "mendung-tanpa-drama",
      nama: "Mendung Tanpa Drama",
      deskripsi: "Pour-over Gayo dengan catatan teh hitam dan kurma. Tenang, jernih, tidak berisik.",
      suhu: "panas", harga: 31000,
      skor: { panas: 1, cerah: 3, berawan: 5, hujan: 3, badai: 2, dingin: 3 },
    },
    {
      id: "es-batu-patah-hati",
      nama: "Es Batu Patah Hati",
      deskripsi: "Cold brew 18 jam dituang ke es batu kopi yang retak pelan. Pahit di awal, legit di akhir.",
      suhu: "dingin", harga: 27000,
      skor: { panas: 5, cerah: 4, berawan: 2, hujan: 0, badai: 0, dingin: 0 },
    },
    {
      id: "kipas-angin-di-padang-pasir",
      nama: "Kipas Angin di Padang Pasir",
      deskripsi: "Espresso tonik dengan perasan jeruk nipis dan daun mint. Segar seperti angin nyasar di siang bolong.",
      suhu: "dingin", harga: 30000,
      skor: { panas: 5, cerah: 5, berawan: 2, hujan: 0, badai: 0, dingin: 0 },
    },
    {
      id: "pantai-di-dalam-gelas",
      nama: "Pantai di Dalam Gelas",
      deskripsi: "Cold brew santan kelapa muda dengan serutan gula kelapa. Tinggal tambah suara ombak.",
      suhu: "dingin", harga: 29000,
      skor: { panas: 5, cerah: 4, berawan: 2, hujan: 0, badai: 0, dingin: 0 },
    },
    {
      id: "matahari-ngambek",
      nama: "Matahari Ngambek",
      deskripsi: "Affogato es krim markisa dengan espresso yang dituang tepat saat kamu kepanasan.",
      suhu: "dingin", harga: 33000,
      skor: { panas: 5, cerah: 4, berawan: 1, hujan: 0, badai: 0, dingin: 0 },
    },
    {
      id: "pelangi-salah-alamat",
      nama: "Pelangi Salah Alamat",
      deskripsi: "Es kopi susu berlapis sirup bunga telang dan pandan. Muncul cantik, tak peduli cuacanya cocok atau tidak.",
      suhu: "dingin", harga: 28000,
      skor: { panas: 4, cerah: 5, berawan: 3, hujan: 1, badai: 0, dingin: 0 },
    },
    {
      id: "jas-hujan-cokelat",
      nama: "Jas Hujan Cokelat",
      deskripsi: "Mocha kental dengan marshmallow panggang. Tahan air mata dan tahan gerimis.",
      suhu: "panas", harga: 30000,
      skor: { panas: 0, cerah: 1, berawan: 3, hujan: 5, badai: 4, dingin: 4 },
    },
    {
      id: "lampu-padam-lilin-menyala",
      nama: "Lampu Padam, Lilin Menyala",
      deskripsi: "Kopi hitam pekat dengan madu hutan dan sedikit garam laut. Teman setia saat listrik ikut kabur.",
      suhu: "panas", harga: 26000,
      skor: { panas: 0, cerah: 1, berawan: 2, hujan: 4, badai: 5, dingin: 3 },
    },
    {
      id: "beruang-kutub-salah-jurusan",
      nama: "Beruang Kutub Salah Jurusan",
      deskripsi: "Bandrek kopi dengan susu, sereh, dan cengkih. Untuk yang kedinginan padahal tinggal di tropis.",
      suhu: "panas", harga: 27000,
      skor: { panas: 0, cerah: 1, berawan: 2, hujan: 4, badai: 4, dingin: 5 },
    },
  ];

  /**
   * Ubah data cuaca (kode WMO dari Open-Meteo + suhu °C) menjadi kondisi menu.
   * https://open-meteo.com/en/docs → bagian "WMO Weather interpretation codes".
   */
  function tentukanKondisi(kodeCuaca, suhu) {
    const k = Number(kodeCuaca);
    if (k >= 95) return "badai";
    if ((k >= 51 && k <= 67) || (k >= 80 && k <= 82)) return "hujan";
    if (typeof suhu === "number" && suhu < 20) return "dingin";
    if ((k >= 71 && k <= 77) || (k >= 85 && k <= 86)) return "dingin"; // salju
    if (k <= 1) return typeof suhu === "number" && suhu >= 30 ? "panas" : "cerah";
    if (k === 2 && typeof suhu === "number" && suhu >= 32) return "panas";
    return "berawan"; // 2, 3, 45, 48 (kabut) dan sisanya
  }

  /**
   * Ambil 3 rekomendasi teratas untuk sebuah kondisi.
   * `acak` (opsional, fungsi 0..1) dipakai untuk mengocok di antara menu yang sama cocoknya,
   * jadi tombol "kocok ulang" bisa memberi variasi tanpa keluar dari menu yang relevan.
   */
  function rekomendasi(kondisi, jumlah, acak) {
    if (!KONDISI[kondisi]) throw new Error("Kondisi cuaca tidak dikenal: " + kondisi);
    const n = jumlah || 3;
    const rng = acak || null;
    const kandidat = MENU.map((m, i) => ({
      menu: m,
      skor: m.skor[kondisi],
      urut: rng ? rng() : i,
    })).filter((x) => x.skor >= 3);

    kandidat.sort((a, b) => b.skor - a.skor || a.urut - b.urut);

    if (rng) {
      // Ambil dari kandidat cocok (skor >= 3) secara acak, tetap utamakan skor tertinggi.
      const terbaik = kandidat.filter((x) => x.skor >= 4);
      const pool = terbaik.length >= n ? terbaik : kandidat;
      return pool
        .map((x) => ({ x, r: rng() }))
        .sort((a, b) => a.r - b.r)
        .slice(0, n)
        .map((o) => o.x)
        .sort((a, b) => b.skor - a.skor)
        .map((x) => x.menu);
    }
    return kandidat.slice(0, n).map((x) => x.menu);
  }

  function formatRupiah(angka) {
    return "Rp" + angka.toLocaleString("id-ID");
  }

  const api = { KONDISI, MENU, tentukanKondisi, rekomendasi, formatRupiah };

  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.KopiSenja = api;
})(typeof window !== "undefined" ? window : globalThis);
