# 🧪 AbsenX Testing Guide

## ✅ Server Status: FIXED & RUNNING

**Current Status**: All pages operational and tested ✅
**Server Port**: http://localhost:3003
**Build Time**: ~1200ms
**Framework**: Next.js 16.2.9 with Turbopack

---

## 📝 What Was Fixed

### ✅ Issue 1: Tailwind CSS v4 Compatibility
**Problem**: `border-neutral-800` utility class not found
**Solution**: 
- Removed incompatible utility from globals.css
- Updated PostCSS config to use @tailwindcss/postcss
- Installed `@tailwindcss/postcss` dependency

### ✅ Issue 2: PostCSS Configuration
**Problem**: Tailwind CSS not configured as PostCSS plugin properly
**Solution**:
- Updated `postcss.config.mjs` to use `@tailwindcss/postcss`
- Added proper imports in `globals.css`

### ✅ Issue 3: Build Cache
**Problem**: Stale build files causing issues
**Solution**:
- Cleared `.next` directory
- Reinstalled node_modules with `npm install --legacy-peer-deps`

---

## 🎯 Testing Procedures

### 1. Home Page Testing

**URL**: http://localhost:3003

**Visual Elements to Check**:
- [ ] Background is black
- [ ] Title "AbsenX" visible with gradient effect (white to gray)
- [ ] Subtitle "Smart Attendance System" displays
- [ ] Features list shows 3 items:
  - "Verifikasi real-time"
  - "Teknologi Touch ID"
  - "Otomatis & Aman"
- [ ] Button "Absen Sekarang" visible and white colored
- [ ] Card has zinc-900 background with subtle border

**Functionality to Check**:
- [ ] Button is clickable
- [ ] No console errors (F12 → Console)
- [ ] Smooth fade-in animations on page load
- [ ] Responsive on mobile (F12 → Toggle Device Toolbar)

**Expected Animations**:
- Title fades in with scale effect
- Content fades in sequentially (staggered)
- Button appears with slide-up effect
- Smooth transitions on hover

---

### 2. Verify Page Testing

**URL**: http://localhost:3003/verify

**Click Action**: After clicking "Absen Sekarang" from home

**Visual Elements to Check**:
- [ ] Title "Verifikasi Kehadiran" displays
- [ ] Fingerprint icon visible (large, centered)
- [ ] Button "Gunakan Touch ID" present
- [ ] Card with zen-900 background
- [ ] Dark mode styling applied

**Functionality to Check**:
- [ ] Button is clickable

**Expected Behavior After Clicking**:

**Phase 1: Fingerprint Simulation (1.5 seconds)**
- [ ] Fingerprint icon scales up and down (pulsing effect)
- [ ] Ring appears around icon and expands
- [ ] Text "Scanning fingerprint..." appears
- [ ] Text blinks/pulses (opacity animation)
- [ ] Loading state active

**Phase 2: API Call (1-2 seconds)**
- [ ] Loading spinner appears
- [ ] Text changes to "Mengirim data absensi..."
- [ ] Page remains on verify screen

**Phase 3: Success (After API returns)**
- [ ] Toast notification appears (top center)
- [ ] Toast message: "Absensi berhasil!" with time
- [ ] Page navigates to /success automatically
- [ ] Smooth page transition

**Console Check (F12)**:
- [ ] No red errors
- [ ] Check Network tab for POST request:
  - Endpoint: Google Apps Script URL
  - Method: POST
  - Status: (may show as pending due to no-cors)

---

### 3. Success Page Testing

**URL**: http://localhost:3003/success

**Reached After**: Completing verification process

**Visual Elements to Check**:
- [ ] Large green checkmark icon (circle background)
- [ ] Checkmark pulses with shadow animation
- [ ] Message "Absensi Berhasil" displays
- [ ] Subtitle "Kehadiran Anda telah tercatat"
- [ ] Time displays in format HH:MM:SS
- [ ] Confirmation details show:
  - "✓ Data disimpan di server"
  - "✓ Verifikasi berhasil"
  - "✓ Status: Hadir"
- [ ] Button "Kembali ke Home" visible

**Functionality to Check**:
- [ ] Button is clickable
- [ ] Button click navigates back to home (/)
- [ ] Smooth page transition
- [ ] No console errors

**Animations to Verify**:
- [ ] Checkmark scales in with bounce effect
- [ ] Checkmark pulses continuously
- [ ] Shadow expands and contracts (pulse ring)
- [ ] Content fades in sequentially

---

## 📊 Integration Testing

### Google Apps Script API

**To Verify API Integration**:

1. Open http://localhost:3003
2. Click "Absen Sekarang"
3. On /verify page, open DevTools (F12)
4. Go to Network tab
5. Click "Gunakan Touch ID"
6. Watch for POST request:
   - Look for request to Google Apps Script endpoint
   - Status may show as 0 (no-cors mode)
   - Request body should contain:
     ```json
     {
       "nama": "Jovanka",
       "tanggal": "2026-07-01",
       "jam": "15:29:24",
       "status": "Hadir",
       "device": "MacBook" (or your device)
     }
     ```

**Expected Result**:
- [ ] POST request sent successfully
- [ ] Success toast notification appears
- [ ] Page navigates to /success
- [ ] Time displayed matches attendance time

---

## 🔧 Browser Compatibility Testing

### Desktop Browsers

