// Sample Data Population Script for Minh Châu Collection
// Run this with: node populate-sample-data.js

import { initializeApp } from 'firebase/app'
import { getFirestore, collection, doc, setDoc, serverTimestamp } from 'firebase/firestore'

const firebaseConfig = {
  apiKey: "AIzaSyDvPYa9oBhh-xnGQESBAx_U_F9CO4SjqXY",
  authDomain: "shopee-affiliate-e8c1d.firebaseapp.com",
  projectId: "shopee-affiliate-e8c1d",
  storageBucket: "shopee-affiliate-e8c1d.firebasestorage.app",
  messagingSenderId: "1009928810390",
  appId: "1:1009928810390:web:36ef3196d26b9f952eb7b7",
  measurementId: "G-41VGVXE3KK"
}

const app = initializeApp(firebaseConfig)
const db = getFirestore(app)

// Settings Data
const settingsData = {
  siteName: 'Minh Châu Collection',
  siteTagline: 'Bộ Sưu Tập Sang Trọng & Tinh Tế',
  siteDescription: 'Khám phá những sản phẩm cao cấp được tuyển chọn kỹ lưỡng',
  
  heroTitle: 'Minh Châu',
  heroSubtitle: 'Curated Fashion & Beauty',
  heroDescription: 'Khám phá những phong cách thời trang tinh tế và bí quyết làm đẹp được tuyển chọn kỹ lưỡng dành riêng cho bạn.',
  heroImage: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=800',
  heroButtonText: 'Khám phá ngay',
  heroButtonSecondary: 'Xem Review',
  
  contactEmail: 'phungchau07122004@gmail.com',
  contactPhone: '0123456789',
  contactAddress: 'Việt Nam',
  
  socialFacebook: 'https://facebook.com/minhchau',
  socialInstagram: 'https://instagram.com/minhchau',
  socialZalo: 'https://zalo.me/0123456789',
  socialTiktok: 'https://tiktok.com/@minhchau',
  
  aboutTitle: 'Về Minh Châu',
  aboutDescription: 'Trang chia sẻ phong cách sống, kinh nghiệm làm đẹp và những sản phẩm tâm đắc nhất của Minh Châu. Hy vọng bạn sẽ tìm được cảm hứng tại đây.',
  
  footerText: '© 2024 Minh Châu Collection. All rights reserved.',
  footerDisclaimer: 'Website này chứa các liên kết affiliate. Chúng tôi có thể nhận hoa hồng khi bạn mua hàng qua các liên kết này.',
}

// Sample Products
const products = [
  {
    title: 'Áo Sơ Mi Lụa Cao Cấp',
    description: 'Áo sơ mi lụa mềm mại, thiết kế thanh lịch phù hợp cho công sở và dạo phố. Chất liệu thoáng mát, form dáng chuẩn.',
    price: 299000,
    originalPrice: 499000,
    imageUrl: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=800',
    affiliateUrl: 'https://shopee.vn/product/123456',
    category: 'Thời Trang',
    featured: true,
    inStock: true,
    rating: 4.8,
    soldCount: 1250
  },
  {
    title: 'Túi Xách Da Thật Sang Trọng',
    description: 'Túi xách da bò thật 100%, thiết kế tinh tế với nhiều ngăn tiện dụng. Phù hợp đi làm và đi chơi.',
    price: 850000,
    originalPrice: 1200000,
    imageUrl: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=800',
    affiliateUrl: 'https://shopee.vn/product/123457',
    category: 'Phụ Kiện',
    featured: true,
    inStock: true,
    rating: 4.9,
    soldCount: 890
  },
  {
    title: 'Serum Vitamin C Dưỡng Sáng Da',
    description: 'Serum vitamin C 20% giúp làm sáng da, mờ thâm nám hiệu quả. Phù hợp mọi loại da, không gây kích ứng.',
    price: 189000,
    originalPrice: 350000,
    imageUrl: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=800',
    affiliateUrl: 'https://shopee.vn/product/123458',
    category: 'Làm Đẹp',
    featured: true,
    inStock: true,
    rating: 4.7,
    soldCount: 2100
  },
  {
    title: 'Váy Midi Hoa Nhí Vintage',
    description: 'Váy midi họa tiết hoa nhí vintage, chất vải lụa mềm mại. Thiết kế xòe nhẹ tôn dáng, phù hợp đi biển và dạo phố.',
    price: 320000,
    originalPrice: 550000,
    imageUrl: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800',
    affiliateUrl: 'https://shopee.vn/product/123459',
    category: 'Thời Trang',
    featured: true,
    inStock: true,
    rating: 4.6,
    soldCount: 780
  },
  {
    title: 'Kem Chống Nắng SPF50+ PA++++',
    description: 'Kem chống nắng dạng gel nhẹ tênh, không gây bết dính. Bảo vệ da tối ưu khỏi tia UV, phù hợp da dầu mụn.',
    price: 159000,
    originalPrice: 280000,
    imageUrl: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=800',
    affiliateUrl: 'https://shopee.vn/product/123460',
    category: 'Làm Đẹp',
    featured: true,
    inStock: true,
    rating: 4.9,
    soldCount: 3200
  },
  {
    title: 'Giày Sneaker Trắng Basic',
    description: 'Giày sneaker trắng basic phối đồ dễ dàng. Đế êm ái, thoáng khí, phù hợp đi cả ngày không mỏi chân.',
    price: 450000,
    originalPrice: 750000,
    imageUrl: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=800',
    affiliateUrl: 'https://shopee.vn/product/123461',
    category: 'Giày Dép',
    featured: false,
    inStock: true,
    rating: 4.5,
    soldCount: 1560
  },
  {
    title: 'Mặt Nạ Ngủ Dưỡng Ẩm Intensive',
    description: 'Mặt nạ ngủ cấp ẩm sâu cho da khô, thiếu nước. Kết cấu gel mát lạnh, thẩm thấu nhanh không gây nhờn.',
    price: 220000,
    originalPrice: 380000,
    imageUrl: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=800',
    affiliateUrl: 'https://shopee.vn/product/123462',
    category: 'Làm Đẹp',
    featured: false,
    inStock: true,
    rating: 4.8,
    soldCount: 950
  },
  {
    title: 'Áo Khoác Blazer Công Sở',
    description: 'Áo khoác blazer form chuẩn, chất vải cao cấp không nhăn. Thiết kế thanh lịch, tôn dáng cho nàng công sở.',
    price: 580000,
    originalPrice: 890000,
    imageUrl: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=800',
    affiliateUrl: 'https://shopee.vn/product/123463',
    category: 'Thời Trang',
    featured: false,
    inStock: true,
    rating: 4.7,
    soldCount: 620
  }
]

