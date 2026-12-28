# Web Portofolio

Portofolio dinamis (HTML, CSS, JavaScript tanpa framework). Semua isi diatur di `data.js`.

## Mengubah isi
1. Buka `data.js`, ganti semua teks dalam `[kurung siku]`.
2. Foto: taruh `foto.jpg` di folder ini, lalu isi `foto: "foto.jpg"`.
3. Repo otomatis: isi `githubUsername`.
4. Daftar yang dikosongkan (`[]`) otomatis disembunyikan.

## Publikasi di GitHub Pages
1. Buat repository baru bernama `USERNAME.github.io` (Public).
2. Klik **Add file > Upload files**, unggah `index.html`, `style.css`, `script.js`, `data.js`, `admin.html`, `admin.js`, `README.md`, lalu **Commit changes**.
3. Buka **Settings > Pages**, pilih **Deploy from a branch**, branch `main`, folder `/ (root)`, lalu **Save**.
4. Tunggu beberapa menit, lalu buka `https://USERNAME.github.io`.

## Halaman admin
Buka `admin.html` (online: `https://USERNAME.github.io/admin.html`), ubah isi, cek lewat **Pratinjau**, tekan **Unduh data.js**, lalu unggah file itu ke repository.

Halaman ini bisa dibuka siapa saja, tetapi perubahan orang lain hanya tersimpan di browser mereka. Web hanya berubah jika `data.js` di repository diganti.
