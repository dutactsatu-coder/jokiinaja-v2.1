# JokiinAja by Aqfi

Platform penyedia jasa joki tugas sekolah dengan kualitas premium dan harga terjangkau.

## 🚀 Quick Start

### Jika Ada Black Screen atau Port 8080:

**Jalankan Troubleshooter:**
```bash
# Double-click file ini
troubleshoot.bat
```

**Atau Force Port 8080:**
```bash
# Double-click file ini
run-8080.bat
```

### Opsi 1: Otomatis (Recommended)
```bash
# Windows CMD
setup.bat

# Atau PowerShell
.\setup.ps1

# Jalankan aplikasi
run.bat
# atau
.\run.ps1
```

### Opsi 2: Manual Setup
```bash
# Install Node.js dulu: https://nodejs.org/

# Frontend
cd frontend
npm install
npm start

# Backend (terminal baru)
cd backend
npm install
npm run dev
```

### Opsi 3: Debug Files (Tanpa Setup)
Buka file HTML langsung di browser:
- `browser-test.html` - Test browser basic functionality
- `component-test.html` - Test semua komponen website
- `debug.html` - Website lengkap tanpa Node.js
- `calculator-debug.html` - Kalkulator harga saja
- `loading-test.html` - Loading screen saja

## 📋 Prerequisites

- **Node.js** (v16+) - [Download](https://nodejs.org/)
- **MongoDB** (untuk backend) - [Download](https://mongodb.com)
- **Browser Modern** (Chrome, Firefox, Edge)

## 🔧 Troubleshooting Black Screen

### Quick Fix:
1. **Run troubleshooter**: `troubleshoot.bat`
2. **Force port 8080**: `run-8080.bat`
3. **Use debug files**: `debug.html`

### Common Solutions:
1. **Hard refresh**: Ctrl+F5 or Ctrl+Shift+R
2. **Clear browser cache**
3. **Try different browser**
4. **Check console**: F12 → Console tab
5. **Kill processes**: End task for node.exe
6. **Clear cache**: Delete `node_modules/.cache`

### If Still Black:
- Use `debug.html` - works without Node.js
- Check `TROUBLESHOOTING.md`
- Reinstall Node.js completely

## 🌐 Akses Website

- **Frontend**: http://localhost:8080 (atau 3000)
- **Backend API**: http://localhost:5000
- **Admin Login**: admin@jokiinaja.com / admin123

## 📱 Fitur Utama

- ✅ Landing page responsif dengan animasi
- ✅ Kalkulator harga dinamis dengan kode diskon
- ✅ Sistem testimoni pelanggan
- ✅ Admin dashboard untuk edit konten
- ✅ Theme switcher (Light, Dim, Dark)
- ✅ Loading screen dengan animasi roket
- ✅ Integrasi WhatsApp untuk pemesanan

## 🛠️ Tech Stack

### Frontend
- React.js + Tailwind CSS
- Framer Motion (animasi)
- Axios (API calls)

### Backend
- Node.js + Express.js
- MongoDB + Mongoose
- JWT Authentication

## 📂 Struktur Proyek

```
jokiinajaa/
├── frontend/ (React app)
├── backend/ (Express API)
├── debug.html (Full website debug)
├── calculator-debug.html (Calculator debug)
├── loading-test.html (Loading screen debug)
├── setup.bat/ps1 (Auto setup)
├── run.bat/ps1 (Auto run)
├── run-8080.bat/ps1 (Force port 8080)
├── troubleshoot.bat (Black screen fixer)
└── TROUBLESHOOTING.md (Help guide)
```

## 🎯 Testing Checklist

- [ ] Website buka di http://localhost:8080
- [ ] Loading screen muncul 3 detik
- [ ] Theme switcher bekerja
- [ ] Kalkulator perhitungan benar
- [ ] WhatsApp link terbuka
- [ ] Admin login berfungsi
- [ ] Responsive di mobile

## 📞 Kontak

- **WhatsApp**: +62 821 2528 3598
- **Instagram**: [@jokiinaja_byaqfiy](https://www.instagram.com/jokiinaja_byaqfiy?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==)

## 📝 Lisensi

MIT License - bebas digunakan untuk keperluan komersial dan personal.
```

3. Setup Frontend:
```bash
cd ../frontend
npm install
npm start
```

4. Buka browser di `http://localhost:3000`

## Struktur Proyek

```
jokiinaja/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── layout/
│   │   │   ├── ui/
│   │   │   ├── sections/
│   │   │   └── admin/
│   │   ├── contexts/
│   │   ├── hooks/
│   │   ├── services/
│   │   └── utils/
│   └── package.json
├── backend/
│   ├── src/
│   │   ├── models/
│   │   ├── controllers/
│   │   ├── routes/
│   │   ├── middleware/
│   │   └── config/
│   └── package.json
└── README.md
```

## API Endpoints

### Auth
- `POST /api/auth/login` - Login admin
- `POST /api/auth/register` - Register user

### Testimonials
- `GET /api/testimonials` - Get approved testimonials
- `POST /api/testimonials` - Add new testimonial

### Services
- `GET /api/services` - Get all active services

### Orders
- `POST /api/orders` - Create new order

## Kontribusi

1. Fork repository
2. Buat branch fitur baru (`git checkout -b feature/AmazingFeature`)
3. Commit perubahan (`git commit -m 'Add some AmazingFeature'`)
4. Push ke branch (`git push origin feature/AmazingFeature`)
5. Buat Pull Request

## Lisensi

Distributed under the MIT License. See `LICENSE` for more information.

## Kontak

Aqfi - [@jokiinaja_byaqfiy](https://www.instagram.com/jokiinaja_byaqfiy)

WhatsApp: +62 821 2528 3598