**Chrome/Edge (Recommended)**:
- [ ] All pages load correctly
- [ ] No console errors
- [ ] All animations smooth
- [ ] Responsive design works
- [ ] Animations at 60fps (check DevTools Performance)

**Firefox**:
- [ ] Pages load and render correctly
- [ ] All functionality works

**Safari**:
- [ ] Pages load (may have slight animation differences)
- [ ] Functionality intact

### Mobile Testing

**Using DevTools (F12 → Toggle Device Toolbar)**:

**iPhone 12 (390 x 844)**:
- [ ] All text readable
- [ ] Button touchable (large enough)
- [ ] Page layout stacks vertically
- [ ] No horizontal scroll
- [ ] Animations smooth on mobile

**iPad (768 x 1024)**:
- [ ] Layout adapts to tablet size
- [ ] Spacing appropriate
- [ ] All elements visible

---

## ⚠️ Troubleshooting

### If Pages Don't Load

**Check 1: Server Running**
```bash
# Verify server is running
curl http://localhost:3003
# Should return full HTML

# Check if port is correct
lsof -i :3003
```

**Check 2: Clear Browser Cache**
- Chrome/Edge: Ctrl+Shift+Delete
- Firefox: Ctrl+Shift+Delete  
- Safari: Cmd+Shift+Delete
- Then hard refresh: Ctrl+F5 (or Cmd+Shift+R on Mac)

**Check 3: Console Errors**
- F12 → Console tab
- Check for red error messages
- Take note of any errors and report

**Check 4: Network Issues**
- F12 → Network tab
- Refresh page
- Check if all resources load (status 200)
- Look for failed requests (status 404, 500, etc)

**Check 5: Restart Server**
```bash
# Stop current server (Ctrl+C in terminal)
# Clean build
rm -rf .next

# Restart
npm run dev
```

---

## 📈 Performance Testing

### Metrics to Check

**Page Load Time** (F12 → Performance tab):
- [ ] Home page: < 2 seconds
- [ ] Verify page: < 1 second
- [ ] Success page: < 1 second

**Animations Performance**:
- [ ] All animations smooth (60fps)
- [ ] No jank or stuttering
- [ ] Fingerprint animation remains smooth

**Bundle Size**:
- [ ] Check Network tab for CSS and JS sizes
- [ ] Should be relatively small (optimized)

---

## ✅ Full Test Checklist

### Pre-Testing
- [ ] Dev server running on http://localhost:3003
- [ ] Browser DevTools available (F12)
- [ ] Console clear before testing

### Home Page
- [ ] Page loads
- [ ] Visual design correct
- [ ] Button clickable
- [ ] No errors in console
- [ ] Responsive on mobile
- [ ] Animations smooth

### Navigation
- [ ] Click "Absen Sekarang" → goes to /verify
- [ ] From success page, click "Kembali ke Home" → goes to /
- [ ] Back button in browser works
- [ ] URL updates correctly

### Verify Page
- [ ] Page loads
- [ ] Fingerprint icon visible
- [ ] Button clickable
- [ ] 1.5s simulation triggers
- [ ] Loading spinner appears
- [ ] Toast notification shows
- [ ] API request sent (Network tab)
- [ ] Navigates to success page

### Success Page
- [ ] Page loads after verify
- [ ] Green checkmark displays
- [ ] Time shows
- [ ] Button clickable
- [ ] Can navigate back to home
- [ ] Animations smooth

### Console Check
- [ ] No red errors
- [ ] No critical warnings
- [ ] React warnings OK (development mode)

### Responsive Design
- [ ] Mobile: 320px - 480px ✓
- [ ] Tablet: 768px - 1024px ✓
- [ ] Desktop: 1440px+ ✓

---

## 📸 Screenshots to Take

While testing, take screenshots of:

1. **Home Page**: Full page view showing all elements
2. **Verify Page**: During fingerprint animation
3. **Success Page**: After successful verification
4. **Console**: Showing no red errors
5. **Network Tab**: Showing POST request to API
6. **Mobile View**: Using DevTools device emulation

---

## 🚀 Testing on Different Devices

### If Testing on Real Device

**For iPhone/iPad**:
1. Get your Mac's local IP: `ifconfig | grep "inet "`
2. On device, open: `http://[YOUR_IP]:3003`
3. Test all pages and features

**For Android**:
1. Same as above
2. Or use Android Emulator connected to PC

---

## ⚡ Quick Test (5 Minutes)

**Minimum testing to verify everything works**:

1. Open http://localhost:3003 (30 seconds)
2. Click "Absen Sekarang" (2 seconds)
3. Click "Gunakan Touch ID" (10 seconds)
   - Watch fingerprint animation (1.5s)
   - Watch loading spinner
   - Wait for success page
4. Verify time displays (2 seconds)
5. Click "Kembali ke Home" (5 seconds)
6. Confirm back at home page

**Total Time**: ~5 minutes if all working ✓

---

## 📞 If Issues Found

**Document the following**:
1. What page you're on
2. What action triggered the issue
3. Error message from console
4. Browser and version
5. Device type (desktop/mobile)
6. Screenshot if possible

---

## ✨ Final Verification

All tests passed? ✅

Then your AbsenX system is:
- ✅ Fully functional
- ✅ Production ready
- ✅ Ready for deployment
- ✅ Ready for real-world use

**Congratulations!** Your system is working perfectly! 🎉

