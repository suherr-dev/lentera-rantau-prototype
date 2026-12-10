# Peta Interaktif LENTERA RANTAU

Peta menggunakan Leaflet.js dan GeoJSON batas administrasi provinsi Indonesia. Bentuk pulau dan garis batas provinsi berasal dari data geospasial, bukan gambar atau ilustrasi manual. Penanda menunjukkan lokasi 38 ibu kota provinsi.

## Menjalankan di VS Code

random
hai

1. Buka folder proyek ini di VS Code.
2. Pastikan komputer terhubung ke internet. Leaflet dan file GeoJSON dimuat dari CDN dan GitHub.
3. Jika belum ada, pasang ekstensi **Live Server** dari panel Extensions.
4. Klik kanan `index.html`, lalu pilih **Open with Live Server**. Halaman akan
   mengarahkan ke `home.html`.
5. Gunakan menu **PETA**, **TIPS**, dan **KUIS** untuk berpindah halaman.

Tidak perlu memasang Node.js, npm, atau menjalankan server API. Hindari membuka `index.html` langsung dengan alamat `file://`; Live Server menyajikan berkas melalui HTTP sehingga browser dapat meminta GeoJSON dengan benar.

## Fitur peta

- Seluruh Indonesia dan 38 batas provinsi ditampilkan dalam satu tampilan awal.
- Klik tombol `+` / `−` Leaflet, gunakan roda mouse, atau geser peta untuk menjelajah.
- Klik penanda ibu kota untuk melihat provinsi dan jumlah penduduk provinsi. Daftar ibu kota di bawah peta juga dapat dicari dan diklik.
- Nama kota tampil sebagai tooltip saat penanda disorot. Daftar di bawah peta menjaga nama-nama tetap terbaca tanpa menumpuk di atas peta.
- Tombol **Tampilkan seluruh Indonesia** mengembalikan tampilan ke semua wilayah.
- Koordinat titik ibu kota adalah perkiraan lokasi kota; batas provinsinya berasal dari GeoJSON.

## Warna penanda dan batas data

Warna menunjukkan kategori konsentrasi perantau Minangkabau dari data kota yang dilampirkan:

- **Merah — tinggi:** Medan, Pekanbaru, Jakarta.
- **Kuning — sedang:** Bandung.
- **Hijau — rendah:** Surabaya.
- **Abu-abu — belum tersedia:** kota ibu kota lain yang belum mempunyai kategori pada data sumber.

Data yang dilampirkan tidak memberikan kategori perantau untuk seluruh 38 ibu kota. Karena itu, warna abu-abu dipakai daripada mengarang kategori. Angka kota pada sumber adalah data 2010 dan sebagian masih perlu diverifikasi; nilai untuk Surabaya juga belum tersedia.

Angka di popup adalah **jumlah penduduk tingkat provinsi**, bukan jumlah penduduk di kota ibu kota:

- Dukcapil Semester I 2026.
- BPS Sensus Penduduk 2020.

Untuk Papua dan provinsi hasil pemekaran di wilayah Papua, file sumber tidak merinci angka SP2020 per provinsi baru. Popup akan menyebutkan bahwa angka tersebut belum dirinci. Jangan membandingkan angka Dukcapil dan BPS secara langsung tanpa memperhatikan perbedaan tahun dan metode pencacahan.

## Sumber peta dan data

- Batas provinsi: [GeoJSON provinsi Indonesia](https://github.com/dmxsan/indonesia-admin-boundaries/blob/v2026.06/processed-data/simplified/02-provinces/indonesia_provinces.geojson), diturunkan dari data Badan Informasi Geospasial (BIG), Edisi 2026 Semester I. GeoJSON disederhanakan untuk mempercepat pemuatan peta web. Atribusi BIG ditampilkan pada peta; batas indikatif bukan acuan hukum.
- Leaflet.js 1.9.4: dimuat dari `unpkg.com`.
- Angka penduduk dan data kategori perantau: lembar kerja yang dilampirkan pengguna.
- Profil gambaran daerah, suku/adat, pakaian, makanan, dan wisata tiap provinsi:
  dokumen `Profil_38_Provinsi (bahan info di peta).docx` yang dilampirkan pengguna.
- Foto daerah 38 provinsi:
  dokumen `FOTO DAERAH PROVINSI INDONESIA.docx` yang dilampirkan pengguna;
  foto tersimpan di `assets/provinces/` dan tampil di atas profil pada popup peta.

Berkas GeoJSON yang dipakai kode adalah versi `v2026.06` pada GitHub. Jika aplikasi harus berjalan tanpa internet, unduh GeoJSON tersebut ke folder lokal proyek, simpan misalnya sebagai `data/provinsi-indonesia.geojson`, lalu ubah `geojsonUrl` di `peta.js` ke lokasi berkas itu. Untuk penggunaan offline sepenuhnya, unduh juga berkas CSS dan JavaScript Leaflet 1.9.4, simpan di proyek, dan ubah tautan CDN di `peta.html`.

## Berkas utama

- `index.html` — mengarahkan ke halaman utama.
- `home.html` — halaman utama dan review perantau.
- `assets/merantau-video.html` — animasi merantau yang dibuka dari video
  utama pada halaman Home.
- `peta.html` — peta interaktif, daftar ibu kota, dan popup profil daerah.
- `tips.html` — tips sebelum dan selama merantau.
- `kuis.html` — informasi kuesioner.
- `home.js`, `peta.js`, `tips.js`, dan `kuis.js` — JavaScript untuk halaman
  masing-masing.
- `shared.js` — fitur bersama seperti dialog dan navigasi pencarian.
- `style.css` — warna, tata letak, penanda, footer, dan tampilan responsif.

## Istilah teknis dengan bahasa sederhana

- **HTML**: kerangka halaman, seperti judul, tombol, dan tempat peta ditampilkan.
- **CSS**: aturan tampilan, seperti warna laut, warna daratan, ukuran peta, dan tata letak.
- **JavaScript**: bagian yang membuat peta bereaksi saat diklik, mencari ibu kota, dan membuka popup.
- **Leaflet**: pustaka JavaScript yang menggambar peta interaktif di halaman web. Tombol zoom dan gerakan peta juga disediakan oleh Leaflet.
- **GeoJSON**: berkas teks berformat JSON yang menyimpan koordinat titik dan batas wilayah. Setiap provinsi di peta adalah satu fitur dengan bentuk dan nama provinsi.
- **Popup**: kotak informasi yang muncul setelah penanda ibu kota diklik.
- **CDN**: server internet yang menyediakan berkas pustaka seperti Leaflet, sehingga proyek kecil tidak perlu menyimpan salinannya.
- **CORS**: aturan keamanan browser untuk permintaan data dari alamat berbeda. Menjalankan proyek dengan Live Server dan memakai sumber GeoJSON yang mengizinkan akses lintas alamat menghindari masalah umum saat membuka berkas secara langsung.

## Jika peta tidak muncul

1. Pastikan internet aktif, lalu muat ulang halaman.
2. Pastikan membuka proyek melalui Live Server, bukan `file://`.
3. Cek koneksi ke `unpkg.com` dan `raw.githubusercontent.com`; keduanya diperlukan oleh konfigurasi awal.
4. Jika sumber GeoJSON berubah atau tidak lagi menyediakan 38 fitur provinsi yang dikenali, pesan kesalahan akan muncul di atas peta. Periksa kembali alamat GeoJSON dan nama provinsinya di `peta.js`.

## Pemberitahuan singkat 

1. Coba mengkoneksikan git dlu biar org ni bisa join
2. virly mencoba nambahin readme