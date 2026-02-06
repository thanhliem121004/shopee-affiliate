import { useState, useEffect } from 'react'
import { collection, getDocs, addDoc, updateDoc, deleteDoc, doc } from 'firebase/firestore'
import { db } from '../../firebase'
import AdminLayout from '../../components/AdminLayout'
import { Plus, Edit, Trash2, X, Upload, Search, Filter } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { Helmet } from 'react-helmet-async'

const Products = () => {
  const [products, setProducts] = useState([])
  const [showModal, setShowModal] = useState(false)
  const [editingProduct, setEditingProduct] = useState(null)
  const [loading, setLoading] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterCategory, setFilterCategory] = useState('all')
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    price: '',
    category: '',
    affiliateUrl: '',
    featured: false,
    imageUrl: ''
  })
  const [imageFile, setImageFile] = useState(null)
  const [uploadProgress, setUploadProgress] = useState(0)

  useEffect(() => {
    fetchProducts()
  }, [])

  const fetchProducts = async () => {
    try {
      const snapshot = await getDocs(collection(db, 'products'))
      const productsData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }))
      setProducts(productsData)
    } catch (error) {
      console.error('Error fetching products:', error)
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
        alert('⚠️ Vui lòng upload hình ảnh sản phẩm!')
        setLoading(false)
        return
      }

      const productData = {
        title: formData.title,
        description: formData.description,
        price: parseFloat(formData.price) || 0,
        originalPrice: parseFloat(formData.originalPrice) || 0,
        category: formData.category,
        affiliateUrl: formData.affiliateUrl,
        featured: formData.featured,
        imageUrl: imageUrl,
        updatedAt: new Date()
      }

      if (editingProduct) {
        // When editing, don't update createdAt
        await updateDoc(doc(db, 'products', editingProduct.id), productData)
        alert('✅ Đã cập nhật sản phẩm!')
      } else {
        // When creating, add createdAt
        productData.createdAt = new Date()
        await addDoc(collection(db, 'products'), productData)
        alert('✅ Đã thêm sản phẩm mới!')
      }

      fetchProducts()
      resetForm()
    } catch (error) {
      console.error('Error saving product:', error)
      alert('❌ Lỗi: ' + error.message)
    } finally {
      setLoading(false)
      setUploadProgress(0)
    }
  }

  const handleDelete = async (id) => {
    if (window.confirm('Bạn có chắc muốn xóa sản phẩm này?')) {
      try {
        await deleteDoc(doc(db, 'products', id))
        fetchProducts()
      } catch (error) {
        console.error('Error deleting product:', error)
      }
    }
  }

  const handleEdit = (product) => {
    setEditingProduct(product)
    setFormData({
      title: product.title,
      description: product.description,
      price: product.price,
      category: product.category,
      affiliateUrl: product.affiliateUrl,
      featured: product.featured,
      imageUrl: product.imageUrl
    })
    setShowModal(true)
  }

  const resetForm = () => {
    setFormData({
      title: '',
      description: '',
      price: '',
      category: '',
      affiliateUrl: '',
      featured: false,
      imageUrl: ''
    })
    setImageFile(null)
    setEditingProduct(null)
    setShowModal(false)
  }

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.title.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = filterCategory === 'all' || product.category === filterCategory
    return matchesSearch && matchesCategory
  })

  const categories = [...new Set(products.map(p => p.category))].filter(Boolean)

  return (
    <AdminLayout>
      <Helmet>
        <title>Quản Lý Sản Phẩm - Admin</title>
      </Helmet>

      <div className="space-y-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
        >
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">Quản Lý Sản Phẩm</h1>
            <p className="text-sm sm:text-base text-gray-500 dark:text-gray-400 mt-1">
              Tổng cộng {products.length} sản phẩm
            </p>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowModal(true)}
            className="w-full sm:w-auto bg-[#ee2b8c] hover:bg-[#ee2b8c]/90 text-white px-6 py-3 rounded-xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-[#ee2b8c]/25"
          >
            <Plus className="w-5 h-5" />
            <span className="whitespace-nowrap">Thêm Sản Phẩm</span>
          </motion.button>
        </motion.div>

        {/* Search & Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white dark:bg-gray-900/10 p-4 sm:p-6 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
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
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <select
                value={filterCategory}
                onChange={(e) => setFilterCategory(e.target.value)}
                className="w-full pl-10 pr-4 py-3 text-sm sm:text-base bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-[#ee2b8c] focus:border-transparent"
              >
                <option value="all">Tất cả danh mục</option>
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>
          </div>
        </motion.div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          <AnimatePresence>
            {filteredProducts.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ delay: index * 0.05 }}
                className="bg-white dark:bg-gray-900/10 rounded-2xl border border-gray-100 dark:border-gray-800 overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 group"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={product.imageUrl || 'https://via.placeholder.com/400x300'}
                    alt={product.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  {product.featured && (
                    <div className="absolute top-3 right-3 bg-[#ee2b8c] text-white px-3 py-1 rounded-full text-xs font-bold">
                      ⭐ Nổi Bật
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                
                <div className="p-4 sm:p-5">
                  <h3 className="font-bold text-base sm:text-lg mb-2 line-clamp-2 group-hover:text-[#ee2b8c] transition-colors">
                    {product.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 mb-3 line-clamp-2">
                    {product.description}
                  </p>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xl sm:text-2xl font-bold text-[#ee2b8c]">
                      {product.price?.toLocaleString('vi-VN')}đ
                    </span>
                    <span className="text-[10px] sm:text-xs bg-[#d4a3a3]/10 text-[#d4a3a3] px-2 sm:px-3 py-1 rounded-full font-semibold">
                      {product.category}
                    </span>
                  </div>
                  
                  <div className="flex gap-2">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleEdit(product)}
                      className="flex-1 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 py-2.5 sm:py-2 rounded-lg text-sm font-semibold flex items-center justify-center gap-1.5 hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-colors min-h-[44px] sm:min-h-0"
                    >
                      <Edit className="w-4 h-4" />
                      <span>Sửa</span>
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleDelete(product.id)}
                      className="flex-1 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 py-2.5 sm:py-2 rounded-lg text-sm font-semibold flex items-center justify-center gap-1.5 hover:bg-red-100 dark:hover:bg-red-900/30 transition-colors min-h-[44px] sm:min-h-0"
                    >
                      <Trash2 className="w-4 h-4" />
                      <span>Xóa</span>
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {filteredProducts.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <div className="text-6xl mb-4">📦</div>
            <p className="text-gray-500 text-lg">Không tìm thấy sản phẩm nào</p>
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
              className="bg-white dark:bg-gray-900 rounded-t-3xl sm:rounded-3xl shadow-2xl max-w-2xl w-full max-h-[95vh] sm:max-h-[90vh] overflow-y-auto"
            >
              <div className="sticky top-0 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 p-4 sm:p-6 flex items-center justify-between z-10">
                <h2 className="text-xl sm:text-2xl font-bold">
                  {editingProduct ? 'Sửa Sản Phẩm' : 'Thêm Sản Phẩm Mới'}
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
                  <label className="block text-xs sm:text-sm font-semibold mb-2">Tên Sản Phẩm</label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    required
                    className="w-full px-4 py-3 text-sm sm:text-base bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-[#ee2b8c] focus:border-transparent"
                    placeholder="Nhập tên sản phẩm..."
                  />
                </div>

                <div>
                  <label className="block text-xs sm:text-sm font-semibold mb-2">Mô Tả</label>
                  <textarea
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    required
                    rows="3"
                    className="w-full px-4 py-3 text-sm sm:text-base bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-[#ee2b8c] focus:border-transparent"
                    placeholder="Mô tả sản phẩm..."
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs sm:text-sm font-semibold mb-2">Giá (VNĐ)</label>
                    <input
                      type="number"
                      value={formData.price}
                      onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                      required
                      className="w-full px-4 py-3 text-sm sm:text-base bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-[#ee2b8c] focus:border-transparent"
                      placeholder="0"
                    />
                  </div>

                  <div>
                    <label className="block text-xs sm:text-sm font-semibold mb-2">Danh Mục</label>
                    <input
                      type="text"
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      required
                      className="w-full px-4 py-3 text-sm sm:text-base bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-[#ee2b8c] focus:border-transparent"
                      placeholder="Thời trang, Làm đẹp..."
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs sm:text-sm font-semibold mb-2">Link Affiliate Shopee</label>
                  <input
                    type="url"
                    value={formData.affiliateUrl}
                    onChange={(e) => setFormData({ ...formData, affiliateUrl: e.target.value })}
                    required
                    className="w-full px-4 py-3 text-sm sm:text-base bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-[#ee2b8c] focus:border-transparent"
                    placeholder="https://shopee.vn/..."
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

                <div className="flex items-center gap-3 p-4 bg-gray-50 dark:bg-gray-800 rounded-xl min-h-[44px]">
                  <input
                    type="checkbox"
                    id="featured"
                    checked={formData.featured}
                    onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
                    className="w-5 h-5 text-[#ee2b8c] rounded focus:ring-[#ee2b8c] flex-shrink-0"
                  />
                  <label htmlFor="featured" className="text-xs sm:text-sm font-semibold cursor-pointer">
                    ⭐ Đánh dấu là sản phẩm nổi bật
                  </label>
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
                    {loading ? 'Đang lưu...' : editingProduct ? 'Cập Nhật' : 'Thêm Mới'}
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

export default Products
