# 🚀 DEPLOY NGAY BÂY GIỜ - 5 PHÚT

## ✅ Build đã thành công!

Website của bạn đã sẵn sàng để deploy lên Vercel.

---

## 📋 CÁC BƯỚC THỰC HIỆN

### BƯỚC 1: Push Code Lên GitHub (2 phút)

#### Nếu chưa có GitHub repo:
1. Vào https://github.com/new
2. Tạo repo mới:
   - Tên: `shopee-affiliate-minh-chau` (hoặc tên bạn thích)
   - Chọn **Private** (để bảo mật)
   - Không tick gì cả
   - Click **Create repository**

3. Copy commands và chạy trong terminal:
```bash
git init
git add .
git commit -m "Ready to deploy"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/shopee-affiliate-minh-chau.git
git push -u origin main
```

**⚠️ Thay YOUR_USERNAME bằng username GitHub của bạn!**

#### Nếu đã có repo:
```bash
git add .
git commit -m "Ready to deploy"
git push
```

---

### BƯỚC 2: Deploy Lên Vercel (3 phút)

#### 2.1. Vào Vercel
1. Mở https://vercel.com
2. Click **Sign Up** hoặc **Login**
3. Chọn **Continue with GitHub**

#### 2.2. Import Project
1. Click **Add New...** → **Project**
2. Tìm repo: `shopee-affiliate-minh-chau`
3. Click **Import**

#### 2.3. Configure Project
Vercel sẽ tự động detect Vite. Kiểm tra:
- **Framework Preset**: Vite ✅
- **Root Directory**: `./` ✅
- **Build Command**: `npm run build` ✅
- **Output Directory**: `dist` ✅

#### 2.4. Thêm Environment Variables (QUAN TRỌNG!)
1. Click **Environment Variables**
2. Copy từng dòng từ file `.env` và paste vào:

```
VITE_FIREBASE_API_KEY = AIzaSyDvPYa9oBhh-xnGQESBAx_U_F9CO4SjqXY
VITE_FIREBASE_AUTH_DOMAIN = shopee-affiliate-e8c1d.firebaseapp.com
VITE_FIREBASE_PROJECT_ID = shopee-affiliate-e8c1d
VITE_FIREBASE_STORAGE_BUCKET = shopee-affiliate-e8c1d.firebasestorage.app
VITE_FIREBASE_MESSAGING_SENDER_ID = 1009928810390
VITE_FIREBASE_APP_ID = 1:1009928810390:web:36ef3196d26b9f952eb7b7
VITE_FIREBASE_MEASUREMENT_ID = G-41VGVXE3KK
VITE_CLOUDINARY_CLOUD_NAME = dwea5dmgy
VITE_CLOUDINARY_UPLOAD_PRESET = affiliate
```

**⚠️ Phải thêm đủ 9 biến này!**

#### 2.5. Deploy!
1. Click **Deploy**
2. Đợi 2-3 phút ☕
3. Vercel sẽ build và deploy
4. Khi xong, bạn sẽ thấy 🎉 Congratulations!

---

### BƯỚC 3: Update Firebase (1 phút)

#### 3.1. Copy URL từ Vercel
Sau khi deploy xong, Vercel sẽ cho bạn URL, ví dụ:
```
https://shopee-affiliate-minh-chau.vercel.app
```

#### 3.2. Thêm Domain Vào Firebase
1. Vào https://console.firebase.google.com
2. Chọn project: **shopee-affiliate-e8c1d**
3. Sidebar: **Authentication** → **Settings** → Tab **Authorized domains**
4. Click **Add domain**
5. Paste domain Vercel (không có https://):
   ```
   shopee-affiliate-minh-chau.vercel.app
   ```
6. Click **Add**

**Bây giờ login sẽ hoạt động! ✅**

---

### BƯỚC 4: Deploy Firestore Rules (30 giây)

1. Vào https://console.firebase.google.com
2. Chọn project: **shopee-affiliate-e8c1d**
3. Sidebar: **Firestore Database** → **Rules**
4. Copy nội dung từ file `firestore.rules` và paste vào
5. Click **Publish**

**Hoặc chạy command:**
```bash
firebase deploy --only firestore:rules
```

---

## 🎉 XONG RỒI!

### Test Website:
1. Mở URL Vercel của bạn
2. Test các trang: Home, Products, Blog, TikTok
3. Vào `/admin` để login
4. Test upload ảnh, tạo product, blog

### Update Sau Này:
```bash
# Sửa code
git add .
git commit -m "Update feature"
git push

# Vercel tự động deploy trong 2 phút! ✨
```

---

## 🐛 Troubleshooting

### Build Failed
```bash
npm run build
# Fix lỗi hiện ra, rồi push lại
```

### Login Không Hoạt Động
- Check Firebase Authorized domains
- Phải có domain Vercel trong list

### Ảnh Không Upload
- Check Environment Variables trong Vercel
- Phải có đủ 9 biến VITE_*

### Trang Trắng
- Check Console trong browser (F12)
- Thường là thiếu Environment Variables

---

## 📞 Support

Nếu gặp lỗi, check:
1. Vercel deployment logs
2. Browser console (F12)
3. Firebase console

---

**Thời gian**: 5-10 phút  
**Chi phí**: MIỄN PHÍ! 🎉  
**Khó**: Dễ ⭐

**LET'S GO! 🚀**
