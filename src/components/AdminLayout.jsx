import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useState } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { LayoutDashboard, Package, FileText, Settings, LogOut, Sparkles, Video, Menu, X } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

const AdminLayout = ({ children }) => {
  const { logout } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)

  const handleLogout = async () => {
    try {
      await logout()
      navigate('/admin')
    } catch (error) {
      console.error('Logout error:', error)
    }
  }

  const menuItems = [
    { to: '/admin/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { to: '/admin/products', icon: Package, label: 'Sản Phẩm' },
    { to: '/admin/tiktok', icon: Video, label: 'TikTok' },
    { to: '/admin/blogs', icon: FileText, label: 'Blog' },
    { to: '/admin/settings', icon: Settings, label: 'Cài Đặt' },
  ]

  const closeSidebar = () => setIsSidebarOpen(false)

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#f8f6f7] via-white to-[#f8f6f7] dark:from-[#221019] dark:via-black dark:to-[#221019]">
      {/* Mobile Header */}
      <div className="lg:hidden sticky top-0 z-50 bg-white/90 dark:bg-black/90 backdrop-blur-xl border-b border-gray-200 dark:border-gray-800">
        <div className="flex items-center justify-between p-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-[#ee2b8c] to-[#ff8eb2] rounded-lg flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-[#ee2b8c]">Minh Châu</h2>
              <p className="text-[8px] text-gray-500 font-semibold tracking-wider">ADMIN</p>
            </div>
          </div>
          <button
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          >
            {isSidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      <div className="flex">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:block w-64 bg-white/80 dark:bg-black/80 backdrop-blur-xl border-r border-gray-200 dark:border-gray-800 min-h-screen sticky top-0">
          <div className="p-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-[#ee2b8c] to-[#ff8eb2] rounded-xl flex items-center justify-center shadow-lg">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-[#ee2b8c]">Minh Châu</h2>
                <p className="text-[10px] text-gray-500 font-semibold tracking-wider">ADMIN PANEL</p>
              </div>
            </div>
          </div>
          
          <nav className="px-4 space-y-2">
            {menuItems.map((item) => {
              const isActive = location.pathname === item.to
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`group relative flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                    isActive
                      ? 'bg-gradient-to-r from-[#ee2b8c]/10 to-[#ff8eb2]/10 text-[#ee2b8c] shadow-lg'
                      : 'hover:bg-gray-50 dark:hover:bg-gray-800/50'
                  }`}
                >
                  <item.icon className={`w-5 h-5 ${isActive ? 'text-[#ee2b8c]' : 'text-gray-600 dark:text-gray-400'}`} />
                  <span className={`font-semibold ${isActive ? 'text-[#ee2b8c]' : ''}`}>
                    {item.label}
                  </span>
                </Link>
              )
            })}
            
            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-red-50 dark:hover:bg-red-900/20 text-red-600 transition-all mt-4"
            >
              <LogOut className="w-5 h-5" />
              <span className="font-semibold">Đăng Xuất</span>
            </button>
          </nav>
        </aside>

        {/* Mobile Sidebar */}
        <AnimatePresence>
          {isSidebarOpen && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={closeSidebar}
                className="lg:hidden fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
              />
              <motion.aside
                initial={{ x: -300 }}
                animate={{ x: 0 }}
                exit={{ x: -300 }}
                transition={{ type: "spring", damping: 25 }}
                className="lg:hidden fixed left-0 top-0 bottom-0 w-72 bg-white dark:bg-gray-900 z-50 shadow-2xl overflow-y-auto"
              >
                <div className="p-6">
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-[#ee2b8c] to-[#ff8eb2] rounded-xl flex items-center justify-center shadow-lg">
                        <Sparkles className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h2 className="text-xl font-bold text-[#ee2b8c]">Minh Châu</h2>
                        <p className="text-[10px] text-gray-500 font-semibold tracking-wider">ADMIN PANEL</p>
                      </div>
                    </div>
                    <button
                      onClick={closeSidebar}
                      className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                </div>
                
                <nav className="px-4 space-y-2">
                  {menuItems.map((item) => {
                    const isActive = location.pathname === item.to
                    return (
                      <Link
                        key={item.to}
                        to={item.to}
                        onClick={closeSidebar}
                        className={`group relative flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                          isActive
                            ? 'bg-gradient-to-r from-[#ee2b8c]/10 to-[#ff8eb2]/10 text-[#ee2b8c] shadow-lg'
                            : 'hover:bg-gray-50 dark:hover:bg-gray-800/50'
                        }`}
                      >
                        <item.icon className={`w-5 h-5 ${isActive ? 'text-[#ee2b8c]' : 'text-gray-600 dark:text-gray-400'}`} />
                        <span className={`font-semibold ${isActive ? 'text-[#ee2b8c]' : ''}`}>
                          {item.label}
                        </span>
                      </Link>
                    )
                  })}
                  
                  <button
                    onClick={() => {
                      closeSidebar()
                      handleLogout()
                    }}
                    className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-red-50 dark:hover:bg-red-900/20 text-red-600 transition-all mt-4"
                  >
                    <LogOut className="w-5 h-5" />
                    <span className="font-semibold">Đăng Xuất</span>
                  </button>
                </nav>
              </motion.aside>
            </>
          )}
        </AnimatePresence>

        {/* Main Content */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            {children}
          </motion.div>
        </main>
      </div>
    </div>
  )
}

export default AdminLayout
