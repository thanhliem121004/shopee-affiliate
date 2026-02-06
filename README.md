# 🌸 Minh Châu Collection - Shopee Affiliate Website

Ứng dụng web affiliate marketing hoàn chỉnh với React.js, Firebase và Cloudinary. Thiết kế hiện đại với màu hồng/tím gradient, animations mượt mà và quản lý nội dung toàn diện.

## ⚡ Quick Start

```bash
# 1. Cài đặt
npm install

# 2. Chạy dev server
npm run dev

# 3. Đăng nhập admin tại http://localhost:5173/admin
# 4. Click nút "Dữ Liệu Mẫu" để thêm sample data
```

**📖 Xem [QUICK_START.md](QUICK_START.md) để bắt đầu ngay!**

## 🌟 Tính Năng Nổi Bật

### 🎨 Modern UI/UX
- ✨ Thiết kế hiện đại với pink/purple gradient theme
- 🌓 Dark mode với smooth transitions
- 💫 Advanced animations & hover effects
- 📱 Fully responsive (mobile-first)
- ⚡ Smooth scrolling & loading states

### 🛍️ Frontend Công Khai
- 🏠 Hero section với parallax effects
- 🎯 Featured products showcase
- 📹 Video review section
- 📝 Blog với markdown support
- 🔍 Search & filter products
- 🎨 Category-based navigation

### 👨‍💼 Admin Dashboard
- 🔐 Secure Firebase Authentication
- 📊 Real-time statistics dashboard
- ➕ Full CRUD for products & blogs
- 📸 Cloudinary image upload (25GB free)
- ⚙️ Complete website settings control
- 🎯 1-click sample data population
- 💾 Export data to CSV
- 🔄 Real-time updates with Firestore

### ⚙️ Settings Management
Admin có thể chỉnh sửa TẤT CẢ nội dung website:
- Site name, tagline, description
- Hero section (title, subtitle, image, buttons)
- Contact info (email, phone, address)
- Social media links (Facebook, Instagram, Zalo, TikTok)
- About page content
- Footer text & disclaimer

## 🚀 Tech Stack

- **Frontend**: React 18 + Vite
- **Styling**: Tailwind CSS + Custom animations
- **Animations**: Framer Motion
- **Backend**: Firebase (Auth, Firestore, Analytics)
- **Image Hosting**: Cloudinary (Free 25GB)
- **Icons**: Lucide React
- **SEO**: React Helmet Async
- **Routing**: React Router v6

## 📦 Cài Đặt Chi Tiết

### 1. Clone & Install
```bash
git clone <your-repo-url>
cd shopee-affiliate-app
npm install
```

### 2. Firebase Setup
File `.env` đã được cấu hình với project: **shopee-affiliate-e8c1d**

Nếu muốn dùng Firebase project riêng:
1. Tạo project tại [Firebase Console](https://console.firebase.google.com/)
2. Enable: Authentication, Firestore, Analytics
3. Copy config vào `.env`

### 3. Cloudinary Setup
Đã cấu hình với:
- Cloud Name: `dwea5dmgy`
- Upload Preset: `aff`

Nếu muốn dùng account riêng, xem [CLOUDINARY_SETUP.md](CLOUDINARY_SETUP.md)

#### Firestore Rules
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /products/{document=**} {
      allow read: if true;
      allow write: if request.auth != null;
    }
    match /blogs/{document=**} {
      allow read: if true;
      allow write: if request.auth != null;
    }
  }
}
```

#### Storage Rules
```javascript
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /{allPaths=**} {
      allow read: if true;
      allow write: if request.auth != null;
    }
  }
}
```

### 4. Cấu Hình Environment Variables
Tạo file `.env` từ `.env.example`:
```bash
cp .env.example .env
```

Điền thông tin Firebase vào `.env`:
```env
VITE_FIREBASE_API_KEY=your_api_key_here
VITE_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project_id.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
VITE_FIREBASE_MEASUREMENT_ID=your_measurement_id
```

### 5. Tạo Admin User
Sử dụng Firebase Console để tạo user admin:
1. Vào Authentication > Users
2. Add User với email và password
3. Sử dụng thông tin này để đăng nhập admin

### 6. Chạy Development Server
```bash
npm run dev
```

Ứng dụng sẽ chạy tại `http://localhost:5173`

## 📦 Build Production

```bash
npm run build
```

File build sẽ được tạo trong thư mục `dist/`

## 🌐 Deploy lên Vercel

