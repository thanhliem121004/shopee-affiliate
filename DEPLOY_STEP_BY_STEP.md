# 🚀 HƯỚNG DẪN DEPLOY CHI TIẾT

## ✅ Chuẩn Bị
- Build đã thành công ✅
- Firebase đã setup ✅
- Cloudinary đã setup ✅

---

## BƯỚC 1: Tạo GitHub Repository (3 phút)

### 1.1. Tạo Repo Trên GitHub
1. Mở https://github.com/new
2. Điền thông tin:
   - **Repository name**: `shopee-affiliate` (hoặc tên bạn thích)
   - **Description**: "Website affiliate marketing Shopee - Minh Châu Collection"
   - **Visibility**: Chọn **Private** (để bảo mật)
   - **KHÔNG** tick "Add a README file"
   - **KHÔNG** tick "Add .gitignore"
   - **KHÔNG** tick "Choose a license"
3. Click **Create repository**

### 1.2. Copy URL Repo
Sau khi tạo xong, GitHub sẽ hiện URL, ví dụ:
```
https://github.com/YOUR_USERNAME/shopee-affiliate.git
```
**Lưu URL này lại!**

---

## BƯỚC 2: Push Code Lên GitHub (2 phút)

### 2.1. Mở Terminal/PowerShell
Trong VS Code:
- Nhấn `Ctrl + ~` để mở terminal
- Hoặc: Menu → Terminal → New Terminal

### 2.2. Chạy Các Lệnh Sau (Copy từng dòng)

```bash
# Khởi tạo Git
git init

# Thêm tất cả files
git add .

# Commit
git commit -m "Initial commit - Shopee Affiliate Website"

# Đổi branch thành main
git branch -M main

# Thêm remote (THAY YOUR_USERNAME bằng username GitHub của bạn!)
git remote add origin https://github.com/YOUR_USERNAME/shopee-affiliate.git

# Push lên GitHub
git push -u origin main
```

**⚠️ LƯU Ý**: Thay `YOUR_USERNAME` bằng username GitHub thật của bạn!

### 2.3. Nhập Thông Tin GitHub
Nếu lần đầu push, Git sẽ hỏi:
- **Username**: Nhập username GitHub
- **Password**: Nhập Personal Access Token (không phải password!)

**Cách tạo Personal Access Token:**
1. Vào https://github.com/settings/tokens
2. Click **Generate new token** → **Generate new token (classic)**
3. Đặt tên: "Vercel Deploy"
4. Chọn scope: **repo** (tick vào)
5. Click **Generate token**
6. Copy token và paste vào terminal

---

## BƯỚC 3: Deploy Lên Vercel (3 phút)

### 3.1. Đăng Nhập Vercel
1. Mở https://vercel.com
2. Click **Sign Up** (nếu chưa có tài khoản)
3. Chọn **Continue with GitHub**
4. Authorize Vercel

### 3.2. Import Project
1. Trong Vercel Dashboard, click **Add New...** → **Project**
2. Tìm repo: `shopee-affiliate`
3. Click **Import**

### 3.3. Configure Project
Vercel sẽ tự động detect Vite. Kiểm tra:
- **Framework Preset**: Vite ✅
- **Root Directory**: `./` ✅
- **Build Command**: `npm run build` ✅
- **Output Directory**: `dist` ✅

### 3.4. Thêm Environment Variables
1. Click **Environment Variables**
2. Thêm từng biến (copy từ file `.env`):

