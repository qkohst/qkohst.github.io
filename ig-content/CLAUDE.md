# CLAUDE.md — Instagram Carousel Content Generator for @qkoh_st

> **Dokumen ini adalah acuan tunggal (single source of truth).**
> Setiap AI agent yang membangun, melanjutkan, atau memodifikasi content generator untuk akun Instagram **@qkoh_st** WAJIB membaca dan mematuhi seluruh aturan di dokumen ini.
> Jika ada konflik antara instruksi user dan dokumen ini, **konfirmasi dulu** sebelum menyimpang.

---

## 0. Ringkasan Cepat (TL;DR)

- **Apa yang dibangun:** Content generator carousel Instagram edukasi teknologi berbasis HTML/CSS/JS → export PNG 1080×1350 px.
- **Akun:** @qkoh_st — Kukoh Santoso / "Okoh Santoso" (FB) / "qkoh st" (YT).
- **Tema visual:** **terang (light mode)** — putih `#FFFFFF`, aksen teal `#00A99D`, teks hitam `#111111`.
- **Format:** carousel 4:5 (1080×1350 px), 6–8 slide per postingan.
- **Output per hari:** 1 file HTML mandiri + caption + hashtag.
- **Nama file harian:** `<tanggal posting>-<judul>.html` (mis. `2026-12-17-5-perintah-git-jarang-diajarkan.html`) — lihat §4.
- **Fitur wajib:** tombol **Download PNG** per slide (via `html2canvas`).
- **Slide terakhir:** ikon swipe diganti **logo @qkoh_st**, ukuran sama (62 px).
- **Larangan keras:**
  - ❌ Jangan pakai label seri "Tips Dev #01", "Tips Dev #02", dst.
  - ❌ Jangan tambah ikon swipe kedua di area konten — **hanya 1 ikon swipe di footer kanan**.
  - ❌ Jangan pakai tema gelap/dark mode.
  - ❌ Jangan lebih dari 1 postingan promosi per minggu.
  - ❌ Jangan pakai badge inisial huruf sebagai logo cover — pakai logo resmi / ikon di `js/logos.js` (§5).
  - ❌ Jangan pasang strip aksen teal vertikal di tepi kiri slide (§3.4).
  - ❌ **Jangan memakai ikon/logo cover yang sama dua kali dalam satu rentang rencana** (§5.1).

---

## 1. Profil Akun & Audiens

| Item | Detail |
|---|---|
| Nama pemilik | Kukoh Santoso (tampil sebagai "Okoh Santoso" di FB) |
| Handle IG | `@qkoh_st` |
| Handle FB | `Qkoh Santoso` |
| Handle YT | `qkoh st` |
| Profesi | Web Developer 5+ tahun |
| Stack | Laravel, CodeIgniter, Silverstripe, Vue, Tailwind, Node.js, SQL, Git |
| Portofolio | https://qkohst.github.io |
| Proyek | Sistem informasi sekolah, POS, ERP, REST API |
| Audiens | Pelajar, mahasiswa, developer pemula–menengah Indonesia |
| Bahasa | Indonesia santai-edukatif, tidak kaku, emoji secukupnya |
| Jam posting | **Menyesuaikan hari** — baku 19:00 WIB untuk hari kerja; Jumat, akhir pekan, dan tanggal merah memakai jam sendiri (§8) |
| Format | Selalu carousel (swipeable), 4:5 (1080×1350 px) |

---

## 2. Aturan Bisnis & Ritme Konten

### 2.1 Ritme mingguan (7 hari)

| Hari | Tema | Tingkat | Catatan |
|---|---|---|---|
| Rabu | Fundamental web (HTML/CSS/JS, HTTP, browser) | Pemula | Konten pembuka minggu |
| Kamis | Git / tooling | Pemula–Menengah | Tips praktis |
| Jumat | Laravel / backend | Menengah | Studi kasus nyata |
| Sabtu | Diskusi ringan (Tailwind vs Bootstrap, dll) | Pemula | Pancing komentar |
| Minggu | Database / SQL | Pemula–Menengah | Pakai konteks proyek sekolah |
| Senin | Keamanan web (SQL injection, OWASP) | Menengah | Edukasi serius |
| Selasa | Roadmap + studi kasus | Umum + promosi | **Satu-satunya hari promosi** |

