# ⚡ Quick Deploy Guide - 5 Phút Lên Vercel

## 🎯 Cách Nhanh Nhất (Recommended)

### Bước 1: Build Test (30 giây)
```bash
npm run build
```

Nếu thành công → Tiếp tục!

---

### Bước 2: Push Lên GitHub (2 phút)

#### Nếu chưa có GitHub repo:
```bash
# 1. Tạo repo tại: https://github.com/new
# Tên: shopee-affiliate-minh-chau
# Chọn Private

# 2. Chạy commands:
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/shopee-affiliate-minh-chau.git
git push -u origin main
```

#### Nếu đã có repo:
```bash
git add .
git commit -m "Ready for deploy"
git push
```

---

### Bước 3: Deploy Vercel (3 phút)

#### 3.1. Vào Vercel
1. Mở https://vercel.com
2. Login với GitHub
3. Click **Add New** → **Project**

#### 3.2. Import Project
1. Chọn repo: `shopee-affiliate-minh-chau`
2. Click **Import**

#### 3.3. Configure (QUAN TRỌNG!)
```
Framework Preset: Vite ✅
Root Directory: ./ ✅
Build Command: npm run build ✅
Output Directory: dist ✅
```

#### 3.4. Environment Variables
Click **Environment Variables** và copy-paste từ file `.env`:

```env
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=
VITE_FIREBASE_MEASUREMENT_ID=
VITE_CLOUDINARY_CLOUD_NAME=
VITE_CLOUDINARY_UPLOAD_PRESET=
```

**⚠️ Copy chính xác từ file `.env` của bạn!**

#### 3.5. Deploy!
1. Click **Deploy**
2. Đợi 2-3 phút ☕
3. Done! 🎉

---

### Bước 4: Update Firebase (1 phút)

#### 4.1. Copy URL Vercel
```
https://shopee-affiliate-minh-chau.vercel.app
```

#### 4.2. Thêm Vào Firebase
1. Vào https://console.firebase.google.com
2. Chọn project: `shopee-affiliate-e8c1d`
3. **Authentication** → **Settings** → **Authorized domains**
4. Click **Add domain**
5. Paste: `shopee-affiliate-minh-chau.vercel.app`
6. Click **Add**

**Bây giờ login sẽ hoạt động! ✅**

---

## ✅ Checklist

- [ ] `npm run build` thành công
- [ ] Code đã push lên GitHub
- [ ] Vercel project đã import
- [ ] Environment variables đã thêm
- [ ] Deploy thành công
- [ ] Firebase domain đã thêm
- [ ] Test login
- [ ] Test upload ảnh
- [ ] Share link! 🎉

---

## 🎉 Done!

Website live tại:
```
🌐 https://shopee-affiliate-minh-chau.vercel.app
```

### Update Sau Này:
```bash
# Sửa code
git add .
git commit -m "Update"
git push

# Vercel tự động deploy! ✨
```

---

## 🐛 Nếu Có Lỗi

### Build Failed
```bash
# Test local
npm run build

# Fix lỗi rồi push lại
```

### Login Không Hoạt Động
```
➡️ Check Firebase Authorized domains
➡️ Phải có domain Vercel trong list
```

### Ảnh Không Upload
```
➡️ Check Environment Variables trong Vercel
➡️ Phải có VITE_CLOUDINARY_*
```

---

**Time**: 5-10 phút  
**Difficulty**: Dễ  
**Cost**: FREE! 🎉
