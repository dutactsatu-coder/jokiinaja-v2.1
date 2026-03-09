# JokiinAja Debug Files

File HTML ini dibuat untuk membantu debugging dan testing komponen website JokiinAja secara standalone tanpa perlu menjalankan React app.

## File yang Tersedia

### 1. `debug.html`
File HTML lengkap yang berisi seluruh website JokiinAja dengan:
- ✅ Loading screen dengan animasi roket
- ✅ Theme switcher (Light, Dim, Dark)
- ✅ Semua section: Hero, Services, Calculator, Testimonials, Footer
- ✅ Kalkulator harga dengan logika lengkap
- ✅ Form testimoni
- ✅ JavaScript interaktif untuk semua fitur
- ✅ Responsive design dengan Tailwind CSS

**Cara pakai:**
1. Buka file `debug.html` di browser
2. Website akan menampilkan loading screen selama 3 detik
3. Setelah loading, semua fitur bisa digunakan
4. Buka Developer Tools (F12) untuk melihat console logs

### 2. `calculator-debug.html`
File HTML khusus untuk testing kalkulator harga:
- ✅ Interface kalkulator yang identik dengan React version
- ✅ Logika perhitungan yang sama persis
- ✅ Breakdown harga yang detail
- ✅ Tombol WhatsApp order
- ✅ Console logging untuk debugging
- ✅ Animasi hasil perhitungan

**Cara pakai:**
1. Buka file `calculator-debug.html` di browser
2. Pilih layanan, input jumlah, centang opsi express jika perlu
3. Masukkan kode diskon (JOKI10 = 10% off, FAST20 = 20% off)
4. Klik "Hitung Harga"
5. Lihat breakdown lengkap dan total harga
6. Klik "Pesan via WhatsApp" untuk test integrasi

### 3. `frontend/public/index.html`
File HTML template untuk React app:
- ✅ Template standar Create React App
- ✅ Meta tags untuk SEO
- ✅ PWA manifest support
- ✅ Placeholder untuk favicon

## Fitur Debug

### Console Logging
Buka Developer Tools (F12) → Console untuk melihat:
- Perubahan service selection
- Detail perhitungan harga
- Status form submission
- Error handling

### Theme Testing
Gunakan tombol theme switcher untuk test:
- Light mode (default)
- Dim mode (gray tones)
- Dark mode (dark background)

### Responsive Testing
Resize browser window atau gunakan device toolbar di DevTools untuk test responsivitas di berbagai ukuran layar.

## Perbedaan dengan React Version

### Keunggulan Debug Files:
- ✅ Tidak perlu setup Node.js/React
- ✅ Bisa langsung dibuka di browser
- ✅ Loading instant tanpa build process
- ✅ Console logging lebih detail
- ✅ Mudah debug JavaScript errors

### Kekurangan:
- ❌ Tidak ada routing (single page only)
- ❌ Tidak ada state management React
- ❌ Tidak ada API calls ke backend
- ❌ Animasi Framer Motion diganti dengan CSS

## Testing Checklist

### Kalkulator Harga:
- [ ] Pilih layanan → label quantity berubah
- [ ] Input jumlah → perhitungan real-time
- [ ] Centang express → biaya tambahan
- [ ] Input kode diskon → diskon applied
- [ ] Klik hitung → breakdown muncul
- [ ] Total harga sesuai perhitungan manual

### Testimoni:
- [ ] Form validation bekerja
- [ ] Submit berhasil (alert muncul)
- [ ] Form reset setelah submit

### Theme Switcher:
- [ ] Light mode: background putih, text gelap
- [ ] Dim mode: background abu-abu, text medium
- [ ] Dark mode: background gelap, text terang
- [ ] Theme tersimpan di localStorage

### Responsive:
- [ ] Mobile (< 768px): layout stack vertikal
- [ ] Tablet (768px - 1024px): 2 kolom grid
- [ ] Desktop (> 1024px): 4 kolom grid

## Troubleshooting

### Jika file tidak bisa dibuka:
1. Pastikan browser mendukung HTML5 dan ES6
2. Coba browser lain (Chrome, Firefox, Edge)
3. Pastikan file tidak corrupt saat download

### Jika kalkulator tidak bekerja:
1. Buka Console (F12) → tab Console
2. Lihat error messages
3. Check apakah JavaScript enabled di browser

### Jika styling tidak muncul:
1. Pastikan koneksi internet (untuk Tailwind CDN)
2. Coba offline: download Tailwind CSS dan load locally

## Next Steps

Setelah testing dengan file debug ini berhasil:
1. Setup Node.js dan npm
2. Install dependencies: `npm install`
3. Jalankan React app: `npm start`
4. Jalankan backend: `npm run dev`
5. Test integrasi frontend-backend

## Support

Jika ada pertanyaan atau bug ditemukan, silakan hubungi developer atau buat issue di repository GitHub.