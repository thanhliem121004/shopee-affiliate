import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { collection, getDocs, query, orderBy, limit } from 'firebase/firestore'
import { db } from '../../firebase'
import { Helmet } from 'react-helmet-async'
import AdminLayout from '../../components/AdminLayout'
import { Package, FileText, TrendingUp, Eye, Plus, DollarSign, Wallet, MousePointerClick, ShoppingBag, Copy, Database } from 'lucide-react'
import { motion } from 'framer-motion'
import { populateSampleData } from '../../utils/populateSampleData'

const Dashboard = () => {
  const [stats, setStats] = useState({
    products: 0,
    blogs: 0,
    views: 1247,
    featured: 0,
    revenue: 4250000,
    commission: 840500,
    clicks: 12402,
    growth: 24.5
  })
  const [recentProducts, setRecentProducts] = useState([])
  const [recentBlogs, setRecentBlogs] = useState([])
  const [loading, setLoading] = useState(true)
  const [populating, setPopulating] = useState(false)

  useEffect(() => {
    fetchDashboardData()
  }, [])

  const fetchDashboardData = async () => {
    try {
      const productsSnap = await getDocs(collection(db, 'products'))
      const blogsSnap = await getDocs(collection(db, 'blogs'))
      
      const featuredCount = productsSnap.docs.filter(doc => doc.data().featured).length

      setStats(prev => ({
        ...prev,
        products: productsSnap.size,
        blogs: blogsSnap.size,
        featured: featuredCount
      }))

      const productsQuery = query(
        collection(db, 'products'),
        orderBy('createdAt', 'desc'),
        limit(5)
      )
      const productsData = await getDocs(productsQuery)
      setRecentProducts(productsData.docs.map(doc => ({ id: doc.id, ...doc.data() })))

      const blogsQuery = query(
        collection(db, 'blogs'),
        orderBy('createdAt', 'desc'),
        limit(5)
      )
      const blogsData = await getDocs(blogsQuery)
      setRecentBlogs(blogsData.docs.map(doc => ({ id: doc.id, ...doc.data() })))

    } catch (error) {
      console.error('Error fetching dashboard data:', error)
    } finally {
      setLoading(false)
    }
  }

  const handlePopulateSampleData = async () => {
    if (!confirm('⚠️ Bạn có chắc muốn thêm dữ liệu mẫu? Điều này sẽ thêm 8 sản phẩm, 4 blog và cập nhật settings.')) {
      return
    }

    setPopulating(true)
    try {
      const results = await populateSampleData()
      
      if (results.errors.length > 0) {
        alert(`⚠️ Hoàn thành với một số lỗi:\n${results.errors.join('\n')}`)
      } else {
        alert(`✅ Thành công!\n- Settings: ${results.settings ? 'OK' : 'Failed'}\n- Products: ${results.products}/8\n- Blogs: ${results.blogs}/4`)
      }
      
      // Refresh dashboard
      await fetchDashboardData()
    } catch (error) {
      alert('❌ Lỗi: ' + error.message)
    } finally {
      setPopulating(false)
    }
  }

  const statCards = [
    { 
      title: 'Total Revenue', 
      value: `$${(stats.revenue / 1000).toFixed(1)}K`, 
      change: '+12.5%',
      icon: DollarSign,
      color: 'from-purple-500 to-pink-500',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20'
    },
    { 
      title: 'Net Commission', 
      value: `$${(stats.commission / 1000).toFixed(1)}K`, 
      change: '+8.2%',
      icon: Wallet,
      color: 'from-pink-500 to-orange-500',
      bgColor: 'bg-pink-50 dark:bg-pink-900/20'
    },
    { 
      title: 'Total Clicks', 
      value: stats.clicks.toLocaleString(), 
      change: '+15.3%',
      icon: MousePointerClick,
      color: 'from-blue-500 to-cyan-500',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20'
    },
  ]

  return (
    <AdminLayout>
      <Helmet>
        <title>Dashboard - Minh Châu Admin</title>
      </Helmet>

      <div className="space-y-8">
        {/* Page Heading */}
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-extrabold tracking-tight mb-1">
              Chào mừng trở lại, Minh Châu! ✨
            </h2>
            <p className="text-gray-500 dark:text-gray-400 font-medium">
              Các chiến dịch Shopee & TikTok của bạn đang tăng trưởng 15% tuần này.
            </p>
          </div>
          <div className="flex gap-3">
            <button
              onClick={handlePopulateSampleData}
              disabled={populating}
              className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white px-5 py-3 rounded-xl font-bold flex items-center gap-2 transition-transform active:scale-95 shadow-lg disabled:opacity-50"
            >
              <Database className="w-5 h-5" />
              <span>{populating ? 'Đang thêm...' : 'Dữ Liệu Mẫu'}</span>
            </button>
            <Link
              to="/admin/products"
              className="bg-[#ee2b8c] hover:bg-[#ee2b8c]/90 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 transition-transform active:scale-95 shadow-lg shadow-[#ee2b8c]/25"
            >
              <Plus className="w-5 h-5" />
              <span>Tạo Link Mới</span>
            </Link>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {statCards.map((card, index) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white dark:bg-gray-900/10 p-6 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm hover:shadow-md transition-all duration-300"
            >
              <div className="flex justify-between items-start mb-4">
                <div className={`w-12 h-12 rounded-xl ${card.bgColor} ${card.iconColor} flex items-center justify-center`}>
                  <card.icon className="w-6 h-6" />
                </div>
                <span className="text-emerald-500 text-xs font-bold bg-emerald-50 px-2 py-1 rounded-lg">
                  {card.change}
                </span>
              </div>
              <p className="text-gray-500 dark:text-gray-400 text-sm font-semibold mb-1">
                {card.title === 'Total Revenue' ? 'Tổng Doanh Thu' : 
                 card.title === 'Net Commission' ? 'Hoa Hồng Ròng' : 
                 'Tổng Lượt Click'}
              </p>
              <h3 className="text-3xl font-extrabold tracking-tight">
                {card.value}
              </h3>
              <p className="text-[11px] text-gray-400 mt-2 italic">
                {card.subtitle === 'Synced 5 mins ago' ? 'Đồng bộ 5 phút trước' :
                 card.subtitle === 'Last payout: Jan 15th' ? 'Thanh toán: 15/01' :
                 'Từ 4 chiến dịch đang chạy'}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Growth Chart & Hot Products */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Growth Overview Chart */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-2 bg-white dark:bg-gray-900/10 p-8 rounded-3xl border border-gray-100 dark:border-gray-800 shadow-sm"
          >
            <div className="flex items-center justify-between mb-8">
              <div>
                <h3 className="text-xl font-bold">Tổng Quan Tăng Trưởng</h3>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-3xl font-extrabold">+{stats.growth}%</span>
                  <span className="text-emerald-500 text-sm font-bold flex items-center">
                    <TrendingUp className="w-4 h-4" /> 5.4%
                  </span>
                </div>
              </div>
              <div className="flex gap-2">
                <button className="px-4 py-1.5 bg-[#ee2b8c]/10 text-[#ee2b8c] rounded-lg text-xs font-bold">
                  7 Ngày
                </button>
                <button className="px-4 py-1.5 text-gray-400 rounded-lg text-xs font-bold">
                  30 Ngày
                </button>
              </div>
            </div>

            {/* SVG Chart */}
            <div className="relative h-64 w-full">
              <svg fill="none" height="100%" preserveAspectRatio="none" viewBox="0 0 1000 200" width="100%">
                <defs>
                  <linearGradient id="chartGradient" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0%" stopColor="#ee2b8c" stopOpacity="0.2" />
                    <stop offset="100%" stopColor="#ee2b8c" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path
                  d="M0,150 Q100,120 200,140 T400,60 T600,100 T800,20 T1000,80 L1000,200 L0,200 Z"
                  fill="url(#chartGradient)"
                />
                <path
                  d="M0,150 Q100,120 200,140 T400,60 T600,100 T800,20 T1000,80"
                  fill="none"
                  stroke="#ee2b8c"
                  strokeLinecap="round"
                  strokeWidth="4"
                />
                <circle cx="200" cy="140" fill="#ee2b8c" r="5" stroke="white" strokeWidth="2" />
                <circle cx="400" cy="60" fill="#ee2b8c" r="5" stroke="white" strokeWidth="2" />
                <circle cx="800" cy="20" fill="#ee2b8c" r="5" stroke="white" strokeWidth="2" />
              </svg>
            </div>
            <div className="flex justify-between mt-4 px-2">
              {['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'].map(day => (
                <p key={day} className="text-gray-400 text-xs font-bold uppercase tracking-wider">
                  {day}
                </p>
              ))}
            </div>
          </motion.div>

          {/* Hot Products List */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white dark:bg-gray-900/10 p-6 rounded-3xl border border-gray-100 dark:border-gray-800 shadow-sm flex flex-col"
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold">Sản Phẩm Hot 🔥</h3>
              <Link to="/admin/products" className="text-[#ee2b8c] text-xs font-bold hover:underline">
                Xem Tất Cả
              </Link>
            </div>

            <div className="space-y-4 flex-1">
              {recentProducts.slice(0, 3).map((product) => (
                <div key={product.id} className="flex items-center gap-4 group cursor-pointer">
                  <div className="w-16 h-16 rounded-2xl overflow-hidden bg-pink-50 flex-shrink-0">
                    <img
                      src={product.imageUrl || 'https://via.placeholder.com/60'}
                      alt={product.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold truncate">{product.title}</p>
                    <p className="text-xs text-gray-500 font-medium">
                      Hoa hồng: {(Math.random() * 20).toFixed(0)}%
                    </p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="px-2 py-0.5 bg-orange-100 text-orange-600 rounded text-[10px] font-bold">
                        Shopee
                      </span>
                      <span className="text-[10px] text-gray-400">
                        {(Math.random() * 1000).toFixed(0)} đã bán
                      </span>
                    </div>
                  </div>
                  <button className="w-8 h-8 rounded-lg bg-pink-50 dark:bg-pink-900/30 text-[#ee2b8c] flex items-center justify-center">
                    <Copy className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>

            <div className="mt-6 pt-4 border-t border-gray-100 dark:border-gray-800">
              <p className="text-[11px] text-gray-400 text-center font-medium">
                Cập nhật sản phẩm mỗi 24 giờ
              </p>
            </div>
          </motion.div>
        </div>

        {/* Bonus Campaign Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-purple-100 to-pink-100 dark:from-purple-900/20 dark:to-pink-900/20 rounded-2xl p-6 flex items-center justify-between"
        >
          <div className="flex items-center space-x-4">
            <div className="text-4xl">🎉</div>
            <div>
              <h3 className="text-lg font-bold mb-1">New Bonus Campaign! 🎁</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Earn extra 5% commission on all Beauty categories this weekend.
              </p>
            </div>
          </div>
          <button className="px-6 py-3 bg-gradient-to-r from-pink-500 to-purple-500 text-white font-bold rounded-xl hover:scale-105 transition-transform shadow-lg">
            Details
          </button>
        </motion.div>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Link
            to="/admin/products"
            className="group bg-white dark:bg-gray-900 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 text-center"
          >
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform">
              <Package className="w-6 h-6 text-white" />
            </div>
            <div className="font-semibold">Thêm Sản Phẩm</div>
          </Link>

          <Link
            to="/admin/blogs"
            className="group bg-white dark:bg-gray-900 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 text-center"
          >
            <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-500 rounded-xl flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform">
              <FileText className="w-6 h-6 text-white" />
            </div>
            <div className="font-semibold">Viết Blog</div>
          </Link>

          <Link
            to="/admin/settings"
            className="group bg-white dark:bg-gray-900 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 text-center"
          >
            <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform">
              <TrendingUp className="w-6 h-6 text-white" />
            </div>
            <div className="font-semibold">Cài Đặt</div>
          </Link>

          <Link
            to="/"
            target="_blank"
            className="group bg-white dark:bg-gray-900 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 text-center"
          >
            <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-red-500 rounded-xl flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform">
              <Eye className="w-6 h-6 text-white" />
            </div>
            <div className="font-semibold">Xem Website</div>
          </Link>
        </div>
      </div>
    </AdminLayout>
  )
}

export default Dashboard