### 2.2 Aturan konten wajib

1. **Hanya 1 dari 7 postingan** yang bersifat promosi (hari Selasa). Akun harus terasa edukatif.
2. Setiap carousel wajib punya:
   - **Cover** yang memancing rasa penasaran (judul + ilustrasi).
   - **Isi**: 1 konsep/perintah per slide.
   - **Penutup**: ringkasan + pertanyaan interaksi + CTA simpan/share.
3. Setiap carousel wajib punya **pertanyaan interaksi** di slide penutup untuk memancing komentar.
4. Jumlah slide fleksibel: **6–8 slide** tergantung kompleksitas topik.
5. **Dilarang** menulis label seri seperti "Tips Dev #01", "Tips Dev #02", "Edukasi #3", dsb. di slide mana pun.
6. Konten harus ramah pemula kecuali ditandai Menengah.
7. Gunakan analogi sederhana (misal: REST API = restoran) untuk topik abstrak.
8. Blok kode wajib menggunakan font monospace dan syntax highlight sederhana.
9. **REST API sudah terlalu sering dibahas di feed.** Jangan jadikan REST API tema utama lagi; slot Rabu diisi fundamental web lain (HTTP, browser, HTML/CSS/JS). REST API boleh muncul sebagai contoh pendukung di tema lain, bukan sebagai topik carousel.

---

## 3. Identitas Visual (WAJIB DIIKUTI 100%)

> **Sumber kebenaran:** screenshot postingan existing @qkoh_st (tema terang).
> Web portfolio lama memakai tema gelap — **ABAIKAN** itu untuk desain IG.

### 3.1 Palet warna

```css
--teal: #00A99D;          /* aksen utama, blok judul, border kiri */
--teal-soft: #8fd9d3;     /* dot matrix dekoratif */
--ink: #111111;           /* teks utama, judul */
--ink-soft: #222222;      /* teks deskripsi italic */
--code-bg: #F4F7F7;       /* latar blok kode */
--navy: #1e3a5f;          /* elemen ilustrasi SVG */
--circle-bg: #e6f6f5;     /* lingkaran latar ilustrasi */
--card-bg: #f6fbfa;       /* latar kartu penjelasan */
--accent: var(--teal);    /* warna khas topik, di-set per postingan */
```

### 3.2 Warna khas topik (`accent`)

`accent` hanya mewarnai **label topik di cover** dan **ikon garis** — struktur (balok judul, footer, kartu) tetap teal.

| Topik | accent | Catatan |
|---|---|---|
| Git | `#F05133` | — |
| JavaScript | `#F2861E` | Kuning brand `#F7DF1E` tidak terbaca sebagai teks di atas putih |
| PHP | `#777BB4` | — |
| Laravel | `#FF2D20` | — |
| MySQL / database | `#00618A` | — |
| Tailwind | `#0891B2` | — |
| Bootstrap | `#7952B3` | — |
| Keamanan web | `#D64545` | — |
| REST API / roadmap | `#00A99D` | Tanpa brand → pakai teal |

### 3.3 Tipografi

| Elemen | Font | Ukuran | Weight |
|---|---|---|---|
| Label topik cover | Archivo | 58 px | 900, uppercase |
| Judul cover | Archivo | 76 px (`titleSize: "sm"` → 62) | 900, uppercase |
| Judul slide isi | Archivo | 56 px | 900, uppercase |
| Paragraf utama (`lead`) | Archivo | 34 px | 400 |
| Teks biasa | Archivo | 33 px | 400 |
| Blok kode | JetBrains Mono | 27 px | 500 |
| Nama akun di footer | Archivo | 27 px | 500 |

Fallback font: `Arial, Helvetica` — postingan lama memakai Arial, jadi fallback harus metrik serupa.

### 3.4 Anatomi slide (wajib, sesuai postingan existing)

