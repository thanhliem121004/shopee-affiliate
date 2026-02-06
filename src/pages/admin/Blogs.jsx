import { useState, useEffect } from 'react'
import { collection, getDocs, addDoc, updateDoc, deleteDoc, doc } from 'firebase/firestore'
import { db } from '../../firebase'
import AdminLayout from '../../components/AdminLayout'
import { Plus, Edit, Trash2, X, Upload, Search } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { Helmet } from 'react-helmet-async'

const Blogs = () => {
  const [blogs, setBlogs] = useState([])
  const [showModal, setShowModal] = useState(false)
  const [editingBlog, setEditingBlog] = useState(null)
  const [loading, setLoading] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [formData, setFormData] = useState({
    title: '',
    excerpt: '',
    content: '',
    imageUrl: ''
  })
  const [imageFile, setImageFile] = useState(null)
  const [uploadProgress, setUploadProgress] = useState(0)

  useEffect(() => {
    fetchBlogs()
  }, [])

  const fetchBlogs = async () => {
    try {
      const snapshot = await getDocs(collection(db, 'blogs'))
      const blogsData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }))
      setBlogs(blogsData)
    } catch (error) {
      console.error('Error fetching blogs:', error)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      let imageUrl = formData.imageUrl || ''

      if (imageFile) {
        try {
          setUploadProgress(30)
          const cloudinaryData = new FormData()
          cloudinaryData.append('file', imageFile)
          cloudinaryData.append('upload_preset', import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET || 'ml_default')
          
          setUploadProgress(60)
          const cloudinaryResponse = await fetch(
            `https://api.cloudinary.com/v1_1/${import.meta.env.VITE_CLOUDINARY_CLOUD_NAME}/image/upload`,
            { method: 'POST', body: cloudinaryData }
          )
          
          if (!cloudinaryResponse.ok) {
            const errorData = await cloudinaryResponse.json()
            console.error('Cloudinary error:', errorData)
            throw new Error(`Cloudinary: ${errorData.error?.message || 'Upload failed'}`)
          }
          
          const cloudinaryResult = await cloudinaryResponse.json()
          imageUrl = cloudinaryResult.secure_url
          setUploadProgress(100)
        } catch (uploadError) {
          console.error('Upload error:', uploadError)
          alert(`❌ Lỗi upload hình: ${uploadError.message}\n\n💡 Hướng dẫn fix:\n1. Vào https://cloudinary.com/console\n2. Settings > Upload > Upload presets\n3. Tạo preset "Unsigned"\n4. Cập nhật VITE_CLOUDINARY_UPLOAD_PRESET trong .env`)
          setLoading(false)
          setUploadProgress(0)
          return
        }
      }

      // Validate imageUrl
      if (!imageUrl) {
        alert('⚠️ Vui lòng upload hình ảnh cho bài viết!')
        setLoading(false)
        return
      }

      const blogData = {
        title: formData.title,
        excerpt: formData.excerpt,
        content: formData.content,
        category: formData.category,
        tags: formData.tags,
        published: formData.published,
        imageUrl: imageUrl,
        updatedAt: new Date()
      }

      if (editingBlog) {
        // When editing, don't update createdAt
        await updateDoc(doc(db, 'blogs', editingBlog.id), blogData)
        alert('✅ Đã cập nhật bài viết!')
      } else {
        // When creating, add createdAt
        blogData.createdAt = new Date()
        await addDoc(collection(db, 'blogs'), blogData)
        alert('✅ Đã thêm bài viết mới!')
      }

      fetchBlogs()
      resetForm()
    } catch (error) {
      console.error('Error saving blog:', error)
      alert('❌ Lỗi: ' + error.message)
    } finally {
      setLoading(false)
      setUploadProgress(0)
    }
  }

  const handleDelete = async (id) => {
    if (window.confirm('Bạn có chắc muốn xóa bài viết này?')) {
      try {
        await deleteDoc(doc(db, 'blogs', id))
        fetchBlogs()
      } catch (error) {
        console.error('Error deleting blog:', error)
      }
    }
  }

  const handleEdit = (blog) => {
    setEditingBlog(blog)
    setFormData({
      title: blog.title,
      excerpt: blog.excerpt,
      content: blog.content,
      imageUrl: blog.imageUrl
    })
    setShowModal(true)
  }

  const resetForm = () => {
    setFormData({
      title: '',
      excerpt: '',
      content: '',
      imageUrl: ''
    })
    setImageFile(null)
    setEditingBlog(null)
    setShowModal(false)
  }

  const filteredBlogs = blogs.filter(blog =>
    blog.title.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <AdminLayout>
      <Helmet>
        <title>Quản Lý Blog - Admin</title>
      </Helmet>

      <div className="space-y-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
        >
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">Quản Lý Blog</h1>
            <p className="text-sm sm:text-base text-gray-500 dark:text-gray-400 mt-1">
              Tổng cộng {blogs.length} bài viết
            </p>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowModal(true)}
            className="w-full sm:w-auto bg-[#ee2b8c] hover:bg-[#ee2b8c]/90 text-white px-6 py-3 rounded-xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-[#ee2b8c]/25"
          >
            <Plus className="w-5 h-5" />
            <span className="whitespace-nowrap">Viết Bài Mới</span>
          </motion.button>
        </motion.div>

        {/* Search */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white dark:bg-gray-900/10 p-4 sm:p-6 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm"
        >
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Tìm kiếm..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 text-sm sm:text-base bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-[#ee2b8c] focus:border-transparent"
            />
          </div>
        </motion.div>

        {/* Blogs List */}
        <div className="space-y-4">
          <AnimatePresence>
            {filteredBlogs.map((blog, index) => (
              <motion.div
                key={blog.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ delay: index * 0.05 }}
                className="bg-white dark:bg-gray-900/10 rounded-2xl border border-gray-100 dark:border-gray-800 overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 group"
              >
                <div className="flex flex-col md:flex-row">
                  <div className="md:w-64 h-48 md:h-auto relative overflow-hidden">
                    <img
                      src={blog.imageUrl || 'https://via.placeholder.com/400x300'}
                      alt={blog.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  
                  <div className="flex-1 p-4 sm:p-6">
                    <h3 className="font-bold text-base sm:text-xl mb-2 group-hover:text-[#ee2b8c] transition-colors">
                      {blog.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 mb-4 line-clamp-2">
                      {blog.excerpt}
                    </p>
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                      <span className="text-xs text-gray-500">
                        {blog.createdAt?.toDate().toLocaleDateString('vi-VN')}
                      </span>
                      <div className="flex gap-2 w-full sm:w-auto">
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => handleEdit(blog)}
                          className="flex-1 sm:flex-none bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 px-4 py-2.5 sm:py-2 rounded-lg text-sm font-semibold flex items-center justify-center gap-1.5 hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-colors min-h-[44px] sm:min-h-0"
                        >
                          <Edit className="w-4 h-4" />
                          <span>Sửa</span>
                        </motion.button>
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => handleDelete(blog.id)}
                          className="flex-1 sm:flex-none bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 px-4 py-2.5 sm:py-2 rounded-lg text-sm font-semibold flex items-center justify-center gap-1.5 hover:bg-red-100 dark:hover:bg-red-900/30 transition-colors min-h-[44px] sm:min-h-0"
                        >
                          <Trash2 className="w-4 h-4" />
                          <span>Xóa</span>
                        </motion.button>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {filteredBlogs.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <div className="text-6xl mb-4">📝</div>
            <p className="text-gray-500 text-lg">Chưa có bài viết nào</p>
          </motion.div>
        )}
      </div>

      {/* Modal */}
      <AnimatePresence>
        {showModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-end sm:items-center justify-center z-50 p-0 sm:p-4"
            onClick={resetForm}
          >
            <motion.div
              initial={{ y: "100%", opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: "100%", opacity: 0 }}
              transition={{ type: "spring", damping: 25 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white dark:bg-gray-900 rounded-t-3xl sm:rounded-3xl shadow-2xl max-w-3xl w-full max-h-[95vh] sm:max-h-[90vh] overflow-y-auto"
            >
              <div className="sticky top-0 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 p-4 sm:p-6 flex items-center justify-between z-10">
                <h2 className="text-xl sm:text-2xl font-bold">
                  {editingBlog ? 'Sửa Bài Viết' : 'Viết Bài Mới'}
                </h2>
                <button
                  onClick={resetForm}
                  className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="p-4 sm:p-6 space-y-4 sm:space-y-5">
                <div>
                  <label className="block text-xs sm:text-sm font-semibold mb-2">Tiêu Đề</label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    required
                    className="w-full px-4 py-3 text-sm sm:text-base bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-[#ee2b8c] focus:border-transparent"
                    placeholder="Nhập tiêu đề bài viết..."
                  />
                </div>

                <div>
                  <label className="block text-xs sm:text-sm font-semibold mb-2">Tóm Tắt</label>
                  <textarea
                    value={formData.excerpt}
                    onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })}
                    required
                    rows="2"
                    className="w-full px-4 py-3 text-sm sm:text-base bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-[#ee2b8c] focus:border-transparent"
                    placeholder="Tóm tắt ngắn gọn..."
                  />
                </div>

                <div>
                  <label className="block text-xs sm:text-sm font-semibold mb-2">Nội Dung</label>
                  <textarea
                    value={formData.content}
                    onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                    required
                    rows="10"
                    className="w-full px-4 py-3 text-sm sm:text-base bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-[#ee2b8c] focus:border-transparent font-mono"
                    placeholder="Nội dung bài viết (hỗ trợ HTML)..."
                  />
                </div>

                <div>
                  <label className="block text-xs sm:text-sm font-semibold mb-2">Hình Ảnh</label>
                  <div className="flex items-center gap-4">
                    <label className="flex-1 cursor-pointer">
                      <div className="flex items-center justify-center gap-2 px-4 py-3 bg-gray-50 dark:bg-gray-800 border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-xl hover:border-[#ee2b8c] transition-colors min-h-[44px]">
                        <Upload className="w-5 h-5 flex-shrink-0" />
                        <span className="text-xs sm:text-sm font-medium truncate">
                          {imageFile ? imageFile.name : 'Chọn ảnh...'}
                        </span>
                      </div>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => setImageFile(e.target.files[0])}
                        className="hidden"
                      />
                    </label>
                  </div>
                  {uploadProgress > 0 && uploadProgress < 100 && (
                    <div className="mt-2">
                      <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${uploadProgress}%` }}
                          className="h-full bg-gradient-to-r from-[#ee2b8c] to-[#ff8eb2]"
                        />
                      </div>
                    </div>
                  )}
                </div>

                <div className="flex gap-3 pt-4">
                  <button
                    type="button"
                    onClick={resetForm}
                    className="flex-1 px-4 sm:px-6 py-3 text-sm sm:text-base bg-gray-100 dark:bg-gray-800 rounded-xl font-semibold hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors min-h-[44px]"
                  >
                    Hủy
                  </button>
                  <button
                    type="submit"
                    disabled={loading}
                    className="flex-1 px-4 sm:px-6 py-3 text-sm sm:text-base bg-[#ee2b8c] text-white rounded-xl font-semibold hover:bg-[#ee2b8c]/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed min-h-[44px]"
                  >
                    {loading ? 'Đang lưu...' : editingBlog ? 'Cập Nhật' : 'Đăng Bài'}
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

export default Blogs
