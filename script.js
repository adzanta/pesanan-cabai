// ====== DATA (disimpan otomatis di browser, tidak hilang walau halaman ditutup) ======
const KUNCI = "daftarCabai_v1";
let data = muatData();

function muatData() {
  try {
    const simpan = JSON.parse(localStorage.getItem(KUNCI));
    if (simpan && Array.isArray(simpan.permintaan) && Array.isArray(simpan.diantar)) return simpan;
  } catch (e) {}
  return { permintaan: [], diantar: [] };
}

function simpanData() {
  try { localStorage.setItem(KUNCI, JSON.stringify(data)); } catch (e) {}
}

// ====== ELEMEN ======
const form        = document.getElementById("formPesanan");
const inputNama   = document.getElementById("nama");
const inputBerat  = document.getElementById("berat");
const pesanSalah  = document.getElementById("pesanSalah");
const tombolCepat = document.querySelectorAll(".tombol-cepat button");

// ====== TOMBOL CEPAT BERAT ======
tombolCepat.forEach(btn => {
  btn.addEventListener("click", () => {
    // tekan lagi = batal
    if (btn.classList.contains("aktif")) {
      btn.classList.remove("aktif");
      inputBerat.value = "";
      return;
    }
    tombolCepat.forEach(b => b.classList.remove("aktif"));
    btn.classList.add("aktif");
    inputBerat.value = btn.dataset.isi;
  });
});
inputBerat.addEventListener("input", () => {
  tombolCepat.forEach(b => b.classList.toggle("aktif", b.dataset.isi === inputBerat.value));
});

// ====== SIMPAN PESANAN ======
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const nama  = inputNama.value.trim();
  const jenis = form.querySelector('input[name="jenis"]:checked');
  const berat = inputBerat.value.trim();

  if (!nama) return tampilkanSalah("⚠️ Nama pemesan belum diisi.", inputNama);
  if (!jenis) return tampilkanSalah("⚠️ Jenis cabai belum dipilih. Tekan salah satu kotak cabai.");

  pesanSalah.hidden = true;
  data.permintaan.push({
    id: Date.now(),
    nama: nama,
    jenis: jenis.value,
    berat: berat
  });
  simpanData();
  tampilkan();

  // kosongkan form
  form.reset();
  tombolCepat.forEach(b => b.classList.remove("aktif"));
  inputNama.focus();
  notif("✅ Pesanan " + nama + " sudah disimpan");
});

function tampilkanSalah(teks, fokus) {
  pesanSalah.textContent = teks;
  pesanSalah.hidden = false;
  if (fokus) fokus.focus();
}

// ====== AKSI ======
function tandaiDiantar(id) {
  const i = data.permintaan.findIndex(p => p.id === id);
  if (i === -1) return;
  const item = data.permintaan.splice(i, 1)[0];
  item.waktu = new Date().toLocaleString("id-ID", {
    day: "numeric", month: "short", hour: "2-digit", minute: "2-digit"
  });
  data.diantar.unshift(item);
  simpanData();
  tampilkan();
  notif("🚚 " + item.nama + " pindah ke Sudah Diantar");
}

function kembalikan(id) {
  const i = data.diantar.findIndex(p => p.id === id);
  if (i === -1) return;
  const item = data.diantar.splice(i, 1)[0];
  delete item.waktu;
  data.permintaan.push(item);
  simpanData();
  tampilkan();
  notif("↩️ " + item.nama + " dikembalikan ke Daftar Permintaan");
}

function hapus(daftar, id) {
  const item = data[daftar].find(p => p.id === id);
  if (!item) return;
  if (!confirm("Yakin mau menghapus pesanan " + item.nama + "?\n\nData yang dihapus tidak bisa dikembalikan.")) return;
  data[daftar] = data[daftar].filter(p => p.id !== id);
  simpanData();
  tampilkan();
  notif("🗑️ Pesanan " + item.nama + " dihapus");
}

document.getElementById("hapusSemuaDiantar").addEventListener("click", () => {
  if (!confirm("Yakin mau membersihkan SEMUA yang sudah diantar?\n\nData tidak bisa dikembalikan.")) return;
  data.diantar = [];
  simpanData();
  tampilkan();
  notif("🗑️ Daftar Sudah Diantar dibersihkan");
});

// ====== TAMPILKAN TABEL ======
function amankan(teks) {
  const d = document.createElement("div");
  d.textContent = teks;
  return d.innerHTML;
}

function selBerat(berat) {
  return berat ? amankan(berat) : '<span class="tanpa-berat">— tidak diisi —</span>';
}

function tampilkan() {
  // Daftar Permintaan
  const tbP = document.getElementById("tabelPermintaan");
  tbP.innerHTML = data.permintaan.map((p, i) => `
    <tr>
      <td data-label="No">${i + 1}</td>
      <td data-label="Nama" class="nama">${amankan(p.nama)}</td>
      <td data-label="Jenis Cabai">${amankan(p.jenis)}</td>
      <td data-label="Berat / Harga">${selBerat(p.berat)}</td>
      <td class="aksi">
        <div class="tombol-aksi">
          <button class="btn-antar" onclick="tandaiDiantar(${p.id})">✔ Sudah Diantar</button>
          <button class="btn-hapus" onclick="hapus('permintaan', ${p.id})">Hapus</button>
        </div>
      </td>
    </tr>`).join("");
  document.getElementById("kosongPermintaan").hidden = data.permintaan.length > 0;
  document.getElementById("jumlahPermintaan").textContent = data.permintaan.length;

  // Sudah Diantar
  const tbD = document.getElementById("tabelDiantar");
  tbD.innerHTML = data.diantar.map((p, i) => `
    <tr>
      <td data-label="No">${i + 1}</td>
      <td data-label="Nama" class="nama">${amankan(p.nama)}</td>
      <td data-label="Jenis Cabai">${amankan(p.jenis)}</td>
      <td data-label="Berat / Harga">${selBerat(p.berat)}</td>
      <td data-label="Diantar">${amankan(p.waktu || "-")}</td>
      <td class="aksi">
        <div class="tombol-aksi">
          <button class="btn-kembali" onclick="kembalikan(${p.id})">↩ Belum, Kembalikan</button>
          <button class="btn-hapus" onclick="hapus('diantar', ${p.id})">Hapus</button>
        </div>
      </td>
    </tr>`).join("");
  document.getElementById("kosongDiantar").hidden = data.diantar.length > 0;
  document.getElementById("jumlahDiantar").textContent = data.diantar.length;
  document.getElementById("hapusSemuaDiantar").hidden = data.diantar.length === 0;
}

// ====== NOTIFIKASI KECIL DI BAWAH ======
let timerNotif;
function notif(teks) {
  const el = document.getElementById("notif");
  el.textContent = teks;
  el.hidden = false;
  clearTimeout(timerNotif);
  timerNotif = setTimeout(() => { el.hidden = true; }, 2500);
}

tampilkan();

// ====== SUPAYA BISA DIPASANG SEBAGAI APLIKASI DI HP ======
if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  navigator.serviceWorker.register("sw.js").catch(() => {});
}
// Minta browser menyimpan data secara permanen (tidak dihapus otomatis)
if (navigator.storage && navigator.storage.persist) {
  navigator.storage.persist().catch(() => {});
}