```
┌──────────────────────────────────────┐
│ ·· titik          [topik]      [01] ·│   ← label topik hanya di cover
│                                      │
│            [ LOGO TEKNOLOGI ]        │   ← cover saja
│                                      │
│  JUDUL DUA WARNA        ████████████ │   ← balok teal bleed ke tepi kanan
│  UPPERCASE              ████████████ │
│                                      │
│  Paragraf / blok konten              │
│                                      │
│ ████  f Qkoh Santoso  ◎ qkoh_st  ▷ qkoh st      ☞ │
└──────────────────────────────────────┘
   ↑ bar teal bleed kiri              ikon swipe / logo ↗
```

Aturan yang tidak boleh dilanggar:

1. **Tanpa strip aksen vertikal di tepi kiri.** Dekorasi memakai klaster titik teal di tepi kiri/kanan, lebar maksimal **56 px** di sisi badan supaya tidak menimpa teks.
2. Judul selalu **uppercase**, dua warna (hitam + teal lewat `==kata==`), disertai **balok teal** yang menembus tepi kanan kanvas.
3. Footer selalu memuat **tiga akun**: `f Qkoh Santoso`, `◎ qkoh_st`, `▷ qkoh st`, didahului **bar teal** yang menembus tepi kiri.
   > Catatan: screenshot postingan menulis "**Q**koh Santoso" (bukan "Okoh"), jadi itu yang dipakai.
4. **Satu ikon swipe saja**, di footer kanan. Di **slide terakhir** ikon swipe diganti **logo @qkoh_st** (`assets/logo.png`) dengan ukuran sama (62×62 px) supaya sudut tidak kosong.
5. Sudut elemen kotak (tanpa rounded besar), kecuali logo badge dan lingkaran ilustrasi.
6. Label topik di cover tidak boleh bernomor seri — lihat larangan §2.2 poin 5. Slot `part` tersedia di kode tapi **dimatikan secara default**.

---

## 4. Struktur file & penamaan

```
template/
├── index.html                              ← daftar & navigasi semua konten
├── 2026-12-16-apa-itu-rest-api.html        ← 1 file per hari posting
├── 2026-12-17-5-perintah-git-jarang-diajarkan.html
├── css/carousel.css                        ← seluruh styling
├── js/carousel.js                          ← renderer + export PNG + highlight
├── js/catalog.js                           ← data daftar konten untuk index.html
├── js/logos.js                             ← pustaka logo & ikon cover
└── assets/logo.png                         ← logo @qkoh_st (arsip; render pakai data URI)
```

`index.html` adalah pintu masuk: daftar seluruh postingan per rentang, dengan saringan jenis dan status.

**`js/catalog.js` adalah satu-satunya sumber jadwal.** Halaman konten ikut memuatnya dan mencocokkan entri lewat nama filenya, lalu memakai `time` dari situ untuk baris caption — jadi jam di index dan di halaman detail tidak mungkin berbeda. Jangan menulis jam tayang langsung di `carousel.js` atau di file harian.

Caption dan hashtag tampil sebagai **bilah sticky di bawah layar** yang bisa dibuka-tutup; tombol **Copy caption** ada di baris atasnya sehingga bisa disalin tanpa membuka panelnya atau menggulir ke dasar halaman.
Tiap halaman konten otomatis mendapat tombol **← Semua konten** di dalam toolbar (disisipkan `carousel.js`) — tidak perlu ditulis manual di file harian. Toolbar-nya sticky dengan latar kaca; jangan diubah jadi elemen terpisah.

**Penamaan file HTML harian wajib:** `<tanggal posting>-<judul-singkat>.html`
format tanggal `YYYY-MM-DD`, judul kebab-case. Contoh: `2026-12-18-laravel-n-plus-1-query.html`.

Cara membuat hari baru: copy file hari sebelumnya, ganti nama sesuai tanggal, lalu **hanya edit blok `window.CONTENT`**. Jangan menyalin ulang `carousel.js` / `carousel.css` per hari.

---

## 5. Skema data `window.CONTENT`

