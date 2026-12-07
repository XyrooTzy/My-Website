# Auriya System — Public Website (GitHub Pages)

Folder ini adalah **website publik**. Isinya memang dapat dilihat pengunjung; jangan masukkan token, password, atau file owner panel di sini.

## Deploy ke GitHub Pages

1. Buat repository **public**, misalnya `auriya-site`.
2. Upload isi folder `PUBLIC-SITE` ini ke root repository (jangan upload folder pembungkus `PUBLIC-SITE`).
3. Buka **Settings → Pages**.
4. Pilih **Deploy from a branch**, branch `main`, folder `/ (root)`, lalu Save.
5. Commit perubahan untuk memicu publikasi.

Pada GitHub Free, Pages untuk akun personal/organisasi memerlukan repository public. File dan halaman yang dipublikasikan memang dapat diakses publik.

## Aktifkan terminal traktir global

Terminal menggunakan **Giscus + GitHub Discussions**, bukan localStorage dan bukan database/VPS.

1. Pastikan repository komunitas yang dipakai bersifat **public**.
2. Aktifkan **Settings → General → Features → Discussions**.
3. Install/izinkan aplikasi Giscus dari <https://github.com/apps/giscus> pada repository tersebut.
4. Buka <https://giscus.app>, pilih repository publik dan category diskusi (misalnya `General`).
5. Salin nilai `data-repo-id` dan `data-category-id` yang ditampilkan Giscus.
6. Edit `config.js`:
   - `communityRepo`: `OWNER/auriya-site` (atau repository komunitas publik pilihanmu)
   - `communityRepoId`: isi dengan `data-repo-id` asli
   - `communityCategory`: nama category yang dipilih
   - `communityCategoryId`: isi dengan `data-category-id` asli
7. Commit `config.js`.

Situs memakai `data-mapping="specific"` dan istilah tetap `Auriya System — Traktir Terminal`, sehingga semua pengunjung melihat thread global yang sama.

### Anti-spam dan moderasi

- Pengunjung harus login/otorisasi GitHub untuk mengirim komentar lewat Giscus.
- Komentar terikat ke akun GitHub, bukan alias anonim tanpa identitas.
- Owner dapat memoderasi, menghapus, atau mengunci diskusi dari tab **Discussions** di GitHub.
- Ini mengurangi spam anonim, tetapi **tidak menjamin 100% bebas spam**: akun GitHub yang disalahgunakan masih dapat mengirim komentar. Tanpa server/API milik sendiri, tidak ada rate-limit khusus per pengunjung yang bisa ditegakkan dengan aman oleh JavaScript statis.
- Bila ada lonjakan spam, owner dapat mengunci diskusi atau menonaktifkan terminal dengan mengubah `communityEnabled: false` di `config.js`.

Catatan nominal adalah laporan mandiri. QRIS statis tidak memberi konfirmasi pembayaran otomatis. Jangan minta atau publikasikan data pribadi pengguna.

## Upload dan rilis APK

1. Upload APK ke folder `downloads/` di repository publik dan commit.
2. Jalankan workflow melalui **repository privat owner** (petunjuk ada di paket `PRIVATE-OWNER-PANEL`).
3. Masukkan path, misalnya `downloads/auriya.apk`. Workflow membaca nama dan ukuran APK, lalu mengubah metadata, link, dan waktu rilis di `config.js`.

Jadwal hanya mengunci tombol di halaman web. Karena APK disimpan pada repository publik, orang yang mengetahui URL langsung masih dapat mengaksesnya sebelum waktu rilis. Pembatasan unduhan yang benar-benar server-side tidak mungkin dijamin oleh GitHub Pages statis.

## QRIS

Gambar QRIS XYROO STORE berasal dari file yang diberikan pemilik. QRIS statis memerlukan nominal dimasukkan manual oleh pembayar. Situs tidak memproses atau memverifikasi pembayaran.