// Sample Blogs
const blogs = [
  {
    title: '5 Bước Dưỡng Da Căng Mọng Chuẩn Hàn Cho Mùa Hè',
    excerpt: 'Cùng Minh Châu tìm hiểu routine tối giản nhưng cực hiệu quả để giữ làn da luôn ẩm mượt và căng bóng trong mùa hè nóng bức này nhé!',
    content: `
# 5 Bước Dưỡng Da Căng Mọng Chuẩn Hàn Cho Mùa Hè

Xin chào các bạn! Hôm nay Minh Châu sẽ chia sẻ routine dưỡng da mùa hè siêu đơn giản nhưng hiệu quả mà mình đang áp dụng.

## 1. Làm Sạch Da Đúng Cách

Bước đầu tiên và quan trọng nhất là làm sạch da. Mình recommend dùng sữa rửa mặt dạng gel nhẹ nhàng, không làm khô da.

## 2. Toner Cấp Ẩm

Sau khi rửa mặt, dùng toner để cân bằng độ pH và chuẩn bị cho da hấp thụ dưỡng chất tốt hơn.

## 3. Serum Vitamin C

Serum vitamin C giúp làm sáng da và chống oxy hóa cực tốt. Nhớ dùng vào buổi sáng nhé!

## 4. Kem Dưỡng Ẩm Nhẹ

Chọn kem dưỡng dạng gel hoặc lotion nhẹ để không gây bết dính trong mùa hè.

## 5. Chống Nắng SPF50+

Bước quan trọng nhất! Không bao giờ bỏ qua chống nắng, dù ở trong nhà hay ra ngoài.

Chúc các bạn có làn da đẹp nhé! 💕
    `,
    imageUrl: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=800',
    category: 'Skincare Tips',
    tags: ['skincare', 'beauty', 'summer', 'routine'],
    published: true,
    views: 1250,
    likes: 89
  },
  {
    title: 'Review Chi Tiết Túi Xách Da Thật - Đáng Đồng Tiền Bát Gạo',
    excerpt: 'Sau 3 tháng sử dụng, Minh Châu xin chia sẻ review chi tiết về chiếc túi xách da thật này. Liệu có đáng để đầu tư?',
    content: `
# Review Chi Tiết Túi Xách Da Thật

Chào mọi người! Hôm nay mình sẽ review chiếc túi xách da thật mà mình đã dùng được 3 tháng rồi.

## Chất Lượng Da

Da bò thật 100%, mềm mại và có mùi da tự nhiên. Sau 3 tháng vẫn giữ form đẹp, không bị xệ hay nhăn.

## Thiết Kế

Thiết kế tối giản nhưng sang trọng. Có nhiều ngăn tiện dụng, vừa laptop 13 inch.

## Giá Cả

Giá 850k là khá hợp lý cho một chiếc túi da thật chất lượng tốt như vậy.

## Kết Luận

Mình rate 9/10 cho chiếc túi này. Rất đáng để đầu tư! 👜
    `,
    imageUrl: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=800',
    category: 'Product Review',
    tags: ['review', 'fashion', 'bag', 'leather'],
    published: true,
    views: 890,
    likes: 67
  },
  {
    title: 'Mix & Match Áo Sơ Mi - 10 Cách Phối Đồ Đa Phong Cách',
    excerpt: 'Một chiếc áo sơ mi có thể tạo ra vô vàn outfit khác nhau. Cùng Minh Châu khám phá 10 cách phối đồ với áo sơ mi nhé!',
    content: `
# Mix & Match Áo Sơ Mi - 10 Cách Phối Đồ

Áo sơ mi là item must-have trong tủ đồ của mọi cô gái. Hôm nay mình sẽ chia sẻ 10 cách phối đồ với áo sơ mi.

## 1. Sơ Mi + Quần Jeans

Combo cơ bản nhất nhưng không bao giờ lỗi mốt. Phù hợp đi học, đi làm.

## 2. Sơ Mi + Chân Váy

Tạo vẻ nữ tính và thanh lịch. Phù hợp đi làm hoặc đi chơi.

## 3. Sơ Mi Oversized + Quần Short

Style năng động, trẻ trung cho mùa hè.

Và còn 7 cách nữa mình sẽ chia sẻ trong video nhé! 👗
    `,
    imageUrl: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=800',
    category: 'Fashion Tips',
    tags: ['fashion', 'styling', 'outfit', 'tips'],
    published: true,
    views: 1560,
    likes: 112
  },
  {
    title: 'Top 5 Serum Vitamin C Giá Rẻ Mà Chất Lượng',
    excerpt: 'Serum vitamin C không nhất thiết phải đắt mới tốt. Cùng Minh Châu điểm qua 5 sản phẩm giá rẻ nhưng hiệu quả bất ngờ!',
    content: `
# Top 5 Serum Vitamin C Giá Rẻ Mà Chất Lượng

Nhiều bạn hỏi mình về serum vitamin C giá rẻ mà tốt. Hôm nay mình sẽ review 5 sản phẩm dưới 200k nhé!

## 1. Serum A - 189k

Nồng độ vitamin C 20%, kết cấu nhẹ, thẩm thấu nhanh. Hiệu quả làm sáng da sau 2 tuần.

## 2. Serum B - 159k

Giá rẻ nhất trong list nhưng chất lượng không hề thua kém. Phù hợp da nhạy cảm.

## 3. Serum C - 195k

Có thêm vitamin E và ferulic acid, chống oxy hóa cực tốt.

Các bạn có thể tham khảo link mua hàng ở cuối bài nhé! ✨
    `,
    imageUrl: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=800',
    category: 'Product Review',
    tags: ['skincare', 'review', 'vitamin-c', 'budget'],
    published: true,
    views: 2100,
    likes: 156
  }
]