| Field | Isi |
|---|---|
| `slug` | dipakai untuk nama file PNG: `qkoh_st-<slug>-01.png` |
| `topic` | label besar di tengah atas cover, mis. `"GIT"` |
| `accent` | warna khas topik (§3.2) |
| `logo` | `{ brand: "git" }` · `{ icon: "api" }` · `{ file: "…" }` · `{ text: "JS" }` |
| `logoFile` | logo footer slide terakhir, default `assets/logo.png` |
| `level` | `Pemula` / `Pemula–Menengah` / `Menengah` |
| `day`, `date` | info jadwal (hanya tampil di halaman kerja, tidak masuk slide) |
| `socials` | `{ fb, ig, yt }` |
| `caption`, `hashtags` | caption Instagram + array hashtag |
| `slides[]` | 6–8 slide: `{ type, title, eyebrow, step, band, dots, blocks[] }` |

`type` slide: `cover` · `content` · `closing`.

**Markup teks:** `**tebal**`, `*miring*`, `` `inline code` ``, `==teal==`, `\n` untuk pindah baris judul.

> Penanda **boleh melintasi pindah baris** — judul yang dipatahkan di tengah frasa tetap terender. Dulu tidak: `rich()` memakai `.` yang berhenti di `
`, sehingga penandanya tampil mentah sebagai `==teks==` di slide. Ketahuan hanya saat halamannya dibuka di browser, bukan dari QC overflow.

**Tipe blok yang tersedia:**
`heading` · `lead` · `text` · `card` · `list` (variant `dot|check|cross|num`) · `steps` ·
`code` (`lang`, `file`, `tone: neutral|bad|good`) · `compare` (2 kolom) · `table` · `chips` ·
`stats` (before/after) · `illu` · `shot` (screenshot produk) · `ask` (pertanyaan interaksi) · `cta` · `spacer`

### 5.1 Satu ikon hanya untuk satu postingan per rentang

**Dalam satu rentang rencana (biasanya satu bulan), tiap postingan wajib memakai ikon/logo cover yang berbeda.** Tidak boleh ada yang dipakai dua kali.

Alasannya tampilan feed: cover adalah hal pertama yang dilihat, dan ikon yang berulang membuat postingan berbeda terlihat seperti unggahan yang sama. Januari 2027 sempat memakai 8 ikon untuk 31 postingan (`roadmap` 6×, `mysql` 5×, `laravel` 5×) — itu yang diperbaiki.

Cara menerapkannya:

1. **Pilih ikon dari topik postingan itu sendiri, bukan dari tema harinya.** Lima postingan Laravel dalam sebulan bukan berarti lima logo Laravel — `migrasi` untuk migration, `antrean` untuk queue, `cache` untuk cache, dan seterusnya. Warna `accent` yang tetap merah Laravel sudah cukup menandai teknologinya (§3.2).
2. **Kalau belum ada ikon yang cocok, gambar baru** di `js/logos.js` — jangan memaksakan ikon lama yang maknanya jauh. Ikut gaya yang ada: `viewBox` 24×24, `sw: 1.5`, garis saja tanpa isian, ujung membulat.
3. **Logo brand (`git`, `laravel`, `mysql`, …) boleh muncul lagi di rentang berikutnya** — itu identitas teknologi, bukan hiasan. Yang tidak boleh berulang adalah di dalam satu rentang yang sama. Ikon generik sebaiknya tetap diganti antar rentang supaya feed tidak terasa monoton.
4. **Periksa sebelum selesai.** Dari folder `template/`:

   ```bash
   for f in 2027-01-*.html; do grep -m1 -oE 'logo: {[^}]*}' "$f"; done | sort | uniq -c | sort -rn
   ```

   Setiap baris harus berangka **1**. Angka lebih dari 1 berarti ada ikon yang dipakai ulang.

> Lembar kontak seluruh ikon bisa dibuat cepat dengan halaman sementara yang me-render `window.QKLogos.icons` dalam kisi — jauh lebih cepat daripada memeriksa ikon satu per satu lewat cover.

**Pustaka screenshot produk** (`js/shots-<produk>.js`) — untuk postingan promosi produk nyata:

```js
{ type: "shot", name: "kasir", cap: "keterangan di bawah gambar" }
{ type: "shot", name: "dashboard", crop: "top" }   // potong bagian bawah, untuk tangkapan layar panjang
```

