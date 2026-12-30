# Bubb's Little World ♡

Website ulang tahun interaktif dengan HTML, CSS, dan JavaScript biasa.

## Jalankan di Windows
1. Extract ZIP ini.
2. Buka folder `bubbs_little_world` di Visual Studio Code.
3. Install extension **Live Server** (opsional, memudahkan preview).
4. Klik kanan `index.html` → **Open with Live Server**.
   Alternatif: buka `index.html` langsung di browser.

## Ganti foto
Masukkan foto ke folder `images` dan gunakan nama:
- photo-1.jpg
- photo-2.jpg
- photo-3.jpg
- photo-4.jpg
- photo-5.jpg
- photo-6.jpg

Gunakan JPG/JPEG atau ubah nama file dan referensi di `index.html` agar cocok.
Saran: kompres foto agar masing-masing sekitar 300–700 KB supaya cepat dibuka di HP.

## Personalisasi
- Edit cerita foto di atribut `data-caption` dan `data-title` pada `index.html`.
- Edit empat kartu “Little things I love about you” di bagian `reasons`.
- Edit surat di bagian `letterModal`.
- Ganti nama/panggilan di judul dan teks bila diperlukan.

## Musik (opsional)
1. Tambahkan file audio yang kamu punya hak untuk gunakan bernama `music.mp3` di folder utama.
2. Di `index.html`, cari komentar `<!-- <source src="music.mp3"...` lalu hapus pembungkus komentarnya.
3. Musik hanya diputar setelah tombol Music ditekan karena browser membatasi autoplay.

## Publish gratis dengan GitHub Pages
1. Buat repository GitHub baru.
2. Upload seluruh isi folder ini ke root repository.
3. Repository → Settings → Pages.
4. Build and deployment: Deploy from a branch.
5. Branch `main`, folder `/ (root)`, Save.
6. Tunggu deployment, lalu buka URL yang diberikan GitHub.

Catatan privasi: GitHub Pages adalah situs publik. Jangan upload hal yang benar-benar privat.