async function populateData() {
  try {
    console.log('🚀 Bắt đầu populate dữ liệu mẫu...\n')

    // 1. Populate Settings
    console.log('📝 Đang thêm Settings...')
    await setDoc(doc(db, 'settings', 'site'), settingsData)
    console.log('✅ Settings đã được thêm thành công!\n')

    // 2. Populate Products
    console.log('🛍️  Đang thêm Products...')
    for (let i = 0; i < products.length; i++) {
      const product = products[i]
      const productData = {
        ...product,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      }
      await setDoc(doc(db, 'products', `product-${i + 1}`), productData)
      console.log(`   ✓ Đã thêm: ${product.title}`)
    }
    console.log(`✅ Đã thêm ${products.length} sản phẩm thành công!\n`)

    // 3. Populate Blogs
    console.log('📰 Đang thêm Blogs...')
    for (let i = 0; i < blogs.length; i++) {
      const blog = blogs[i]
      const blogData = {
        ...blog,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      }
      await setDoc(doc(db, 'blogs', `blog-${i + 1}`), blogData)
      console.log(`   ✓ Đã thêm: ${blog.title}`)
    }
    console.log(`✅ Đã thêm ${blogs.length} bài blog thành công!\n`)

    console.log('🎉 HOÀN THÀNH! Tất cả dữ liệu mẫu đã được thêm vào Firestore.')
    console.log('\n📊 Tổng kết:')
    console.log(`   - Settings: 1 document`)
    console.log(`   - Products: ${products.length} documents`)
    console.log(`   - Blogs: ${blogs.length} documents`)
    console.log('\n💡 Bây giờ bạn có thể mở website và xem dữ liệu mẫu!')
    
    process.exit(0)
  } catch (error) {
    console.error('❌ Lỗi khi populate dữ liệu:', error)
    process.exit(1)
  }
}

populateData()