- Gambarnya **wajib data URI**, disimpan di `window.QKShots`. Alasannya sama dengan logo akun (§6): `<img src="assets/…">` membuat canvas tainted sehingga **Download PNG gagal di slide itu saja** — gejalanya menipu karena slide lain tetap berhasil.
- Satu berkas per produk (`js/shots-st-smartpoint.js` ≈ 244 KB) dan **hanya dimuat oleh halaman yang memakainya**. Jangan menambahkannya ke file harian lain.
- Sumbernya diambil dari `assets/img/portfolio/<produk>-*-960.jpg` di repo ini. Lebar 960 px pas untuk badan slide yang 936 px — jangan memakai yang 1440 px, ukuran berkasnya naik tanpa hasil yang lebih tajam.
- **Pasangkan tiap screenshot dengan penjelasan fiturnya** (`cap`), jangan ditempel tanpa konteks. Tujuannya pembaca dapat gambaran nyata, bukan sekadar hiasan.
- Setelah menambah slide bergambar, **uji export PNG-nya**, bukan hanya pratinjau — lihat §6.

**Pustaka logo** (`js/logos.js`):
`brands` = logo resmi (Simple Icons, CC0): git, javascript, php, laravel, mysql, tailwindcss, bootstrap, vuedotjs.
`icons` = ikon garis mengikuti `accent`: api (client ⇄ server, gambar sendiri), security, database, roadmap, server.
**Dilarang memakai badge inisial huruf sebagai logo cover** — hanya cadangan terakhir kalau logo/ikon belum tersedia.

---

## 6. Alur kerja produksi

1. Jalankan server lokal dari folder `template/`:
   `python -m http.server 8777` → buka `http://127.0.0.1:8777/<file-hari-ini>.html`

> **Aturan gambar di dalam slide.** Semua gambar yang masuk kanvas wajib berupa **inline SVG** atau **data URI** — jangan `<img src="assets/…">`.
> Gambar dari luar halaman membuat canvas *tainted*, sehingga `toDataURL()` melempar `SecurityError` dan tombol Download PNG gagal **hanya pada slide yang memuat gambar itu**.
> Karena itu logo @qkoh_st di footer slide terakhir disimpan sebagai data URI di `js/logos.js` (`QKLogos.account`), bukan sebagai file `assets/logo.png`.
> Efek yang sama muncul kalau memakai `logo: { file: "…" }` di cover — konversi dulu ke data URI.
> `assets/logo.png` tetap disimpan sebagai arsip sumber, tapi tidak dipakai saat render.

> **Batasan html2canvas lain yang sudah kena.** `background-image: radial-gradient(...)` yang di-tile **tidak ikut ter-render** ke PNG — dot matrix dekoratif sempat hilang di hasil export padahal tampil di preview.
> Karena itu dot matrix digambar sebagai `<svg><circle>` di `carousel.js` (`renderDots`), bukan lewat CSS gradient.
> Aturan umum: **apa pun yang harus muncul di PNG jangan dibuat dari gradient CSS** — pakai elemen SVG atau warna solid, lalu cek hasil export-nya, bukan hanya preview.
2. Cek panel peringatan di atas deck. Slide yang kontennya meluber ditandai **outline merah** + peringatan — perbaiki dulu, jangan di-export.
3. Klik **Download semua PNG** → menghasilkan `qkoh_st-<slug>-01.png` … `-07.png`, masing-masing 1080×1350 px.
4. Klik **Copy caption** untuk caption + hashtag.

### Checklist sebelum posting

- [ ] 6–8 slide, cover memancing penasaran, penutup berisi ringkasan + pertanyaan interaksi + CTA
- [ ] Tidak ada label seri di slide mana pun
- [ ] Hanya 1 ikon swipe (footer kanan), slide terakhir memakai logo
- [ ] Tidak ada slide yang kena peringatan overflow
- [ ] Hari ini bukan hari promosi kedua dalam minggu yang sama (promosi hanya Selasa)

---

## 7. Rencana konten (folder `plan/`)

**Semua file rencana konten disimpan di folder `plan/`** — tidak di root, tidak di `template/`.

```
plan/
├── analisa-jam-tayang.md                                         ← dasar jam tayang (§7.3)
├── 2026-12-15-sd-2026-12-22-rencana-konten.md
├── Rencana Konten Instagram @qkoh_st – 16–22 Desember 2026.pdf   ← arsip sumber
└── …rencana rentang berikutnya
```

