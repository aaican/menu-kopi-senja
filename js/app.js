(function () {
  "use strict";
  const { KONDISI, WAKTU, MENU, tentukanKondisi, tentukanWaktu, rekomendasi, formatRupiah } =
    window.KopiSenja;

  const $ = (id) => document.getElementById(id);
  const el = {
    status: $("status-cuaca"),
    ikon: $("ikon-cuaca"),
    sapaan: $("sapaan"),
    infoWaktu: $("info-waktu"),
    rekom: $("daftar-rekomendasi"),
    pilihanCuaca: $("pilihan-cuaca"),
    pilihanWaktu: $("pilihan-waktu"),
    pilihanSuhu: $("pilihan-suhu"),
    tombolLokasi: $("tombol-lokasi"),
    tombolKocok: $("tombol-kocok"),
    tombolTema: $("tombol-tema"),
    semuaMenu: $("semua-menu"),
    keranjang: $("keranjang"),
    isiKeranjang: $("isi-keranjang"),
    totalKeranjang: $("total-keranjang"),
    jumlahKeranjang: $("jumlah-keranjang"),
    tombolKosongkan: $("tombol-kosongkan"),
    tombolBukaKeranjang: $("tombol-buka-keranjang"),
    tombolTutupKeranjang: $("tombol-tutup-keranjang"),
    latarKeranjang: $("latar-keranjang"),
  };

  const state = {
    kondisi: "cerah",
    infoCuaca: "pilih cuaca atau gunakan lokasimu",
    waktu: tentukanWaktu(new Date().getHours()),
    waktuManual: false,
    suhu: "", // "" = semua
  };

  /* ---------- Penyimpanan lokal (aman bila localStorage diblokir) ---------- */
  const simpan = {
    ambil(kunci, bawaan) {
      try {
        const v = localStorage.getItem(kunci);
        return v === null ? bawaan : JSON.parse(v);
      } catch (_) {
        return bawaan;
      }
    },
    taruh(kunci, nilai) {
      try {
        localStorage.setItem(kunci, JSON.stringify(nilai));
      } catch (_) {
        /* abaikan */
      }
    },
  };

  /* ---------- Mode gelap ---------- */
  function terapkanTema(tema) {
    document.documentElement.dataset.tema = tema;
    const gelap = tema === "gelap";
    el.tombolTema.textContent = gelap ? "☀️ Mode terang" : "🌙 Mode gelap";
    el.tombolTema.setAttribute("aria-pressed", String(gelap));
  }
  const temaAwal =
    simpan.ambil("kopi-senja:tema", null) ||
    (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "gelap"
      : "terang");
  terapkanTema(temaAwal);
  el.tombolTema.addEventListener("click", () => {
    const baru = document.documentElement.dataset.tema === "gelap" ? "terang" : "gelap";
    terapkanTema(baru);
    simpan.taruh("kopi-senja:tema", baru);
  });

  /* ---------- Keranjang ---------- */
  const menuById = Object.fromEntries(MENU.map((m) => [m.id, m]));
  let keranjang = simpan.ambil("kopi-senja:keranjang", {});
  // buang item yang sudah tidak ada di menu
  keranjang = Object.fromEntries(
    Object.entries(keranjang).filter(([id, q]) => menuById[id] && Number.isInteger(q) && q > 0)
  );

  function ubahKeranjang(id, delta) {
    const q = (keranjang[id] || 0) + delta;
    if (q > 0) keranjang[id] = Math.min(q, 99);
    else delete keranjang[id];
    simpan.taruh("kopi-senja:keranjang", keranjang);
    renderKeranjang();
  }

  function renderKeranjang() {
    const entri = Object.entries(keranjang);
    const jumlah = entri.reduce((s, [, q]) => s + q, 0);
    const total = entri.reduce((s, [id, q]) => s + menuById[id].harga * q, 0);
    el.jumlahKeranjang.textContent = jumlah;
    el.jumlahKeranjang.hidden = jumlah === 0;
    el.totalKeranjang.textContent = formatRupiah(total);
    el.tombolKosongkan.disabled = jumlah === 0;

    if (!entri.length) {
      const li = document.createElement("li");
      li.className = "kosong";
      li.textContent = "Keranjang masih kosong. Pilih kopi yang cocok dengan langit hari ini.";
      el.isiKeranjang.replaceChildren(li);
      return;
    }
    el.isiKeranjang.replaceChildren(
      ...entri.map(([id, q]) => {
        const m = menuById[id];
        const li = document.createElement("li");
        li.innerHTML = `
          <div class="baris-nama"><span class="nama"></span><span class="subtotal">${formatRupiah(m.harga * q)}</span></div>
          <div class="kuantitas">
            <button type="button" data-aksi="kurang" aria-label="Kurangi">−</button>
            <span aria-live="polite">${q}</span>
            <button type="button" data-aksi="tambah" aria-label="Tambah">+</button>
          </div>`;
        li.querySelector(".nama").textContent = m.nama;
        li.querySelector('[data-aksi="kurang"]').addEventListener("click", () => ubahKeranjang(id, -1));
        li.querySelector('[data-aksi="tambah"]').addEventListener("click", () => ubahKeranjang(id, 1));
        return li;
      })
    );
  }

  function tombolTambah(m) {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "tombol-tambah";
    b.textContent = "+ Pesan";
    b.setAttribute("aria-label", `Tambah ${m.nama} ke keranjang`);
    b.addEventListener("click", () => {
      ubahKeranjang(m.id, 1);
      b.textContent = "✓ Masuk";
      setTimeout(() => (b.textContent = "+ Pesan"), 900);
    });
    return b;
  }

  function bukaKeranjang(buka) {
    el.keranjang.classList.toggle("terbuka", buka);
    el.latarKeranjang.classList.toggle("terbuka", buka);
    el.tombolBukaKeranjang.setAttribute("aria-expanded", String(buka));
    if (buka) el.tombolTutupKeranjang.focus();
  }
  el.tombolBukaKeranjang.addEventListener("click", () => bukaKeranjang(true));
  el.tombolTutupKeranjang.addEventListener("click", () => bukaKeranjang(false));
  el.latarKeranjang.addEventListener("click", () => bukaKeranjang(false));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && el.keranjang.classList.contains("terbuka")) bukaKeranjang(false);
  });
  el.tombolKosongkan.addEventListener("click", () => {
    keranjang = {};
    simpan.taruh("kopi-senja:keranjang", keranjang);
    renderKeranjang();
  });

  /* ---------- Rekomendasi ---------- */
  function kartuMenu(r, peringkat) {
    const m = r.menu;
    const li = document.createElement("li");
    li.className = "kartu";
    const favoritWaktu = m.waktu.includes(state.waktu);
    li.innerHTML = `
      <span class="peringkat">#${peringkat}</span>
      <h3></h3>
      <p class="deskripsi"></p>
      <div class="lencana"></div>
      <div class="meta">
        <span class="harga">${formatRupiah(m.harga)}</span>
      </div>`;
    li.querySelector("h3").textContent = m.nama;
    li.querySelector(".deskripsi").textContent = m.deskripsi;
    const lencana = li.querySelector(".lencana");
    const tambahLencana = (kelas, teks) => {
      const s = document.createElement("span");
      s.className = "label " + kelas;
      s.textContent = teks;
      lencana.appendChild(s);
    };
    tambahLencana(m.suhu, m.suhu === "panas" ? "☕ Panas" : "🧊 Dingin");
    if (favoritWaktu) tambahLencana("waktu", `${WAKTU[state.waktu].ikon} Favorit ${WAKTU[state.waktu].label.toLowerCase()}`);
    if (r.kurangCocok) tambahLencana("peringatan", "⚠️ Kurang cocok dengan cuaca");
    li.querySelector(".meta").appendChild(tombolTambah(m));
    return li;
  }

  function tandaiPilihan(wadah, atribut, nilai) {
    wadah.querySelectorAll("button").forEach((b) => {
      b.setAttribute("aria-pressed", String(b.dataset[atribut] === nilai));
    });
  }

  function render(acak) {
    const k = KONDISI[state.kondisi];
    const w = WAKTU[state.waktu];
    document.body.dataset.kondisi = state.kondisi;
    el.ikon.textContent = k.ikon;
    el.status.textContent = state.infoCuaca ? `${k.label} · ${state.infoCuaca}` : k.label;
    el.sapaan.textContent = k.sapaan;
    el.infoWaktu.textContent = `${w.ikon} ${w.label}${state.waktuManual ? " (dipilih manual)" : ""}: ${w.catatan}.`;

    el.rekom.replaceChildren(
      ...rekomendasi(state.kondisi, {
        jumlah: 3,
        waktu: state.waktu,
        suhu: state.suhu || undefined,
        acak: acak ? Math.random : undefined,
      }).map((r, i) => kartuMenu(r, i + 1))
    );
    tandaiPilihan(el.pilihanCuaca, "kondisi", state.kondisi);
    tandaiPilihan(el.pilihanWaktu, "waktu", state.waktu);
    tandaiPilihan(el.pilihanSuhu, "suhu", state.suhu);
  }

  function setStatus(teks) {
    state.infoCuaca = teks;
    el.status.textContent = `${KONDISI[state.kondisi].label} · ${teks}`;
  }

  function ambilCuaca() {
    if (!("geolocation" in navigator)) {
      setStatus("browser tidak mendukung lokasi, pilih cuaca manual");
      return;
    }
    el.status.textContent = "Membaca langit di atasmu…";
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        try {
          const { latitude, longitude } = pos.coords;
          const url =
            "https://api.open-meteo.com/v1/forecast" +
            `?latitude=${latitude.toFixed(3)}&longitude=${longitude.toFixed(3)}` +
            "&current=temperature_2m,weather_code&timezone=auto";
          const res = await fetch(url);
          if (!res.ok) throw new Error("HTTP " + res.status);
          const data = await res.json();
          const suhu = data.current.temperature_2m;
          state.kondisi = tentukanKondisi(data.current.weather_code, suhu);
          state.infoCuaca = `${Math.round(suhu)}°C di lokasimu`;
          render();
        } catch (err) {
          console.error(err);
          setStatus("gagal mengambil cuaca, pilih cuaca manual");
        }
      },
      () => setStatus("izin lokasi ditolak, pilih cuaca manual"),
      { timeout: 10000, maximumAge: 15 * 60 * 1000 }
    );
  }

  function bangunTombol(wadah, data, atribut, onPilih) {
    data.forEach(([nilai, teks]) => {
      const b = document.createElement("button");
      b.type = "button";
      b.dataset[atribut] = nilai;
      b.textContent = teks;
      b.addEventListener("click", () => onPilih(nilai));
      wadah.appendChild(b);
    });
  }

  bangunTombol(
    el.pilihanCuaca,
    Object.entries(KONDISI).map(([k, v]) => [k, `${v.ikon} ${v.label}`]),
    "kondisi",
    (k) => {
      state.kondisi = k;
      state.infoCuaca = "dipilih manual";
      render();
    }
  );
  bangunTombol(
    el.pilihanWaktu,
    Object.entries(WAKTU).map(([k, v]) => [k, `${v.ikon} ${v.label}`]),
    "waktu",
    (w) => {
      state.waktu = w;
      state.waktuManual = w !== tentukanWaktu(new Date().getHours());
      render();
    }
  );
  bangunTombol(
    el.pilihanSuhu,
    [["", "Semua"], ["panas", "☕ Panas"], ["dingin", "🧊 Dingin"]],
    "suhu",
    (s) => {
      state.suhu = s;
      render();
    }
  );

  MENU.forEach((m) => {
    const li = document.createElement("li");
    li.innerHTML = `<span class="nama"></span><span class="harga">${formatRupiah(m.harga)}</span>`;
    li.querySelector(".nama").textContent = `${m.suhu === "panas" ? "☕" : "🧊"} ${m.nama}`;
    li.appendChild(tombolTambah(m));
    el.semuaMenu.appendChild(li);
  });

  el.tombolLokasi.addEventListener("click", ambilCuaca);
  el.tombolKocok.addEventListener("click", () => render(true));

  render();
  renderKeranjang();
  ambilCuaca();
})();
