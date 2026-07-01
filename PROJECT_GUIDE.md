# AbsenX - Smart Attendance System

Sistem absensi modern dengan teknologi biometrik, dibangun dengan Next.js 15, TypeScript, dan Tailwind CSS.

## 🚀 Features

- ✅ **Modern Landing Page** - UI minimalis dark mode dengan gradient styling
- ✅ **Biometric Authentication** - Simulasi Touch ID dengan animasi profesional
- ✅ **Google Apps Script Integration** - POST data absensi otomatis
- ✅ **Real-time Loading States** - Fingerprint scanning simulation (1.5s)
- ✅ **Toast Notifications** - Feedback visual menggunakan Sonner
- ✅ **Smooth Animations** - Framer Motion untuk transisi yang elegant
- ✅ **Fully Responsive** - Mobile & desktop compatible
- ✅ **TypeScript** - Type-safe code
- ✅ **Next.js 15 App Router** - Latest architecture

## 📁 Project Structure

```
absenx/
├── app/
│   ├── layout.tsx           # Root layout dengan dark mode
│   ├── page.tsx             # Home page (landing)
│   ├── globals.css          # Global styles
│   ├── verify/
│   │   └── page.tsx         # Biometric verification page
│   └── success/
│       └── page.tsx         # Success confirmation page
├── components/
│   └── ui.tsx               # Reusable UI components
├── services/
│   └── attendance.service.ts # Google Apps Script integration
├── types/
│   └── attendance.ts        # TypeScript interfaces
├── tailwind.config.mjs      # Tailwind configuration
├── postcss.config.mjs       # PostCSS configuration
└── package.json
```

## 🎯 Pages

### 1. Home Page (`/`)
- Modern SaaS landing page
- Gradient title "AbsenX"
- Subtitle "Smart Attendance System"
- Features list dengan bullet points
- CTA button "Absen Sekarang"
- Smooth animations dengan Framer Motion
- Dark mode (zinc/black palette)

### 2. Verify Page (`/verify`)
- Apple-style authentication UI
- Fingerprint icon dengan pulsing animation
- Status text "Verifikasi Kehadiran"
- Touch ID button
- 1.5 second loading simulation saat fingerprint scanning
- Loading spinner during API call
- Toast notifications untuk success/error

### 3. Success Page (`/success`)
- Large green checkmark icon
- Success message "Absensi Berhasil"
- Display waktu absensi yang tersimpan
- Confirmation details (✓ Data disimpan, ✓ Verifikasi berhasil, ✓ Status: Hadir)
- Button "Kembali ke Home"
- Pulse animation di checkmark icon

## 🔧 Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4
- **Animations**: Framer Motion
- **Notifications**: Sonner
- **Icons**: Lucide React
- **API**: Google Apps Script

## 📦 Dependencies

```json
{
  "next": "16.2.9",
  "react": "19.2.4",
  "react-dom": "19.2.4",
  "typescript": "^5",
  "tailwindcss": "^4",
  "framer-motion": "^12.42.2",
  "lucide-react": "^1.22.0",
  "sonner": "^2.0.7"
}
```

## 🚀 Quick Start

### Installation

```bash
cd absenx
npm install
```

### Development

```bash
npm run dev
```

Server akan berjalan di `http://localhost:3000` (atau port berikutnya yang tersedia)

### Build

```bash
npm run build
npm start
```

## 🔌 API Integration

### Google Apps Script Endpoint

```
Method: POST
URL: https://script.google.com/macros/s/AKfycbzmjt3r8zHurjgEHQmF7Qry9IzNWEfORiLH0_806CX5su5Z9LAew66a7sSqzrak2Or_tg/exec

Body:
{
  "nama": "Jovanka",
  "tanggal": "2024-01-15",
  "jam": "09:30:45",
  "status": "Hadir",
  "device": "MacBook"
}
```

### Service Implementation

File: `services/attendance.service.ts`

```typescript
// Send attendance data
const response = await sendAttendance({
  nama: "Jovanka",
  tanggal: "2024-01-15",
  jam: "09:30:45",
  status: "Hadir",
  device: "MacBook"
});

// Get current date & time
const { date, time } = getCurrentDateTime();

// Get device info
const device = getDeviceInfo();
```

