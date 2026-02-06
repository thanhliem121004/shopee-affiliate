import { Link, useLocation } from 'react-router-dom'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Moon, Sun, Sparkles } from 'lucide-react'
import { useTheme } from '../contexts/ThemeContext'
import { useAuth } from '../contexts/AuthContext'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const { isDark, toggleTheme } = useTheme()
  const { currentUser } = useAuth()
  const location = useLocation()

  const navLinks = [
    { to: '/', label: 'Trang Chủ' },
    { to: '/products', label: 'Hot Deals' },
    { to: '/tiktok', label: 'TikTok Clips' },
    { to: '/blog', label: 'Blog' },
  ]

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="sticky top-0 z-50 bg-[#f8f6f7]/80 dark:bg-[#221019]/80 backdrop-blur-xl border-b border-[#f7e7ce]/30 dark:border-white/10 transition-all duration-300 shadow-lg"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link to="/" className="flex items-center gap-2 group">
              <motion.div
                whileHover={{ rotate: 360, scale: 1.1 }}
                transition={{ duration: 0.6 }}
                className="relative"
              >
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="absolute inset-0 bg-[#ee2b8c]/20 rounded-full blur-xl"
                />
                <Sparkles className="w-6 h-6 text-[#ee2b8c] relative z-10" />
              </motion.div>
              <motion.span
                whileHover={{ scale: 1.05 }}
                className="text-[#ee2b8c] text-2xl font-bold tracking-tight hover:text-gradient-animate transition-all"
              >
                Minh Châu
              </motion.span>
            </Link>
          </div>
            
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.to
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  className="relative group"
                >
                  <motion.span
                    whileHover={{ y: -2 }}
                    className={`text-xs uppercase tracking-[0.2em] font-semibold transition-colors ${
                      isActive ? 'text-[#ee2b8c]' : 'hover:text-[#ee2b8c] dark:text-gray-300'
                    }`}
                  >
                    {link.label}
                  </motion.span>
                  {isActive && (
                    <motion.div
                      layoutId="activeLink"
                      className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-[#ee2b8c] to-[#ff8eb2]"
                      transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                    />
                  )}
                  <motion.div
                    className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-[#ee2b8c] to-[#ff8eb2] scale-x-0 group-hover:scale-x-100 transition-transform origin-left"
                  />
                </Link>
              )
            })}
          </div>

          {/* Right Side Actions */}
          <div className="flex items-center gap-3 flex-shrink-0">
            <motion.button
              whileHover={{ scale: 1.1, rotate: 180 }}
              whileTap={{ scale: 0.9 }}
              onClick={toggleTheme}
              className="p-2 rounded-full hover:bg-[#d4a3a3]/10 transition-colors relative overflow-hidden group"
              aria-label="Toggle theme"
            >
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-[#ee2b8c]/20 to-[#ff8eb2]/20 scale-0 group-hover:scale-100 transition-transform rounded-full"
              />
              <AnimatePresence mode="wait">
                {isDark ? (
                  <motion.div
                    key="sun"
                    initial={{ rotate: -180, scale: 0 }}
                    animate={{ rotate: 0, scale: 1 }}
                    exit={{ rotate: 180, scale: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <Sun className="w-5 h-5 relative z-10" />
                  </motion.div>
                ) : (
                  <motion.div
                    key="moon"
                    initial={{ rotate: 180, scale: 0 }}
                    animate={{ rotate: 0, scale: 1 }}
                    exit={{ rotate: -180, scale: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <Moon className="w-5 h-5 relative z-10" />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.button>

            {/* Admin Button - Only show when logged in */}
            {currentUser && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="hidden md:block"
              >
                <Link
                  to="/admin/dashboard"
                  className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-[#ee2b8c] to-[#ff8eb2] text-white rounded-full font-semibold text-sm hover:shadow-lg hover:shadow-[#ee2b8c]/30 transition-all whitespace-nowrap"
                >
                  <Sparkles className="w-4 h-4" />
                  Admin
                </Link>
              </motion.div>
            )}
            
            {/* Mobile Menu Button */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 rounded-full hover:bg-[#d4a3a3]/10 relative overflow-hidden group"
            >
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-[#ee2b8c]/20 to-[#ff8eb2]/20 scale-0 group-hover:scale-100 transition-transform rounded-full"
              />
              <AnimatePresence mode="wait">
                {isOpen ? (
                  <motion.div
                    key="close"
                    initial={{ rotate: -90, scale: 0 }}
                    animate={{ rotate: 0, scale: 1 }}
                    exit={{ rotate: 90, scale: 0 }}
                  >
                    <X className="w-6 h-6 relative z-10" />
                  </motion.div>
                ) : (
                  <motion.div
                    key="menu"
                    initial={{ rotate: 90, scale: 0 }}
                    animate={{ rotate: 0, scale: 1 }}
                    exit={{ rotate: -90, scale: 0 }}
                  >
                    <Menu className="w-6 h-6 relative z-10" />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-[#f7e7ce]/30 dark:border-white/10 overflow-hidden"
          >
            <motion.div className="px-6 py-4 space-y-3 bg-white/50 dark:bg-black/50 backdrop-blur-xl">
              {navLinks.map((link, index) => (
                <motion.div
                  key={link.to}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Link
                    to={link.to}
                    onClick={() => setIsOpen(false)}
                    className="block py-2 text-sm uppercase tracking-[0.2em] font-medium hover:text-[#ee2b8c] transition-colors hover:translate-x-2 transform duration-300"
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              {currentUser && (
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: navLinks.length * 0.1 }}
                >
                  <Link
                    to="/admin/dashboard"
                    className="block py-2 text-sm uppercase tracking-[0.2em] font-medium hover:text-[#ee2b8c] transition-colors"
                  >
                    Admin
                  </Link>
                </motion.div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}

export default Navbar
