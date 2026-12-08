(function () {
  "use strict";
  const { KONDISI, MENU, tentukanKondisi, rekomendasi, formatRupiah } = window.KopiSenja;

  const el = {
    status: document.getElementById("status-cuaca"),
    ikon: document.getElementById("ikon-cuaca"),
    sapaan: document.getElementById("sapaan"),
    rekom: document.getElementById("daftar-rekomendasi"),
    pilihan: document.getElementById("pilihan-cuaca"),
    tombolLokasi: document.getElementById("tombol-lokasi"),
    tombolKocok: document.getElementById("tombol-kocok"),
    semuaMenu: document.getElementById("semua-menu"),
  };

  let kondisiAktif = "cerah";

  function kartuMenu(m, peringkat) {
    const li = document.createElement("li");
    li.className = "kartu";
    li.innerHTML = `
      <span class="peringkat">#${peringkat}</span>
      <h3></h3>
      <p class="deskripsi"></p>
      <div class="meta">
        <span class="label-suhu ${m.suhu}">${m.suhu === "panas" ? "☕ Panas" : "🧊 Dingin"}</span>
        <span class="harga">${formatRupiah(m.harga)}</span>
      </div>`;
    li.querySelector("h3").textContent = m.nama;
    li.querySelector(".deskripsi").textContent = m.deskripsi;
    return li;
  }

  function tampilkan(kondisi, info, acak) {
    kondisiAktif = kondisi;
    const k = KONDISI[kondisi];
    document.body.dataset.kondisi = kondisi;
    el.ikon.textContent = k.ikon;
    el.status.textContent = info ? `${k.label} · ${info}` : k.label;
    el.sapaan.textContent = k.sapaan;

    el.rekom.replaceChildren(
      ...rekomendasi(kondisi, 3, acak ? Math.random : null).map((m, i) => kartuMenu(m, i + 1))
    );
    el.pilihan.querySelectorAll("button").forEach((b) => {
      b.setAttribute("aria-pressed", String(b.dataset.kondisi === kondisi));
    });
  }

  async function ambilCuaca() {
    if (!("geolocation" in navigator)) {
      el.status.textContent = "Browser tidak mendukung lokasi. Pilih cuaca secara manual.";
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
          const kode = data.current.weather_code;
          tampilkan(tentukanKondisi(kode, suhu), `${Math.round(suhu)}°C di lokasimu`);
        } catch (err) {
          console.error(err);
          el.status.textContent = "Gagal mengambil cuaca. Pilih cuaca secara manual.";
        }
      },
      () => {
        el.status.textContent = "Izin lokasi ditolak. Pilih cuaca secara manual.";
      },
      { timeout: 10000, maximumAge: 15 * 60 * 1000 }
    );
  }

  function bangunPilihan() {
    Object.entries(KONDISI).forEach(([kunci, k]) => {
      const b = document.createElement("button");
      b.type = "button";
      b.dataset.kondisi = kunci;
      b.textContent = `${k.ikon} ${k.label}`;
      b.addEventListener("click", () => tampilkan(kunci, "dipilih manual"));
      el.pilihan.appendChild(b);
    });
  }

  function bangunSemuaMenu() {
    MENU.forEach((m) => {
      const li = document.createElement("li");
      li.innerHTML = `<span class="nama"></span><span class="harga">${formatRupiah(m.harga)}</span>`;
      li.querySelector(".nama").textContent = `${m.suhu === "panas" ? "☕" : "🧊"} ${m.nama}`;
      el.semuaMenu.appendChild(li);
    });
  }

  el.tombolLokasi.addEventListener("click", ambilCuaca);
  el.tombolKocok.addEventListener("click", () => tampilkan(kondisiAktif, el.status.textContent.split(" · ")[1], true));

  bangunPilihan();
  bangunSemuaMenu();
  tampilkan("cerah", "pilih cuaca atau gunakan lokasimu");
  ambilCuaca();
})();
