import { useEffect, useState } from 'react'
import { collection, query, where, limit, getDocs, orderBy } from 'firebase/firestore'
import { db } from '../firebase'
import { Helmet } from 'react-helmet-async'
import { ArrowRight, Play, Video } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useSettings } from '../hooks/useSettings'

const Home = () => {
  const { settings } = useSettings()
  const [featuredProducts, setFeaturedProducts] = useState([])
  const [recentProducts, setRecentProducts] = useState([])
  const [recentBlogs, setRecentBlogs] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      // Featured products
      const featuredQuery = query(
        collection(db, 'products'),
        where('featured', '==', true),
        limit(6)
      )
      const featuredSnap = await getDocs(featuredQuery)
      const featured = featuredSnap.docs.map(doc => ({ id: doc.id, ...doc.data() }))
      setFeaturedProducts(featured)

      // Recent products
      const recentQuery = query(
        collection(db, 'products'),
        limit(4)
      )
      const recentSnap = await getDocs(recentQuery)
      const recent = recentSnap.docs.map(doc => ({ id: doc.id, ...doc.data() }))
        .sort((a, b) => (b.createdAt?.toMillis() || 0) - (a.createdAt?.toMillis() || 0))
      setRecentProducts(recent)

      // Recent blogs - Remove orderBy to avoid index requirement
      const blogsQuery = query(
        collection(db, 'blogs'),
        where('published', '==', true),
        limit(10)
      )
      const blogsSnap = await getDocs(blogsQuery)
      const blogs = blogsSnap.docs
        .map(doc => ({ id: doc.id, ...doc.data() }))
        .sort((a, b) => (b.createdAt?.toMillis() || 0) - (a.createdAt?.toMillis() || 0))
        .slice(0, 3)
      setRecentBlogs(blogs)
    } catch (error) {
      console.error('Error fetching data:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <Helmet>
        <title>{settings.siteName} - {settings.siteTagline}</title>
        <meta name="description" content={settings.heroDescription} />
      </Helmet>

      <div className="min-h-screen bg-[#f8f6f7] dark:bg-[#221019]">
        {/* Hero Section */}
        <main className="max-w-[1200px] mx-auto">
          <section className="px-4 sm:px-6 lg:px-10 py-8 sm:py-12">
            <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 items-center">
              <div className="relative group order-2 lg:order-1">
                <div className="absolute -top-4 -left-4 w-full h-full border border-[#d4a3a3]/30 rounded-xl translate-x-2 translate-y-2 group-hover:translate-x-4 group-hover:translate-y-4 transition-transform duration-500 hidden sm:block"></div>
                <div
                  className="aspect-[4/5] bg-cover bg-center rounded-xl relative overflow-hidden shadow-2xl"
                  style={{
                    backgroundImage: `url(${settings.heroImage || 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=800'})`
                  }}
                ></div>
              </div>
              <div className="flex flex-col gap-6 sm:gap-8 lg:pl-10 order-1 lg:order-2">
                <div className="space-y-3 sm:space-y-4">
                  <span className="text-[#ee2b8c] font-bold tracking-[0.2em] sm:tracking-[0.3em] text-[10px] sm:text-xs uppercase">
                    {settings.heroSubtitle || 'Curated Fashion & Beauty'}
                  </span>
                  <h1 className="text-4xl sm:text-5xl lg:text-7xl font-black leading-tight tracking-tight dark:text-white">
                    Săn deal cùng{' '}
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ee2b8c] to-[#d4a3a3]">
                      {settings.heroTitle || 'Minh Châu'}
                    </span>
                  </h1>
                  <p className="text-base sm:text-lg text-[#d4a3a3] dark:text-[#d4a3a3]/80 font-light max-w-md leading-relaxed">
                    {settings.heroDescription || 'Khám phá những phong cách thời trang tinh tế và bí quyết làm đẹp được tuyển chọn kỹ lưỡng dành riêng cho bạn.'}
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                  <Link
                    to="/products"
                    className="bg-[#ee2b8c] text-white px-6 sm:px-8 py-3.5 sm:py-4 rounded-full font-bold text-xs sm:text-sm tracking-widest uppercase hover:bg-[#ee2b8c]/90 transition-all shadow-lg shadow-[#ee2b8c]/20 text-center"
                  >
                    {settings.heroButtonText || 'Khám phá ngay'}
                  </Link>
                  <Link
                    to="/blog"
                    className="border border-[#d4a3a3]/30 px-6 sm:px-8 py-3.5 sm:py-4 rounded-full font-bold text-xs sm:text-sm tracking-widest uppercase hover:bg-[#d4a3a3]/10 transition-all text-center"
                  >
                    {settings.heroButtonSecondary || 'Xem Review'}
                  </Link>
                </div>
              </div>
            </div>
          </section>

          {/* Hot Products Section */}
          <section className="py-12 sm:py-16">
            <div className="flex items-center justify-between px-4 sm:px-6 lg:px-10 mb-6 sm:mb-8">
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold dark:text-white">Sản phẩm đang hot</h2>
                <div className="h-1 w-16 sm:w-20 bg-[#ee2b8c] mt-2 rounded-full"></div>
              </div>
              <Link
                to="/products"
                className="text-[#ee2b8c] text-xs sm:text-sm font-bold flex items-center gap-1 hover:underline whitespace-nowrap"
              >
                <span className="hidden sm:inline">Xem tất cả</span>
                <span className="sm:hidden">Xem</span>
                <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4" />
              </Link>
            </div>
            <div className="flex overflow-x-auto gap-4 sm:gap-6 px-4 sm:px-6 lg:px-10 scrollbar-hide pb-6 sm:pb-8 snap-x snap-mandatory">
              {loading ? (
                <div className="text-center py-12 w-full">
                  <div className="inline-block w-10 h-10 sm:w-12 sm:h-12 border-4 border-[#ee2b8c] border-t-transparent rounded-full animate-spin" />
                </div>
              ) : featuredProducts.length > 0 ? (
                featuredProducts.map((product) => (
                  <div key={product.id} className="min-w-[240px] sm:min-w-[280px] group snap-start">
                    <div
                      className="aspect-[3/4] rounded-xl bg-cover bg-center mb-3 sm:mb-4 transition-transform group-hover:-translate-y-2 duration-300 relative"
                      style={{
                        backgroundImage: `url(${product.imageUrl || 'https://via.placeholder.com/300x400'})`
                      }}
                    >
                      {product.featured && (
                        <div className="absolute top-2 sm:top-3 right-2 sm:right-3 bg-white/90 dark:bg-[#221019]/90 px-2 py-1 rounded text-[9px] sm:text-[10px] font-bold text-[#ee2b8c]">
                          BEST SELLER
                        </div>
                      )}
                    </div>
                    <h3 className="font-bold text-base sm:text-lg dark:text-white line-clamp-2">{product.title}</h3>
                    <p className="text-[#ee2b8c] font-bold mb-3 sm:mb-4 text-sm sm:text-base">
                      {product.price?.toLocaleString('vi-VN')}đ
                    </p>
                    <a
                      href={product.affiliateUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block w-full bg-white dark:bg-white/5 border border-[#ee2b8c] text-[#ee2b8c] py-2.5 sm:py-3 rounded-lg font-bold text-[10px] sm:text-xs uppercase tracking-widest hover:bg-[#ee2b8c] hover:text-white transition-all text-center"
                    >
                      Sắm ngay trên Shopee
                    </a>
                  </div>
                ))
              ) : (
                <div className="text-center py-12 w-full text-gray-500 text-sm">
                  Chưa có sản phẩm nào
                </div>
              )}
            </div>
          </section>

          {/* Video Review Section */}
          <section className="py-12 sm:py-16 bg-[#d4a3a3]/5 dark:bg-white/5 rounded-2xl sm:rounded-[2rem] mx-4 lg:mx-0">
            <div className="px-4 sm:px-6 lg:px-12 mb-8 sm:mb-10 text-center">
              <h2 className="text-2xl sm:text-3xl font-bold dark:text-white mb-2">Video Review mới nhất</h2>
              <p className="text-sm sm:text-base text-[#d4a3a3]">Cùng {settings.heroTitle || 'Minh Châu'} unboxing và trải nghiệm thực tế nhé!</p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 px-4 sm:px-6 lg:px-12">
              {recentProducts.map((product) => (
                <div
                  key={product.id}
                  className="aspect-[9/16] rounded-lg sm:rounded-xl bg-black/20 overflow-hidden relative group cursor-pointer"
                >
                  <div
                    className="w-full h-full bg-cover bg-center"
                    style={{
                      backgroundImage: `url(${product.imageUrl || 'https://via.placeholder.com/300x500'})`
                    }}
                  ></div>
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <Play className="w-12 h-12 sm:w-16 sm:h-16 text-white" />
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-8 sm:mt-12 text-center px-4">
              <button className="bg-black text-white dark:bg-white dark:text-black px-8 sm:px-10 py-3 rounded-full font-bold text-sm flex items-center gap-2 mx-auto hover:scale-105 transition-transform">
                <Video className="w-4 h-4 sm:w-5 sm:h-5" /> Theo dõi trên TikTok
              </button>
            </div>
          </section>

          {/* Blog Preview Section */}
          <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-10">
            <div className="mb-8 sm:mb-12">
              <h2 className="text-2xl sm:text-3xl font-bold dark:text-white">Cẩm nang làm đẹp</h2>
              <div className="h-1 w-16 sm:w-20 bg-[#ee2b8c] mt-2 rounded-full"></div>
            </div>
            
            {loading ? (
              <div className="text-center py-12">
                <div className="inline-block w-10 h-10 sm:w-12 sm:h-12 border-4 border-[#ee2b8c] border-t-transparent rounded-full animate-spin" />
              </div>
            ) : recentBlogs.length > 0 ? (
              <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-10">
                {recentBlogs.map((blog) => (
                  <article key={blog.id} className="group">
                    <div
                      className="aspect-video rounded-xl bg-cover bg-center mb-4 sm:mb-6 overflow-hidden bg-gray-200 dark:bg-gray-800"
                      style={{
                        backgroundImage: `url(${blog.imageUrl || 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=800'})`
                      }}
                    ></div>
                    <div className="space-y-2 sm:space-y-3">
                      <span className="text-[#ee2b8c] font-bold text-[10px] sm:text-xs uppercase tracking-widest">
                        {blog.category || 'Beauty Tips'}
                      </span>
                      <h3 className="text-lg sm:text-xl font-bold dark:text-white group-hover:text-[#ee2b8c] transition-colors leading-snug line-clamp-2">
                        {blog.title}
                      </h3>
                      <p className="text-[#d4a3a3] dark:text-gray-400 text-xs sm:text-sm line-clamp-2">
                        {blog.excerpt}
                      </p>
                      <Link 
                        to={`/blog/${blog.id}`} 
                        className="inline-block text-[10px] sm:text-xs font-bold text-[#ee2b8c] border-b border-[#ee2b8c] pb-1 mt-2 hover:border-b-2 transition-all"
                      >
                        Đọc thêm
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-gray-500 dark:text-gray-400 mb-4 text-sm">Chưa có bài viết nào</p>
                <Link 
                  to="/blog" 
                  className="inline-flex items-center gap-2 text-[#ee2b8c] font-bold hover:underline text-sm"
                >
                  Xem tất cả bài viết <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            )}
            
            {recentBlogs.length > 0 && (
              <div className="mt-8 sm:mt-12 text-center">
                <Link
                  to="/blog"
                  className="inline-flex items-center gap-2 bg-gradient-to-r from-[#ee2b8c] to-[#ff8eb2] text-white px-6 sm:px-8 py-3 rounded-full font-bold text-sm hover:shadow-lg hover:shadow-[#ee2b8c]/30 transition-all"
                >
                  Xem Tất Cả Bài Viết
                  <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
                </Link>
              </div>
            )}
          </section>
        </main>
      </div>
    </>
  )
}

export default Home
