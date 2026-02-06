import { useState, useEffect } from 'react'
import { collection, getDocs, query, orderBy } from 'firebase/firestore'
import { db } from '../firebase'
import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import ProductCard from '../components/ProductCard'
import { Search, Filter } from 'lucide-react'

const Products = () => {
  const [products, setProducts] = useState([])
  const [filteredProducts, setFilteredProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [categories, setCategories] = useState([])

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const q = query(collection(db, 'products'), orderBy('createdAt', 'desc'))
        const snapshot = await getDocs(q)
        const productsData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }))
        setProducts(productsData)
        setFilteredProducts(productsData)

        const uniqueCategories = [...new Set(productsData.map(p => p.category).filter(Boolean))]
        setCategories(uniqueCategories)
      } catch (error) {
        console.error('Error fetching products:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchProducts()
  }, [])

  useEffect(() => {
    let filtered = products

    if (searchTerm) {
      filtered = filtered.filter(p =>
        p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.description.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    if (selectedCategory !== 'all') {
      filtered = filtered.filter(p => p.category === selectedCategory)
    }

    setFilteredProducts(filtered)
  }, [searchTerm, selectedCategory, products])

  return (
    <>
      <Helmet>
        <title>Sản Phẩm - Shopee Elite</title>
        <meta name="description" content="Danh sách tất cả sản phẩm chất lượng cao" />
      </Helmet>

      <div className="min-h-screen bg-[#f8f6f7] dark:bg-[#221019] py-12 sm:py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-8 sm:mb-12">
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-[#ee2b8c] text-xs sm:text-sm tracking-widest uppercase mb-2 sm:mb-3 font-bold"
            >
              Bộ Sưu Tập Của Minh Châu
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3 sm:mb-4 dark:text-white"
            >
              Khám Phá Sản Phẩm
            </motion.h1>
            <div className="w-20 sm:w-24 h-1 bg-gradient-to-r from-[#ee2b8c] via-[#ff8eb2] to-[#ffbdad] mx-auto rounded-full" />
          </div>

          {/* Filters */}
          <div className="mb-6 sm:mb-8 space-y-3 sm:space-y-4">
            <div className="relative">
              <Search className="absolute left-3 sm:left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4 sm:w-5 sm:h-5" />
              <input
                type="text"
                placeholder="Tìm kiếm sản phẩm yêu thích..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 sm:pl-12 pr-4 py-3 sm:py-4 text-sm sm:text-base rounded-xl sm:rounded-2xl border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 focus:ring-2 focus:ring-[#ee2b8c] focus:border-[#ee2b8c] transition-all shadow-sm hover:shadow-md"
              />
            </div>

            <div className="flex items-center gap-2 sm:gap-3 overflow-x-auto pb-2 scrollbar-hide -mx-4 px-4 sm:mx-0 sm:px-0">
              <Filter className="w-4 h-4 sm:w-5 sm:h-5 text-gray-600 dark:text-gray-400 flex-shrink-0" />
              <button
                onClick={() => setSelectedCategory('all')}
                className={`px-4 sm:px-6 py-2 sm:py-2.5 rounded-full whitespace-nowrap transition-all duration-300 font-semibold text-xs sm:text-sm ${
                  selectedCategory === 'all'
                    ? 'bg-gradient-to-r from-[#ee2b8c] to-[#ff8eb2] text-white shadow-lg shadow-[#ee2b8c]/30'
                    : 'bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 hover:shadow-md border border-gray-200 dark:border-gray-700'
                }`}
              >
                Tất Cả
              </button>
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 sm:px-6 py-2 sm:py-2.5 rounded-full whitespace-nowrap transition-all duration-300 font-semibold text-xs sm:text-sm ${
                    selectedCategory === cat
                      ? 'bg-gradient-to-r from-[#ee2b8c] to-[#ff8eb2] text-white shadow-lg shadow-[#ee2b8c]/30'
                      : 'bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 hover:shadow-md border border-gray-200 dark:border-gray-700'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Products Grid */}
          {loading ? (
            <div className="text-center py-16 sm:py-20">
              <div className="inline-block w-10 h-10 sm:w-12 sm:h-12 border-4 border-[#ee2b8c] border-t-transparent rounded-full animate-spin" />
              <p className="mt-4 text-sm sm:text-base text-gray-500 dark:text-gray-400">Đang tải sản phẩm...</p>
            </div>
          ) : filteredProducts.length > 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6"
            >
              {filteredProducts.map((product, index) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <div className="text-center py-16 sm:py-20">
              <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-400 mb-2">Không tìm thấy sản phẩm nào</p>
              <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-500">Thử tìm kiếm với từ khóa khác nhé!</p>
            </div>
          )}
        </div>
      </div>
    </>
  )
}

export default Products
