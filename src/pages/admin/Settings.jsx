import { useState, useEffect } from 'react'
import AdminLayout from '../../components/AdminLayout'
import { Save, Upload, Globe, Palette, Mail, Phone, Facebook, Instagram, Image as ImageIcon, Type, Download } from 'lucide-react'
import { collection, getDocs, doc, getDoc, setDoc } from 'firebase/firestore'
import { db } from '../../firebase'
import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'

const Settings = () => {
  const [saving, setSaving] = useState(false)
  const [activeTab, setActiveTab] = useState('general')
  const [settings, setSettings] = useState({
    // General
    siteName: 'Minh Châu Collection',
    siteTagline: 'Bộ Sưu Tập Sang Trọng & Tinh Tế',
    siteDescription: 'Khám phá những sản phẩm cao cấp được tuyển chọn kỹ lưỡng',
    
    // Hero Section
    heroTitle: 'Minh Châu',
    heroSubtitle: 'Curated Fashion & Beauty',
    heroDescription: 'Khám phá những phong cách thời trang tinh tế và bí quyết làm đẹp được tuyển chọn kỹ lưỡng dành riêng cho bạn.',
    heroImage: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=800',
    heroButtonText: 'Khám phá ngay',
    heroButtonSecondary: 'Xem Review',
    
    // Contact
    contactEmail: 'phungchau07122004@gmail.com',
    contactPhone: '0123456789',
    contactAddress: 'Việt Nam',
    
    // Social
    socialFacebook: 'https://facebook.com',
    socialInstagram: 'https://instagram.com',
    socialZalo: 'https://zalo.me/0123456789',
    socialTiktok: 'https://tiktok.com',
    
    // About
    aboutTitle: 'Về Minh Châu',
    aboutDescription: 'Trang chia sẻ phong cách sống, kinh nghiệm làm đẹp và những sản phẩm tâm đắc nhất của Minh Châu. Hy vọng bạn sẽ tìm được cảm hứng tại đây.',
    
    // Footer
    footerText: '© 2024 Minh Châu Collection. All rights reserved.',
    footerDisclaimer: 'Website này chứa các liên kết affiliate. Chúng tôi có thể nhận hoa hồng khi bạn mua hàng qua các liên kết này.',
  })
  const [imageFile, setImageFile] = useState(null)
  const [uploadProgress, setUploadProgress] = useState(0)

  useEffect(() => {
    loadSettings()
  }, [])

  const loadSettings = async () => {
    try {
      const docRef = doc(db, 'settings', 'site')
      const docSnap = await getDoc(docRef)
      if (docSnap.exists()) {
        setSettings({ ...settings, ...docSnap.data() })
      }
    } catch (error) {
      console.error('Error loading settings:', error)
    }
  }

  const handleImageUpload = async () => {
    if (!imageFile) return settings.heroImage

    try {
      setUploadProgress(30)
      const formData = new FormData()
      formData.append('file', imageFile)
      formData.append('upload_preset', import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET || 'ml_default')
      
      setUploadProgress(60)
      const response = await fetch(
        `https://api.cloudinary.com/v1_1/${import.meta.env.VITE_CLOUDINARY_CLOUD_NAME}/image/upload`,
        { method: 'POST', body: formData }
      )
      
      const data = await response.json()
      setUploadProgress(100)
      return data.secure_url
    } catch (error) {
      console.error('Error uploading image:', error)
      alert('❌ Lỗi khi upload hình')
      return settings.heroImage
    } finally {
      setTimeout(() => setUploadProgress(0), 1000)
    }
  }

  const handleSave = async () => {
    setSaving(true)
    try {
      let heroImage = settings.heroImage
      
      if (imageFile) {
        heroImage = await handleImageUpload()
      }

      const updatedSettings = { ...settings, heroImage }
      await setDoc(doc(db, 'settings', 'site'), updatedSettings)
      setSettings(updatedSettings)
      setImageFile(null)
      alert('✅ Đã lưu cài đặt thành công!')
    } catch (error) {
      console.error('Error saving settings:', error)
      alert('❌ Lỗi: ' + error.message)
    } finally {
      setSaving(false)
    }
  }

  const exportData = async (collectionName) => {
    try {
      const snapshot = await getDocs(collection(db, collectionName))
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }))
      
      const csv = [
        Object.keys(data[0] || {}).join(','),
        ...data.map(row => Object.values(row).map(v => `"${v}"`).join(','))
      ].join('\n')
      
      const blob = new Blob([csv], { type: 'text/csv' })
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `${collectionName}-${Date.now()}.csv`
      a.click()
    } catch (error) {
      console.error('Error exporting:', error)
    }
  }

  const tabs = [
    { id: 'general', label: 'Tổng Quan', icon: Globe },
    { id: 'hero', label: 'Trang Chủ', icon: ImageIcon },
    { id: 'contact', label: 'Liên Hệ', icon: Mail },
    { id: 'social', label: 'Mạng Xã Hội', icon: Facebook },
    { id: 'content', label: 'Nội Dung', icon: Type },
  ]

  return (
    <AdminLayout>
      <Helmet>
        <title>Cài Đặt Website - Admin</title>
      </Helmet>

      <div className="space-y-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
        >
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">Cài Đặt Website</h1>
            <p className="text-sm sm:text-base text-gray-500 dark:text-gray-400 mt-1">
              Quản lý toàn bộ nội dung và cấu hình website
            </p>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleSave}
            disabled={saving}
            className="w-full sm:w-auto bg-[#ee2b8c] hover:bg-[#ee2b8c]/90 text-white px-6 py-3 rounded-xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-[#ee2b8c]/25 disabled:opacity-50 min-h-[44px]"
          >
            <Save className="w-5 h-5" />
            <span className="whitespace-nowrap">{saving ? 'Đang lưu...' : 'Lưu Thay Đổi'}</span>
          </motion.button>
        </motion.div>

        {/* Tabs */}
        <div className="flex gap-2 overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 scrollbar-hide">
          {tabs.map((tab, index) => (
            <motion.button
              key={tab.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 sm:px-6 py-3 rounded-xl font-semibold transition-all whitespace-nowrap flex-shrink-0 ${
                activeTab === tab.id
                  ? 'bg-[#ee2b8c] text-white shadow-lg'
                  : 'bg-white dark:bg-gray-900/10 hover:bg-gray-50 dark:hover:bg-gray-800'
              }`}
            >
              <tab.icon className="w-4 h-4 sm:w-5 sm:h-5" />
              <span className="text-sm sm:text-base">{tab.label}</span>
            </motion.button>
          ))}
        </div>

        {/* Content */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white dark:bg-gray-900/10 rounded-2xl border border-gray-100 dark:border-gray-800 p-4 sm:p-6 lg:p-8 shadow-sm"
        >
          {/* General Tab */}
          {activeTab === 'general' && (
            <div className="space-y-5 sm:space-y-6">
              <h2 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6">Thông Tin Chung</h2>
              
              <div>
                <label className="block text-xs sm:text-sm font-semibold mb-2">Tên Website</label>
                <input
                  type="text"
                  value={settings.siteName}
                  onChange={(e) => setSettings({ ...settings, siteName: e.target.value })}
                  className="w-full px-4 py-3 text-sm sm:text-base bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-[#ee2b8c] focus:border-transparent"
                  placeholder="Minh Châu Collection"
                />
              </div>

              <div>
                <label className="block text-xs sm:text-sm font-semibold mb-2">Slogan</label>
                <input
                  type="text"
                  value={settings.siteTagline}
                  onChange={(e) => setSettings({ ...settings, siteTagline: e.target.value })}
                  className="w-full px-4 py-3 text-sm sm:text-base bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-[#ee2b8c] focus:border-transparent"
                  placeholder="Bộ Sưu Tập Sang Trọng & Tinh Tế"
                />
              </div>

              <div>
                <label className="block text-xs sm:text-sm font-semibold mb-2">Mô Tả Website</label>
                <textarea
                  value={settings.siteDescription}
                  onChange={(e) => setSettings({ ...settings, siteDescription: e.target.value })}
                  rows="3"
                  className="w-full px-4 py-3 text-sm sm:text-base bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-[#ee2b8c] focus:border-transparent"
                  placeholder="Mô tả ngắn gọn về website..."
                />
              </div>

              <div className="pt-6 border-t border-gray-200 dark:border-gray-800">
                <h3 className="text-base sm:text-lg font-bold mb-4">Xuất Dữ Liệu</h3>
                <div className="flex flex-col sm:flex-row gap-3">
                  <button
                    onClick={() => exportData('products')}
                    className="flex items-center justify-center gap-2 px-4 py-3 bg-blue-50 dark:bg-blue-900/20 text-blue-600 rounded-lg text-sm font-semibold hover:bg-blue-100 transition-colors min-h-[44px]"
                  >
                    <Download className="w-4 h-4" />
                    <span>Xuất Sản Phẩm</span>
                  </button>
                  <button
                    onClick={() => exportData('blogs')}
                    className="flex items-center justify-center gap-2 px-4 py-3 bg-green-50 dark:bg-green-900/20 text-green-600 rounded-lg text-sm font-semibold hover:bg-green-100 transition-colors min-h-[44px]"
                  >
                    <Download className="w-4 h-4" />
                    <span>Xuất Blog</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Hero Tab */}
          {activeTab === 'hero' && (
            <div className="space-y-5 sm:space-y-6">
              <h2 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6">Phần Hero Trang Chủ</h2>
              
              <div>
                <label className="block text-xs sm:text-sm font-semibold mb-2">Tiêu Đề Chính</label>
                <input
                  type="text"
                  value={settings.heroTitle}
                  onChange={(e) => setSettings({ ...settings, heroTitle: e.target.value })}
                  className="w-full px-4 py-3 text-sm sm:text-base bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-[#ee2b8c] focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-xs sm:text-sm font-semibold mb-2">Tiêu Đề Phụ</label>
                <input
                  type="text"
                  value={settings.heroSubtitle}
                  onChange={(e) => setSettings({ ...settings, heroSubtitle: e.target.value })}
                  className="w-full px-4 py-3 text-sm sm:text-base bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-[#ee2b8c] focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-xs sm:text-sm font-semibold mb-2">Mô Tả</label>
                <textarea
                  value={settings.heroDescription}
                  onChange={(e) => setSettings({ ...settings, heroDescription: e.target.value })}
                  rows="3"
                  className="w-full px-4 py-3 text-sm sm:text-base bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-[#ee2b8c] focus:border-transparent"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs sm:text-sm font-semibold mb-2">Text Nút Chính</label>
                  <input
                    type="text"
                    value={settings.heroButtonText}
                    onChange={(e) => setSettings({ ...settings, heroButtonText: e.target.value })}
                    className="w-full px-4 py-3 text-sm sm:text-base bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-[#ee2b8c] focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-xs sm:text-sm font-semibold mb-2">Text Nút Phụ</label>
                  <input
                    type="text"
                    value={settings.heroButtonSecondary}
                    onChange={(e) => setSettings({ ...settings, heroButtonSecondary: e.target.value })}
                    className="w-full px-4 py-3 text-sm sm:text-base bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-[#ee2b8c] focus:border-transparent"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs sm:text-sm font-semibold mb-2">Hình Ảnh Hero</label>
                <div className="space-y-3">
                  {settings.heroImage && (
                    <img
                      src={settings.heroImage}
                      alt="Hero"
                      className="w-full h-48 object-cover rounded-xl"
                    />
                  )}
                  <label className="cursor-pointer block">
                    <div className="flex items-center justify-center gap-2 px-4 py-3 bg-gray-50 dark:bg-gray-800 border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-xl hover:border-[#ee2b8c] transition-colors min-h-[44px]">
                      <Upload className="w-5 h-5 flex-shrink-0" />
                      <span className="text-xs sm:text-sm font-medium truncate">
                        {imageFile ? imageFile.name : 'Chọn ảnh mới...'}
                      </span>
                    </div>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => setImageFile(e.target.files[0])}
                      className="hidden"
                    />
                  </label>
                  {uploadProgress > 0 && uploadProgress < 100 && (
                    <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${uploadProgress}%` }}
                        className="h-full bg-gradient-to-r from-[#ee2b8c] to-[#ff8eb2]"
                      />
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Contact Tab */}
          {activeTab === 'contact' && (
            <div className="space-y-5 sm:space-y-6">
              <h2 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6">Thông Tin Liên Hệ</h2>
              
              <div>
                <label className="block text-xs sm:text-sm font-semibold mb-2">Email</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="email"
                    value={settings.contactEmail}
                    onChange={(e) => setSettings({ ...settings, contactEmail: e.target.value })}
                    className="w-full pl-10 pr-4 py-3 text-sm sm:text-base bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-[#ee2b8c] focus:border-transparent"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs sm:text-sm font-semibold mb-2">Số Điện Thoại</label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="tel"
                    value={settings.contactPhone}
                    onChange={(e) => setSettings({ ...settings, contactPhone: e.target.value })}
                    className="w-full pl-10 pr-4 py-3 text-sm sm:text-base bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-[#ee2b8c] focus:border-transparent"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs sm:text-sm font-semibold mb-2">Địa Chỉ</label>
                <input
                  type="text"
                  value={settings.contactAddress}
                  onChange={(e) => setSettings({ ...settings, contactAddress: e.target.value })}
                  className="w-full px-4 py-3 text-sm sm:text-base bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-[#ee2b8c] focus:border-transparent"
                />
              </div>
            </div>
          )}

          {/* Social Tab */}
          {activeTab === 'social' && (
            <div className="space-y-5 sm:space-y-6">
              <h2 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6">Mạng Xã Hội</h2>
              
              <div>
                <label className="block text-xs sm:text-sm font-semibold mb-2">Facebook</label>
                <div className="relative">
                  <Facebook className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="url"
                    value={settings.socialFacebook}
                    onChange={(e) => setSettings({ ...settings, socialFacebook: e.target.value })}
                    className="w-full pl-10 pr-4 py-3 text-sm sm:text-base bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-[#ee2b8c] focus:border-transparent"
                    placeholder="https://facebook.com/..."
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs sm:text-sm font-semibold mb-2">Instagram</label>
                <div className="relative">
                  <Instagram className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="url"
                    value={settings.socialInstagram}
                    onChange={(e) => setSettings({ ...settings, socialInstagram: e.target.value })}
                    className="w-full pl-10 pr-4 py-3 text-sm sm:text-base bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-[#ee2b8c] focus:border-transparent"
                    placeholder="https://instagram.com/..."
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs sm:text-sm font-semibold mb-2">Zalo</label>
                <input
                  type="url"
                  value={settings.socialZalo}
                  onChange={(e) => setSettings({ ...settings, socialZalo: e.target.value })}
                  className="w-full px-4 py-3 text-sm sm:text-base bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-[#ee2b8c] focus:border-transparent"
                  placeholder="https://zalo.me/..."
                />
              </div>

              <div>
                <label className="block text-xs sm:text-sm font-semibold mb-2">TikTok</label>
                <input
                  type="url"
                  value={settings.socialTiktok}
                  onChange={(e) => setSettings({ ...settings, socialTiktok: e.target.value })}
                  className="w-full px-4 py-3 text-sm sm:text-base bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-[#ee2b8c] focus:border-transparent"
                  placeholder="https://tiktok.com/@..."
                />
              </div>
            </div>
          )}

          {/* Content Tab */}
          {activeTab === 'content' && (
            <div className="space-y-5 sm:space-y-6">
              <h2 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6">Nội Dung Khác</h2>
              
              <div>
                <label className="block text-xs sm:text-sm font-semibold mb-2">Tiêu Đề Trang About</label>
                <input
                  type="text"
                  value={settings.aboutTitle}
                  onChange={(e) => setSettings({ ...settings, aboutTitle: e.target.value })}
                  className="w-full px-4 py-3 text-sm sm:text-base bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-[#ee2b8c] focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-xs sm:text-sm font-semibold mb-2">Mô Tả About</label>
                <textarea
                  value={settings.aboutDescription}
                  onChange={(e) => setSettings({ ...settings, aboutDescription: e.target.value })}
                  rows="4"
                  className="w-full px-4 py-3 text-sm sm:text-base bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-[#ee2b8c] focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-xs sm:text-sm font-semibold mb-2">Text Footer</label>
                <input
                  type="text"
                  value={settings.footerText}
                  onChange={(e) => setSettings({ ...settings, footerText: e.target.value })}
                  className="w-full px-4 py-3 text-sm sm:text-base bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-[#ee2b8c] focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-xs sm:text-sm font-semibold mb-2">Disclaimer Footer</label>
                <textarea
                  value={settings.footerDisclaimer}
                  onChange={(e) => setSettings({ ...settings, footerDisclaimer: e.target.value })}
                  rows="2"
                  className="w-full px-4 py-3 text-sm sm:text-base bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-[#ee2b8c] focus:border-transparent"
                />
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </AdminLayout>
  )
}

export default Settings