**Penamaan:** `<tanggal awal>-sd-<tanggal akhir>-rencana-konten.md`, format `YYYY-MM-DD`.
Contoh: `2026-12-23-sd-2026-12-29-rencana-konten.md`.

### 7.1 Cara menyusun rencana baru

Ketika diminta membuat rencana untuk rentang tanggal tertentu, **ikuti struktur file rencana yang sudah ada** — jangan mengarang format baru:

1. Judul + catatan acuan ke CLAUDE.md
2. Tabel **ritme mingguan** berisi hari, tanggal, tema, tingkat, dan **status** file HTML-nya
3. Satu bagian per hari, masing-masing memuat: tujuan (jika perlu), `accent` + `logo` cover, cover, rincian isi per slide, penutup, caption, hashtag
   > **Tiap hari wajib dapat ikon cover yang berbeda** — lihat §5.1. Tentukan ikonnya sejak menyusun rencana, jangan menunggu file HTML-nya dibuat.
4. Bagian **langkah berikutnya**
5. Bagian **topik yang sudah terpakai** pada rentang itu

### 7.2 Rencana baru wajib langsung masuk katalog

**Begitu file rencana dibuat, daftarkan seluruh harinya ke `template/js/catalog.js`** — jangan menunggu file HTML-nya jadi.

- Entri tanpa `file` otomatis tampil di `index.html` sebagai kartu bergaris putus-putus berlabel **Rencana · belum dibuat**, tidak bisa diklik.
- `publish` (YYYY-MM-DD) dipakai index untuk menandai **sudah tayang / tayang hari ini / belum tayang** secara otomatis.
- `time`, `reason`, dan `special` berisi jam tayang beserta alasannya (§7.3). **Semua keterangan jadwal hanya muncul sebagai tooltip** saat kartu di-hover — jangan mencetaknya di dalam kartu, supaya tinggi tiap kartu tetap seragam.
- `scheduled: true` untuk postingan yang sudah dijadwalkan di Instagram. Kartunya bertanda **Sudah dijadwalkan**, dan berubah sendiri jadi **Sudah tayang** begitu tanggal + jamnya lewat (dihitung dalam WIB, bukan zona waktu komputer).
- Index menyediakan saringan ganda: **Jenis** (Semua/Edukasi/Promosi) dan **Status** (Sudah tayang/Dijadwalkan/Belum tayang/Belum dibuat), keduanya bekerja bersamaan.

> **Jebakan yang sudah pernah kena:** jangan memberi kartu atribut `data-status` — nama itu dipakai tombol filter di toolbar, dan selektor global `[data-status]` akan ikut menimpa isi kartu. Kartu memakai `data-state`, dan semua selektor tombol dibatasi ke `.toolbar`.
- Begitu file HTML hariannya dibuat, isi `file` dan `slides` pada entri itu — kartunya berubah jadi tautan aktif.
- Tambahkan juga grup rentang barunya beserta tautan ke file rencana di folder `plan/`.

```js
{ "range": "1–7 Januari 2027", "plan": "../plan/2027-01-01-sd-2027-01-07-rencana-konten.md",
  "items": [
    { "file": "", "date": "1 Januari 2027", "day": "Jumat", "topic": "LARAVEL",
      "title": "Judul rencana", "level": "Menengah", "accent": "#FF2D20",
      "slides": 0, "promo": false }
  ] }
```

Dengan begitu `index.html` selalu menjadi papan status: apa yang sudah jadi, apa yang masih rencana.

### 7.3 Rencana baru wajib disertai analisa jam tayang

Setiap kali menyusun rencana rentang baru, **tentukan jam tayang tiap harinya**, jangan memakai 19:00 untuk semua tanggal.

Langkahnya:

