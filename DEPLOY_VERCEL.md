# 🚀 Deploy Lên Vercel - Hướng Dẫn Chi Tiết

## 📋 Chuẩn Bị Trước Khi Deploy

### 1. Check File vercel.json
File này đã có sẵn trong project! ✅

### 2. Build Test Local
```bash
npm run build
```

Nếu build thành công → Sẵn sàng deploy!

---

## 🎯 CÁCH 1: Deploy Qua Vercel CLI (Nhanh Nhất)

### Bước 1: Cài Vercel CLI
```bash
npm install -g vercel
```

### Bước 2: Login Vercel
```bash
vercel login
```
- Chọn email để login
- Xác nhận trong email

### Bước 3: Deploy
```bash
# Deploy lần đầu
vercel

# Hoặc deploy production
vercel --prod
```

### Bước 4: Trả Lời Câu Hỏi
```
? Set up and deploy "~/shopee-affiliate"? [Y/n] Y
? Which scope? Your Account
? Link to existing project? [y/N] N
? What's your project's name? shopee-affiliate-minh-chau
? In which directory is your code located? ./
? Want to override the settings? [y/N] N
```

### Bước 5: Đợi Deploy
```
🔗 Preview: https://shopee-affiliate-xxx.vercel.app
✅ Production: https://shopee-affiliate-minh-chau.vercel.app
```

**Done! Website đã live! 🎉**

---

## 🎯 CÁCH 2: Deploy Qua Vercel Dashboard (Dễ Nhất)

### Bước 1: Push Code Lên GitHub

#### 1.1. Tạo Repository GitHub
1. Vào https://github.com/new
2. Tên repo: `shopee-affiliate-minh-chau`
3. Chọn **Private** (để bảo mật)
4. Click **Create repository**

#### 1.2. Push Code
```bash
# Init git (nếu chưa có)
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit - Shopee Affiliate Website"

# Add remote
git remote add origin https://github.com/YOUR_USERNAME/shopee-affiliate-minh-chau.git

# Push
git branch -M main
git push -u origin main
```

### Bước 2: Import Vào Vercel

#### 2.1. Vào Vercel
1. Truy cập https://vercel.com
2. Click **Sign Up** hoặc **Login**
3. Chọn **Continue with GitHub**

#### 2.2. Import Project
1. Click **Add New** → **Project**
2. Chọn repository: `shopee-affiliate-minh-chau`
3. Click **Import**

#### 2.3. Configure Project
```
Framework Preset: Vite
Root Directory: ./
Build Command: npm run build
Output Directory: dist
Install Command: npm install
```

#### 2.4. Environment Variables
Click **Environment Variables** và thêm:

```env
VITE_FIREBASE_API_KEY=AIzaSyBxxx...
VITE_FIREBASE_AUTH_DOMAIN=shopee-affiliate-e8c1d.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=shopee-affiliate-e8c1d
VITE_FIREBASE_STORAGE_BUCKET=shopee-affiliate-e8c1d.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=xxx
VITE_FIREBASE_APP_ID=1:xxx:web:xxx
VITE_FIREBASE_MEASUREMENT_ID=G-xxx
VITE_CLOUDINARY_CLOUD_NAME=dwea5dmgy
VITE_CLOUDINARY_UPLOAD_PRESET=ml_default
```

**⚠️ QUAN TRỌNG**: Copy từ file `.env` của bạn!

#### 2.5. Deploy
1. Click **Deploy**
2. Đợi 2-3 phút
3. Done! 🎉

---

## 🔧 Sau Khi Deploy

### 1. Check Website
```
✅ URL: https://shopee-affiliate-minh-chau.vercel.app
```

### 2. Test Các Chức Năng
- [ ] Trang chủ load được
- [ ] Products hiển thị
- [ ] Blog hiển thị
- [ ] Login admin hoạt động
- [ ] Upload ảnh hoạt động
- [ ] Dark mode hoạt động

### 3. Update Firebase Authorized Domains

#### 3.1. Vào Firebase Console
1. https://console.firebase.google.com
2. Chọn project: `shopee-affiliate-e8c1d`
3. **Authentication** → **Settings** → **Authorized domains**

#### 3.2. Thêm Domain Vercel
```
shopee-affiliate-minh-chau.vercel.app
```