### Cách 1: Deploy qua Vercel CLI
```bash
npm install -g vercel
vercel login
vercel
```

### Cách 2: Deploy qua GitHub
1. Push code lên GitHub repository
2. Truy cập [Vercel](https://vercel.com)
3. Import GitHub repository
4. Thêm Environment Variables trong Vercel Settings
5. Deploy

### Environment Variables trên Vercel
Thêm tất cả biến trong file `.env` vào Vercel:
- Settings > Environment Variables
- Thêm từng biến `VITE_FIREBASE_*`

## 📊 Dữ Liệu Mẫu

### Thêm Sản Phẩm Mẫu
Sau khi đăng nhập admin, thêm sản phẩm với:
- **Tiêu đề**: "iPhone 15 Pro Max"
- **Mô tả**: "Điện thoại cao cấp với chip A17 Pro"
- **Giá**: 29990000
- **Danh mục**: "Điện tử"
- **Link Affiliate**: `https://shopee.vn/product-url?aff_sid=your_affiliate_id`
- **Featured**: ✓ (để hiển thị trên trang chủ)

### Cấu Trúc Firestore
```
products/
  - id (auto)
  - title: string
  - description: string
  - price: number
  - category: string
  - affiliateUrl: string
  - imageUrl: string
  - featured: boolean
  - createdAt: timestamp

blogs/
  - id (auto)
  - title: string
  - excerpt: string
  - content: string (HTML)
  - imageUrl: string
  - createdAt: timestamp
```

## 🔗 Cách Lấy Link Affiliate Shopee

1. Đăng ký [Shopee Affiliate Program](https://affiliate.shopee.vn/)
2. Tạo link affiliate cho sản phẩm
3. Link có dạng: `https://shopee.vn/product?aff_sid=YOUR_ID`
4. Copy link này vào trường "Link Affiliate" khi thêm sản phẩm

## 🎨 Tùy Chỉnh

### Màu Sắc
Chỉnh sửa trong `tailwind.config.js`:
```javascript
colors: {
  gold: '#D4AF37',
  'gold-light': '#F4E4B0',
  'gold-dark': '#B8941F',
}
```

### Font Chữ
Thay đổi trong `tailwind.config.js` và `index.html`

## 💰 Chi Phí (Miễn Phí)

### Firebase Free Tier
- Firestore: 1GB storage, 50K reads/day
- Storage: 5GB storage, 1GB/day download
- Authentication: Unlimited users
- Hosting: 10GB storage, 360MB/day bandwidth

### Vercel Free Tier
- Unlimited deployments
- 100GB bandwidth/month
- Automatic HTTPS
- Custom domains

## 🛠️ Tech Stack

- **Frontend**: React 18, Vite
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Backend**: Firebase (Auth, Firestore, Storage, Analytics)
- **Routing**: React Router v6
- **SEO**: React Helmet Async
- **Deployment**: Vercel

## 📱 Routes

### Public Routes
- `/` - Trang chủ
- `/products` - Danh sách sản phẩm
- `/blog` - Danh sách blog
- `/blog/:id` - Chi tiết blog

### Admin Routes (Protected)
- `/admin/login` - Đăng nhập admin
- `/admin` - Dashboard
- `/admin/products` - Quản lý sản phẩm
- `/admin/blogs` - Quản lý blog
- `/admin/settings` - Cài đặt

## 🔒 Bảo Mật

- ✅ Protected admin routes
- ✅ Firebase Authentication
- ✅ Firestore Security Rules
- ✅ Storage Security Rules
- ✅ Environment variables
- ✅ XSS protection

## 📈 SEO Optimization

- ✅ React Helmet cho meta tags
- ✅ Semantic HTML
- ✅ Image lazy loading
- ✅ Code splitting
- ✅ Fast loading times

## 🐛 Troubleshooting

### Lỗi Firebase
- Kiểm tra `.env` có đúng thông tin
- Kiểm tra Firestore Rules
- Kiểm tra Storage Rules

### Lỗi Build
```bash
rm -rf node_modules
npm install
npm run build
```

### Lỗi Deploy Vercel
- Kiểm tra Environment Variables
- Kiểm tra build logs
- Đảm bảo `dist/` folder được tạo

## 📞 Support

Nếu gặp vấn đề, hãy kiểm tra:
1. Firebase Console logs
2. Browser console errors
3. Vercel deployment logs

## 📄 License

MIT License - Tự do sử dụng cho dự án cá nhân và thương mại.
