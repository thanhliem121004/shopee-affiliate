import { useState, useEffect } from 'react'
import { collection, getDocs, addDoc, updateDoc, deleteDoc, doc } from 'firebase/firestore'
import { db } from '../../firebase'
import AdminLayout from '../../components/AdminLayout'
import { Plus, Edit, Trash2, X, Play } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { Helmet } from 'react-helmet-async'

const TikTokAdmin = () => {
  const [videos, setVideos] = useState([])
  const [showModal, setShowModal] = useState(false)
  const [editingVideo, setEditingVideo] = useState(null)
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    url: '',
    embedCode: '',
    likes: '',
    comments: '',
    shares: ''
  })

  useEffect(() => {
    fetchVideos()
  }, [])

  const fetchVideos = async () => {
    try {
      const snapshot = await getDocs(collection(db, 'tiktok'))
      const videosData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }))
      // Sort by createdAt on client side
      videosData.sort((a, b) => {
        const aTime = a.createdAt?.toMillis?.() || 0
        const bTime = b.createdAt?.toMillis?.() || 0
        return bTime - aTime
      })
      setVideos(videosData)
    } catch (error) {
      console.error('Error fetching videos:', error)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      const videoData = {
        title: formData.title,
        description: formData.description,
        url: formData.url,
        embedCode: formData.embedCode,
        likes: formData.likes ? parseInt(formData.likes) : 0,
        comments: formData.comments ? parseInt(formData.comments) : 0,
        shares: formData.shares ? parseInt(formData.shares) : 0,
        updatedAt: new Date()
      }

      if (editingVideo) {
        await updateDoc(doc(db, 'tiktok', editingVideo.id), videoData)
        alert('✅ Đã cập nhật video!')
      } else {
        videoData.createdAt = new Date()
        await addDoc(collection(db, 'tiktok'), videoData)
        alert('✅ Đã thêm video mới!')
      }

      fetchVideos()
      resetForm()
    } catch (error) {
      console.error('Error saving video:', error)
      alert('❌ Lỗi: ' + error.message)
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id) => {
    if (window.confirm('Bạn có chắc muốn xóa video này?')) {
      try {
        await deleteDoc(doc(db, 'tiktok', id))
        fetchVideos()
        alert('✅ Đã xóa video!')
      } catch (error) {
        console.error('Error deleting video:', error)
        alert('❌ Lỗi: ' + error.message)
      }
    }
  }

  const handleEdit = (video) => {
    setEditingVideo(video)
    setFormData({
      title: video.title,
      description: video.description || '',
      url: video.url,
      embedCode: video.embedCode || '',
      likes: video.likes || '',
      comments: video.comments || '',
      shares: video.shares || ''
    })
    setShowModal(true)
  }

  const resetForm = () => {
    setFormData({
      title: '',
      description: '',
      url: '',
      embedCode: '',
      likes: '',
      comments: '',
      shares: ''
    })
    setEditingVideo(null)
    setShowModal(false)
  }

  return (
    <AdminLayout>
      <Helmet>
        <title>Quản Lý TikTok - Admin</title>
      </Helmet>

      <div className="space-y-4 sm:space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-0">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">TikTok Videos</h1>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
              Quản lý các video TikTok của bạn
            </p>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowModal(true)}
            className="bg-gradient-to-r from-[#ee2b8c] to-[#ff8eb2] text-white px-5 sm:px-6 py-2.5 sm:py-3 rounded-xl font-bold flex items-center justify-center gap-2 shadow-lg hover:shadow-xl hover:shadow-[#ee2b8c]/30 transition-all text-sm sm:text-base"
          >
            <Plus className="w-4 h-4 sm:w-5 sm:h-5" />
            Thêm Video
          </motion.button>
        </div>

        {/* Videos Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
          {videos.map((video, index) => (
            <motion.div
              key={video.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="bg-white dark:bg-gray-900/10 rounded-xl sm:rounded-2xl overflow-hidden border border-gray-100 dark:border-gray-800 shadow-sm hover:shadow-lg transition-all"
            >
              {/* Preview */}
              <div className="relative aspect-[9/16] bg-black">
                {video.embedCode ? (
                  <div className="w-full h-full opacity-50 pointer-events-none overflow-hidden">
                    <div dangerouslySetInnerHTML={{ __html: video.embedCode }} />
                  </div>
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <Play className="w-10 h-10 sm:w-12 sm:h-12 text-white/50" />
                  </div>
                )}
              </div>

              {/* Info */}
              <div className="p-3 sm:p-4">
                <h3 className="font-bold text-xs sm:text-sm mb-2 line-clamp-2 leading-tight">{video.title}</h3>
                <p className="text-[10px] sm:text-xs text-gray-500 dark:text-gray-400 mb-3 line-clamp-2">
                  {video.description || 'Không có mô tả'}
                </p>

                {/* Actions */}
                <div className="flex gap-2">
                  <button
                    onClick={() => handleEdit(video)}
                    className="flex-1 flex items-center justify-center gap-1 bg-blue-50 dark:bg-blue-900/20 text-blue-600 py-2 rounded-lg font-semibold text-[10px] sm:text-xs hover:bg-blue-100 transition-colors"
                  >
                    <Edit className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                    <span className="hidden sm:inline">Sửa</span>
                  </button>
                  <button
                    onClick={() => handleDelete(video.id)}
                    className="flex-1 flex items-center justify-center gap-1 bg-red-50 dark:bg-red-900/20 text-red-600 py-2 rounded-lg font-semibold text-[10px] sm:text-xs hover:bg-red-100 transition-colors"
                  >
                    <Trash2 className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                    <span className="hidden sm:inline">Xóa</span>
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {videos.length === 0 && (
          <div className="text-center py-16 sm:py-20">
            <Play className="w-12 h-12 sm:w-16 sm:h-16 text-gray-300 dark:text-gray-700 mx-auto mb-4" />
            <p className="text-sm sm:text-base text-gray-500 dark:text-gray-400">Chưa có video nào. Thêm video đầu tiên!</p>
          </div>
        )}
      </div>

      {/* Modal */}
      <AnimatePresence>
        {showModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={resetForm}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white dark:bg-gray-900 rounded-2xl p-4 sm:p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto mx-4"
            >
              <div className="flex items-center justify-between mb-4 sm:mb-6">
                <h2 className="text-xl sm:text-2xl font-bold">
                  {editingVideo ? 'Sửa Video' : 'Thêm Video Mới'}
                </h2>
                <button
                  onClick={resetForm}
                  className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-4">
                <div>
                  <label className="block text-sm font-semibold mb-2">
                    Tiêu Đề <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    className="w-full px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-[#ee2b8c] focus:border-transparent"
                    placeholder="Ví dụ: Review túi xách da thật"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">Mô Tả</label>
                  <textarea
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    rows="3"
                    className="w-full px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-[#ee2b8c] focus:border-transparent"
                    placeholder="Mô tả ngắn về video..."
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">
                    Link TikTok <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="url"
                    required
                    value={formData.url}
                    onChange={(e) => setFormData({ ...formData, url: e.target.value })}
                    className="w-full px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-[#ee2b8c] focus:border-transparent"
                    placeholder="https://www.tiktok.com/@username/video/..."
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">
                    Embed Code (Optional)
                  </label>
                  <textarea
                    value={formData.embedCode}
                    onChange={(e) => setFormData({ ...formData, embedCode: e.target.value })}
                    rows="4"
                    className="w-full px-3 sm:px-4 py-2.5 sm:py-3 text-xs sm:text-sm bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-[#ee2b8c] focus:border-transparent font-mono"
                    placeholder='<blockquote class="tiktok-embed">...</blockquote>'
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    💡 Lấy embed code từ TikTok: Share → Embed → Copy code
                  </p>
                </div>

                <div className="grid grid-cols-3 gap-2 sm:gap-4">
                  <div>
                    <label className="block text-xs sm:text-sm font-semibold mb-2">Likes</label>
                    <input
                      type="number"
                      value={formData.likes}
                      onChange={(e) => setFormData({ ...formData, likes: e.target.value })}
                      className="w-full px-2 sm:px-4 py-2 sm:py-3 text-sm bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-[#ee2b8c] focus:border-transparent"
                      placeholder="0"
                    />
                  </div>
                  <div>
                    <label className="block text-xs sm:text-sm font-semibold mb-2">Comments</label>
                    <input
                      type="number"
                      value={formData.comments}
                      onChange={(e) => setFormData({ ...formData, comments: e.target.value })}
                      className="w-full px-2 sm:px-4 py-2 sm:py-3 text-sm bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-[#ee2b8c] focus:border-transparent"
                      placeholder="0"
                    />
                  </div>
                  <div>
                    <label className="block text-xs sm:text-sm font-semibold mb-2">Shares</label>
                    <input
                      type="number"
                      value={formData.shares}
                      onChange={(e) => setFormData({ ...formData, shares: e.target.value })}
                      className="w-full px-2 sm:px-4 py-2 sm:py-3 text-sm bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-[#ee2b8c] focus:border-transparent"
                      placeholder="0"
                    />
                  </div>
                </div>

                <div className="flex gap-2 sm:gap-3 pt-2 sm:pt-4">
                  <button
                    type="button"
                    onClick={resetForm}
                    className="flex-1 px-4 sm:px-6 py-2.5 sm:py-3 text-sm sm:text-base border-2 border-gray-200 dark:border-gray-700 rounded-xl font-bold hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                  >
                    Hủy
                  </button>
                  <button
                    type="submit"
                    disabled={loading}
                    className="flex-1 bg-gradient-to-r from-[#ee2b8c] to-[#ff8eb2] text-white px-4 sm:px-6 py-2.5 sm:py-3 text-sm sm:text-base rounded-xl font-bold hover:shadow-lg hover:shadow-[#ee2b8c]/30 transition-all disabled:opacity-50"
                  >
                    {loading ? 'Đang lưu...' : editingVideo ? 'Cập Nhật' : 'Thêm Video'}
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </AdminLayout>
  )
}

export default TikTokAdmin
