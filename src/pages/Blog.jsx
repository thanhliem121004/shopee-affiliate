import { useState, useEffect } from 'react'
import { collection, getDocs } from 'firebase/firestore'
import { db } from '../firebase'
import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Calendar, ArrowRight, Sparkles } from 'lucide-react'

const Blog = () => {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const snapshot = await getDocs(collection(db, 'blogs'))
        const postsData = snapshot.docs
          .map(doc => ({ id: doc.id, ...doc.data() }))
          .sort((a, b) => (b.createdAt?.toMillis() || 0) - (a.createdAt?.toMillis() || 0))
        setPosts(postsData)
      } catch (error) {
        console.error('Error fetching posts:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchPosts()
  }, [])

  return (
    <>
      <Helmet>
        <title>Blog & Review - Minh Châu Collection</title>
        <meta name="description" content="Đánh giá và hướng dẫn sản phẩm, chia sẻ kinh nghiệm làm đẹp" />
      </Helmet>

      <div className="min-h-screen bg-[#f8f6f7] dark:bg-[#221019] py-12 sm:py-16 px-4">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12 sm:mb-16">
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-[#ee2b8c] text-xs sm:text-sm tracking-widest uppercase mb-2 sm:mb-3 font-bold"
            >
              Chia Sẻ & Trải Nghiệm
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3 sm:mb-4 dark:text-white"
            >
              Blog & Review
            </motion.h1>
            <div className="w-20 sm:w-24 h-1 bg-gradient-to-r from-[#ee2b8c] via-[#ff8eb2] to-[#ffbdad] mx-auto rounded-full mb-4" />
            <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed">
              Những đánh giá chân thực và chia sẻ kinh nghiệm về các sản phẩm trong bộ sưu tập
            </p>
          </div>

          {/* Posts Grid */}
          {loading ? (
            <div className="text-center py-16 sm:py-20">
              <div className="inline-block w-10 h-10 sm:w-12 sm:h-12 border-4 border-[#ee2b8c] border-t-transparent rounded-full animate-spin" />
              <p className="mt-4 text-sm sm:text-base text-gray-500 dark:text-gray-400">Đang tải bài viết...</p>
            </div>
          ) : posts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {posts.map((post, index) => (
                <motion.article
                  key={post.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="group bg-white dark:bg-gray-900/50 rounded-xl sm:rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl hover:shadow-[#ee2b8c]/20 transition-all duration-300 border border-gray-100 dark:border-gray-800 hover:border-[#ee2b8c]/30"
                >
                  <Link to={`/blog/${post.id}`}>
                    <div className="relative h-48 sm:h-56 overflow-hidden bg-gray-100 dark:bg-gray-800">
                      <motion.img
                        src={post.imageUrl || 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=800'}
                        alt={post.title}
                        className="w-full h-full object-cover"
                        loading="lazy"
                        whileHover={{ scale: 1.1 }}
                        transition={{ duration: 0.5 }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      
                      {post.category && (
                        <div className="absolute top-3 right-3 bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm text-[#ee2b8c] px-3 py-1.5 rounded-full text-xs font-bold shadow-lg">
                          {post.category}
                        </div>
                      )}
                    </div>
                    
                    <div className="p-5 sm:p-6">
                      <div className="flex items-center text-xs sm:text-sm text-gray-500 dark:text-gray-400 mb-3">
                        <Calendar className="w-3 h-3 sm:w-4 sm:h-4 mr-2 flex-shrink-0" />
                        <span>{post.createdAt?.toDate().toLocaleDateString('vi-VN')}</span>
                      </div>
                      
                      <h2 className="text-lg sm:text-xl font-bold mb-3 line-clamp-2 group-hover:text-[#ee2b8c] transition-colors dark:text-white leading-snug">
                        {post.title}
                      </h2>
                      
                      <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 mb-4 line-clamp-3 leading-relaxed">
                        {post.excerpt}
                      </p>
                      
                      <div className="flex items-center text-[#ee2b8c] font-bold text-xs sm:text-sm group-hover:gap-3 gap-2 transition-all">
                        <span>Đọc thêm</span>
                        <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </Link>
                </motion.article>
              ))}
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-16 sm:py-20"
            >
              <div className="text-5xl sm:text-6xl mb-4">📝</div>
              <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-400 mb-2">Chưa có bài viết nào</p>
              <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-500">Hãy quay lại sau nhé!</p>
            </motion.div>
          )}
        </div>
      </div>
    </>
  )
}

export default Blog