| Name | Value |
|------|-------|
| `VITE_FIREBASE_API_KEY` | `AIzaSyDvPYa9oBhh-xnGQESBAx_U_F9CO4SjqXY` |
| `VITE_FIREBASE_AUTH_DOMAIN` | `shopee-affiliate-e8c1d.firebaseapp.com` |
| `VITE_FIREBASE_PROJECT_ID` | `shopee-affiliate-e8c1d` |
| `VITE_FIREBASE_STORAGE_BUCKET` | `shopee-affiliate-e8c1d.firebasestorage.app` |
| `VITE_FIREBASE_MESSAGING_SENDER_ID` | `1009928810390` |
| `VITE_FIREBASE_APP_ID` | `1:1009928810390:web:36ef3196d26b9f952eb7b7` |
| `VITE_FIREBASE_MEASUREMENT_ID` | `G-41VGVXE3KK` |
| `VITE_CLOUDINARY_CLOUD_NAME` | `dwea5dmgy` |
| `VITE_CLOUDINARY_UPLOAD_PRESET` | `affiliate` |

**⚠️ Phải thêm đủ 9 biến!**

### 3.5. Deploy!
1. Click **Deploy**
2. Đợi 2-3 phút ☕
3. Vercel sẽ build và deploy
4. Khi xong, bạn sẽ thấy 🎉

---

## BƯỚC 4: Update Firebase (2 phút)

### 4.1. Copy URL Vercel
Sau khi deploy xong, Vercel sẽ cho URL, ví dụ:
```
https://shopee-affiliate-abc123.vercel.app
```

### 4.2. Thêm Domain Vào Firebase
1. Vào https://console.firebase.google.com
2. Chọn project: **shopee-affiliate-e8c1d**
3. Sidebar: **Authentication** → **Settings** → Tab **Authorized domains**
4. Click **Add domain**
5. Paste domain (không có https://):
   ```
   shopee-affiliate-abc123.vercel.app
   ```
6. Click **Add**

---

## BƯỚC 5: Deploy Firestore Rules (1 phút)

### Option 1: Qua Firebase Console (Dễ)
1. Vào https://console.firebase.google.com
2. Chọn project: **shopee-affiliate-e8c1d**
3. Sidebar: **Firestore Database** → **Rules**
4. Copy nội dung từ file `firestore.rules`:
```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /products/{productId} {
      allow read: if true;
      allow create, update, delete: if request.auth != null;
    }
    match /blogs/{blogId} {
      allow read: if true;
      allow create, update, delete: if request.auth != null;
    }
    match /tiktok/{videoId} {
      allow read: if true;
      allow create, update, delete: if request.auth != null;
    }
    match /settings/{document} {
      allow read: if true;
      allow write: if request.auth != null;
    }
  }
}
```
5. Click **Publish**

### Option 2: Qua Firebase CLI (Nếu đã cài)
```bash
firebase deploy --only firestore:rules
```

---

## 🎉 XONG RỒI!

### Test Website:
1. Mở URL Vercel của bạn
2. Test các trang:
   - ✅ Home: `/`
   - ✅ Products: `/products`
   - ✅ Blog: `/blog`
   - ✅ TikTok: `/tiktok`
   - ✅ About: `/about`
3. Test Admin:
   - ✅ Login: `/admin`
   - ✅ Dashboard: `/admin/dashboard`
   - ✅ Upload ảnh
   - ✅ Tạo product, blog, tiktok

---

## 📱 Test Trên Mobile
1. Mở URL Vercel trên điện thoại
2. Kiểm tra responsive
3. Test admin panel trên mobile

---

## 🔄 Update Sau Này

Khi bạn sửa code:
```bash
# 1. Lưu file (Ctrl + S)

# 2. Commit và push
git add .
git commit -m "Update feature"
git push

# 3. Vercel tự động deploy trong 2 phút! ✨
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

### Git Push Bị Lỗi
```bash
# Nếu bị lỗi authentication
git config --global credential.helper store
git push
# Nhập username và Personal Access Token
```

---

## 📞 Cần Giúp?

Nếu gặp lỗi:
1. Check Vercel deployment logs
2. Check browser console (F12)
3. Check Firebase console

---

**Thời gian tổng**: 10-15 phút  
**Chi phí**: MIỄN PHÍ! 🎉  
**Khó**: Dễ ⭐⭐

**CHÚC BẠN THÀNH CÔNG! 🚀**