## 🎨 UI Components

### Button Component
```tsx
<Button variant="primary">Absen Sekarang</Button>
<Button variant="secondary">Kembali</Button>
```

### Container Component
```tsx
<Container>
  {/* Full-screen centered layout */}
</Container>
```

### Card Component
```tsx
<Card>
  {/* Zinc-900 background dengan border */}
</Card>
```

### LoadingSpinner Component
```tsx
<LoadingSpinner />
```

## 🌊 User Flow

```
Home (/
   ↓ "Absen Sekarang"
Verify (/verify)
   ↓ "Gunakan Touch ID"
   (1.5s fingerprint simulation)
   ↓ Send data to Google Apps Script
Success (/success)
   ↓ "Kembali ke Home"
Home
```

## 🎯 Features Breakdown

### 1. Home Page
- Gradient title dengan text clipping
- Features list dengan animated dots
- Smooth fade-in animations
- CTA button dengan hover effect
- Responsive padding

### 2. Verify Page
- Fingerprint icon dengan scale animation
- Pulsing ring effect saat scanning
- Loading state dengan spinner
- Toast notifications (Sonner)
- Disabled button saat loading
- Error handling

### 3. Success Page
- Green checkmark dengan scale & bounce animation
- Pulsing shadow effect
- Session storage untuk menyimpan waktu absensi
- Success details list
- Smooth transitions

## ⚙️ Animation Features

- **Page Transitions**: Framer Motion fade + slide
- **Icon Animations**: Scale, pulse, bounce effects
- **Loading States**: Rotating spinner, blinking text
- **Button States**: Hover, active, disabled
- **Staggered Animations**: Sequential element animations

## 📱 Responsive Design

- Mobile-first approach
- Padding & margin responsive
- Text size adaptive
- Touch-friendly buttons (min height 44px)
- Works on all screen sizes

## 🔒 Security Features

- TypeScript untuk type safety
- No CORS issues (menggunakan no-cors mode)
- Data validation sebelum send
- Error handling & user feedback
- Secure device info detection

## 🚨 Error Handling

- Try-catch blocks di service layer
- Toast notifications untuk user feedback
- Graceful error messages
- Retry capability
- Console logging untuk debugging

## 📝 Notes

- Endpoint Google Apps Script menggunakan `mode: "no-cors"` karena CORS restrictions
- Attendance data disimpan di `sessionStorage` untuk temporary display
- Device info otomatis detect dari user agent
- Time format: HH:mm:ss (24-hour format)
- Date format: YYYY-MM-DD

## 🔄 Workflow

1. User membuka home page
2. Click "Absen Sekarang" → navigate ke verify page
3. Di verify page, click "Gunakan Touch ID"
4. 1.5 detik simulasi fingerprint scanning
5. Data disiapkan dan dikirim ke Google Apps Script
6. Tunggu response dari API
7. Redirect ke success page jika berhasil
8. Display waktu absensi
9. User bisa kembali ke home

## 💡 Best Practices Applied

- ✅ Next.js 15 App Router
- ✅ Client components dengan "use client"
- ✅ TypeScript strict mode
- ✅ Component composition & reusability
- ✅ Tailwind CSS utility classes
- ✅ Framer Motion untuk animations
- ✅ Proper error handling
- ✅ Responsive design
- ✅ SEO metadata
- ✅ Accessibility considerations

## 🧪 Testing

Untuk test manual:

1. Home page: Verifikasi landing page loaded
2. Verify page: Click button, lihat fingerprint animation
3. Animations: Monitor scanning effect selama 1.5 detik
4. API: Check console untuk request details
5. Success page: Verifikasi time display
6. Navigation: Test back button & links

## 📚 Additional Resources

- [Next.js 15 Docs](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com)
- [Framer Motion](https://www.framer.com/motion/)
- [Sonner Toast](https://sonner.emilkowal.ski/)
- [Lucide Icons](https://lucide.dev)

## 📄 License

MIT

## 👨‍💻 Author

Created with ❤️ for AbsenX - Smart Attendance System
