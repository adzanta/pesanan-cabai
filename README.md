# 🌶️ Daftar Pesanan Cabai

Website sederhana untuk mencatat pesanan cabai per orang.

## Cara Menjalankan di VS Code

**Cara paling mudah:**
1. Buka VS Code → `File` → `Open Folder...` → pilih folder `daftar-cabai`.
2. Klik kanan file `index.html` → pilih **Reveal in File Explorer** (Windows) / **Reveal in Finder** (Mac).
3. Klik dua kali `index.html` → website terbuka di browser.

**Atau pakai Live Server (disarankan):**
1. Di VS Code buka menu Extensions (ikon kotak di kiri) → cari **Live Server** → Install.
2. Klik kanan `index.html` → **Open with Live Server**.

## Cara Pakai
1. Ketik **nama pemesan**.
2. Pilih **jenis cabai**: Cabe Jablay, Keriting, atau Campur.
3. (Boleh dilewati) Pilih **berat/harga**: tekan tombol ¼ kg, ½ kg, 1 kg, Rp 10.000, dst — atau ketik sendiri.
4. Tekan **SIMPAN PESANAN**.
5. Kalau sudah diantar, tekan tombol hijau **✔ Sudah Diantar** → nama pindah ke tabel "Sudah Diantar".
6. Salah tekan? Di tabel "Sudah Diantar" ada tombol **↩ Belum, Kembalikan**.

## Catatan
- Data tersimpan otomatis di browser, jadi tidak hilang walau halaman ditutup.
- Data hanya ada di browser/komputer yang dipakai (tidak pindah ke HP lain).
- Tampilan otomatis menyesuaikan di layar HP.

## Isi Folder
- `index.html` — halaman utama
- `style.css` — tampilan (huruf besar, tombol besar)
- `script.js` — cara kerja tombol dan penyimpanan data

## Pasang Sebagai Aplikasi di HP
1. Upload folder ini sekali ke hosting gratis (contoh: Netlify Drop di https://app.netlify.com/drop, buat akun gratis supaya link tidak hilang).
2. Buka link-nya di HP:
   - Android (Chrome): menu ⋮ → **Instal aplikasi** / **Tambahkan ke layar utama**.
   - iPhone (Safari): tombol Bagikan → **Tambah ke Layar Utama**.
3. Selanjutnya buka lewat ikon 🌶️ di layar HP. Bisa dipakai tanpa internet, data tersimpan di HP.