1. Baca [`plan/analisa-jam-tayang.md`](plan/analisa-jam-tayang.md) — di situ ada jadwal per hari, perlakuan untuk tanggal merah, dan dasar pemikirannya.
2. Petakan tiap tanggal di rentang baru: hari kerja, Jumat, akhir pekan, menjelang libur panjang, atau tanggal merah.
3. **Cek kalender resmi tahun berjalan** untuk libur nasional dan cuti bersama (SKB 3 Menteri) — daftarnya berubah tiap tahun dan tidak boleh ditebak.
4. Tulis hasilnya di bagian "Penerapan" dokumen analisa, lalu isi `time`, `reason`, dan `special` pada tiap entri di `template/js/catalog.js`.
5. Hari promosi (Selasa) **tetap 19:00** — pembaca butuh waktu membuka profil dan mengirim DM.

> **Jam tayang di dokumen itu masih hipotesis**, disusun dari profil audiens, bukan dari Instagram Insights @qkoh_st. Begitu ada data asli dari Insights (Audiens → Waktu paling aktif), ganti isinya dengan angka sebenarnya dan sesuaikan katalognya. Jangan menuliskan jam hasil penalaran seolah-olah hasil pengukuran.

### 7.4 Postingan ucapan event

Untuk hari besar (Natal, Tahun Baru, Isra Mikraj, dan sejenisnya) dibuat **postingan ucapan tersendiri**, terpisah dari konten harian.

| Aturan | Ketentuan |
|---|---|
| Jumlah slide | **Satu slide saja** — tanpa cover/isi/penutup, tanpa nomor langkah |
| Rasio | **Tetap 4:5 (1080×1350)** seperti carousel biasa, supaya seragam di feed |
| Isi slide | "Selamat …" (mono) → nama hari besar (huruf sambung teal) → tanggal (emas `#E0A528`) → satu kalimat penutup |
| Ilustrasi | `QKEventArt` di `js/logos.js`: `natal`, `tahunbaru`, `isramikraj` |
| Jam tayang | **07:00 WIB** — jam orang saling berkirim ucapan |
| Caption | Ucapan singkat, **tanpa jualan dan tanpa istilah teknis** |
| Penamaan file | `<tanggal>-ucapan-<nama-event>.html` |

> **Batas panjang judul ucapan.** Slide ucapan hanya punya **1112 px** ruang isi, dan tata letaknya pas-pasan: ilustrasi 470 px + eyebrow + judul + tanggal + catatan sudah memakai hampir seluruhnya.
> `title` ditulis dengan huruf sambung 164 px, jadi **harus muat satu baris** — kira-kira maksimal 11–12 karakter. Begitu turun ke baris kedua, tingginya bertambah 167 px dan slide-nya langsung meluber.
> Karena itu tahun **tidak ditulis di `title`** kalau namanya sudah panjang: "Tahun Baru" (bukan "Tahun Baru 2027"), sebab `subtitle` di bawahnya sudah memuat tanggal lengkap.

**Hari yang ada eventnya berisi 2 postingan:** ucapan pukul 07:00, lalu konten harian sesuai tema harinya tetap tayang di jam tanggal merah (11:00).

Di katalog, entri ucapan ditandai `event: true` → muncul lencana **event** berwarna emas dan bisa disaring lewat filter jenis **Event**.

```js
slides: [{ type: "event", art: "natal", eyebrow: "Selamat Merayakan",
           title: "Natal 2026", subtitle: "25 DESEMBER 2026", note: "…" }]
```

### 7.5 Larangan konten redundan

**Sebelum menyusun rencana baru, baca semua file di `plan/`** dan kumpulkan daftar "topik yang sudah terpakai".

- ❌ Jangan mengulang topik, analogi, atau contoh kasus yang sudah dipakai di rentang sebelumnya.
- ❌ Jangan mengulang topik yang sama di dalam satu rentang (mis. dua hari sama-sama membahas eager loading).
- ✅ Boleh melanjutkan topik lama **asal sudutnya benar-benar baru** dan ditulis eksplisit di rencana, mis. "lanjutan REST API: status code & error handling (dasar REST API sudah dibahas 16 Des)".
- ✅ Setiap rencana baru wajib menutup dengan daftar topik terpakainya sendiri, supaya rentang berikutnya punya acuan.

Ritme mingguan §2.1 tetap berlaku di setiap rentang: tema harian mengikuti hari, dan hanya hari Selasa yang boleh promosi.