Click **Add domain**

**Bây giờ login sẽ hoạt động! ✅**

---

## 🌐 Custom Domain (Optional)

### Nếu Có Domain Riêng:

#### Bước 1: Vào Vercel Dashboard
1. Chọn project
2. **Settings** → **Domains**
3. Click **Add**

#### Bước 2: Nhập Domain
```
minhchau.shop
```

#### Bước 3: Configure DNS
Vercel sẽ cho bạn DNS records:
```
Type: A
Name: @
Value: 76.76.21.21

Type: CNAME
Name: www
Value: cname.vercel-dns.com
```

#### Bước 4: Update DNS Provider
1. Vào nhà cung cấp domain (GoDaddy, Namecheap, etc.)
2. Thêm DNS records trên
3. Đợi 24-48h để DNS propagate

#### Bước 5: Update Firebase
Thêm domain mới vào Firebase Authorized domains:
```
minhchau.shop
www.minhchau.shop
```

---

## 🔄 Update Website Sau Này

### Cách 1: Git Push (Tự Động)
```bash
# Sửa code
git add .
git commit -m "Update products"
git push

# Vercel tự động deploy! ✨
```

### Cách 2: Vercel CLI
```bash
vercel --prod
```

### Cách 3: Vercel Dashboard
1. Vào project
2. **Deployments** → **Redeploy**

---

## 🐛 Troubleshooting

### Lỗi: Build Failed
```bash
# Check build local trước
npm run build

# Nếu lỗi, fix rồi push lại
```

### Lỗi: Environment Variables
```
❌ Firebase not initialized
```
**Fix**: Check lại Environment Variables trong Vercel

### Lỗi: Login Không Hoạt Động
```
❌ auth/unauthorized-domain
```
**Fix**: Thêm domain Vercel vào Firebase Authorized domains

### Lỗi: Images Không Load
```
❌ Cloudinary error
```
**Fix**: Check VITE_CLOUDINARY_* variables

### Lỗi: 404 on Refresh
```
❌ Page not found when refresh
```
**Fix**: File `vercel.json` đã có sẵn, nên không lỗi này!

---

## 📊 Vercel Features

### ✅ Free Plan Includes:
- Unlimited deployments
- Automatic HTTPS
- Global CDN
- 100GB bandwidth/month
- Custom domains
- Preview deployments
- Analytics

### 🚀 Performance:
- Edge Network (global)
- Automatic caching
- Image optimization
- Fast builds (2-3 phút)

---

## 🎯 Checklist Deploy

- [ ] Code đã push lên GitHub
- [ ] Vercel project đã tạo
- [ ] Environment variables đã thêm
- [ ] Deploy thành công
- [ ] Website load được
- [ ] Firebase domain đã thêm
- [ ] Login hoạt động
- [ ] Upload ảnh hoạt động
- [ ] Test trên mobile
- [ ] Share link với bạn bè! 🎉

---

## 💡 Tips

### 1. Preview Deployments
Mỗi branch/PR tự động tạo preview URL:
```
https://shopee-affiliate-xxx-git-feature.vercel.app
```

### 2. Rollback
Nếu deploy lỗi, rollback ngay:
1. Vào **Deployments**
2. Chọn deployment cũ
3. Click **Promote to Production**

### 3. Analytics
Xem traffic:
1. Vào project
2. Click **Analytics**
3. Xem visitors, page views, etc.

### 4. Logs
Debug lỗi:
1. Vào **Deployments**
2. Click deployment
3. Xem **Build Logs** và **Function Logs**

---

## 🎉 Hoàn Thành!

Website của bạn đã live tại:
```
🌐 https://shopee-affiliate-minh-chau.vercel.app
```

### Next Steps:
1. ✅ Share link với bạn bè
2. ✅ Post lên social media
3. ✅ Thêm vào bio Instagram/TikTok
4. ✅ Bắt đầu kiếm tiền! 💰

---

## 📞 Support

### Vercel Docs:
- https://vercel.com/docs

### Vercel Community:
- https://github.com/vercel/vercel/discussions

### Firebase + Vercel:
- https://vercel.com/guides/deploying-vite-with-vercel

---

**Created**: February 6, 2026  
**Status**: Ready to Deploy! 🚀  
**Estimated Time**: 10-15 minutes
