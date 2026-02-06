import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { doc, getDoc } from 'firebase/firestore'
import { db } from '../firebase'
import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import { Calendar, ArrowLeft, Clock, Tag } from 'lucide-react'

const BlogPost = () => {
  const { id } = useParams()
  const [post, setPost] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchPost = async () => {
      try {
        const docRef = doc(db, 'blogs', id)
        const docSnap = await getDoc(docRef)
        if (docSnap.exists()) {
          setPost({ id: docSnap.id, ...docSnap.data() })
        }
      } catch (error) {
        console.error('Error fetching post:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchPost()
  }, [id])

  if (loading) {
    return (
      <div className="min-h-screen bg-[#f8f6f7] dark:bg-[#221019] flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block w-12 h-12 border-4 border-[#ee2b8c] border-t-transparent rounded-full animate-spin mb-4" />
          <p className="text-gray-500 dark:text-gray-400">Đang tải bài viết...</p>
        </div>
      </div>
    )
  }

  if (!post) {
    return (
      <div className="min-h-screen bg-[#f8f6f7] dark:bg-[#221019] flex items-center justify-center px-4">
        <div className="text-center">
          <div className="text-6xl mb-4">😢</div>
          <p className="text-xl text-gray-600 dark:text-gray-400 mb-6">Không tìm thấy bài viết</p>
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-[#ee2b8c] to-[#ff8eb2] text-white px-6 py-3 rounded-full font-bold hover:shadow-lg hover:shadow-[#ee2b8c]/30 transition-all"
          >
            <ArrowLeft className="w-4 h-4" />
            Quay lại Blog
          </Link>
        </div>
      </div>
    )
  }

  return (
    <>
      <Helmet>
        <title>{post.title} - Minh Châu Collection</title>
        <meta name="description" content={post.excerpt} />
      </Helmet>

      <article className="min-h-screen bg-[#f8f6f7] dark:bg-[#221019] py-8 sm:py-12 px-4">
        <div className="max-w-4xl mx-auto">
          {/* Back Button */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 text-[#ee2b8c] hover:text-[#ff8eb2] mb-6 sm:mb-8 transition-colors font-semibold text-sm sm:text-base group"
            >
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
              Quay lại Blog
            </Link>
          </motion.div>

          {/* Featured Image */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="relative h-64 sm:h-96 rounded-xl sm:rounded-2xl overflow-hidden mb-6 sm:mb-8 shadow-2xl"
          >
            <img
              src={post.imageUrl || 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=1200'}
              alt={post.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          </motion.div>

          {/* Meta Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex flex-wrap items-center gap-4 sm:gap-6 text-xs sm:text-sm text-gray-600 dark:text-gray-400 mb-6 sm:mb-8"
          >
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-[#ee2b8c]" />
              <span>{post.createdAt?.toDate().toLocaleDateString('vi-VN', { 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}</span>
            </div>
            
            {post.category && (
              <div className="flex items-center gap-2">
                <Tag className="w-4 h-4 text-[#ee2b8c]" />
                <span className="bg-[#ee2b8c]/10 text-[#ee2b8c] px-3 py-1 rounded-full font-semibold">
                  {post.category}
                </span>
              </div>
            )}
          </motion.div>

          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6 dark:text-white leading-tight"
          >
            {post.title}
          </motion.h1>

          {/* Excerpt */}
          {post.excerpt && (
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-lg sm:text-xl text-gray-600 dark:text-gray-400 mb-8 sm:mb-12 leading-relaxed font-light italic border-l-4 border-[#ee2b8c] pl-4 sm:pl-6"
            >
              {post.excerpt}
            </motion.p>
          )}

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="prose prose-sm sm:prose-base lg:prose-lg dark:prose-invert max-w-none
              prose-headings:text-[#ee2b8c] prose-headings:font-bold
              prose-a:text-[#ee2b8c] prose-a:no-underline hover:prose-a:underline
              prose-strong:text-[#ee2b8c]
              prose-img:rounded-xl prose-img:shadow-lg
              prose-p:leading-relaxed prose-p:text-gray-700 dark:prose-p:text-gray-300
              prose-li:text-gray-700 dark:prose-li:text-gray-300"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />

          {/* Back to Blog CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="mt-12 sm:mt-16 pt-8 sm:pt-12 border-t border-gray-200 dark:border-gray-800 text-center"
          >
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-[#ee2b8c] to-[#ff8eb2] text-white px-6 sm:px-8 py-3 sm:py-4 rounded-full font-bold text-sm sm:text-base hover:shadow-lg hover:shadow-[#ee2b8c]/30 transition-all hover:scale-105"
            >
              <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5" />
              Xem Thêm Bài Viết Khác
            </Link>
          </motion.div>
        </div>
      </article>
    </>
  )
}

export default BlogPost
