import { useState, useEffect } from 'react'
import { collection, getDocs } from 'firebase/firestore'
import { db } from '../firebase'
import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import { Play, Heart, MessageCircle, Share2, ExternalLink, Sparkles } from 'lucide-react'

const TikTok = () => {
  const [videos, setVideos] = useState([])
  const [loading, setLoading] = useState(true)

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
      console.error('Error fetching TikTok videos:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <Helmet>
        <title>TikTok Clips - Minh Châu Collection</title>
        <meta name="description" content="Xem các video TikTok mới nhất của Minh Châu" />
      </Helmet>

      <div className="min-h-screen bg-[#f8f6f7] dark:bg-[#221019] py-8 sm:py-12 md:py-16 px-3 sm:px-4">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8 sm:mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 bg-gradient-to-r from-[#ee2b8c] to-[#ff8eb2] text-white px-4 sm:px-6 py-2 rounded-full mb-3 sm:mb-4 font-bold text-xs sm:text-sm"
            >
              <Play className="w-3 h-3 sm:w-4 sm:h-4" />
              TikTok Clips
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3 sm:mb-4 dark:text-white px-4"
            >
              Video Review & Unboxing
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-sm sm:text-base text-gray-600 dark:text-gray-400 max-w-2xl mx-auto px-4"
            >
              Cùng Minh Châu unboxing và review các sản phẩm hot nhất trên TikTok! 🎥✨
            </motion.p>
          </div>

          {/* Videos Grid */}
          {loading ? (
            <div className="text-center py-16 sm:py-20">
              <div className="inline-block w-10 h-10 sm:w-12 sm:h-12 border-4 border-[#ee2b8c] border-t-transparent rounded-full animate-spin" />
              <p className="mt-4 text-sm sm:text-base text-gray-500 dark:text-gray-400">Đang tải videos...</p>
            </div>
          ) : videos.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
              {videos.map((video, index) => (
                <motion.div
                  key={video.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="group"
                >
                  <div className="bg-white dark:bg-gray-900/50 rounded-xl sm:rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl hover:shadow-[#ee2b8c]/20 transition-all duration-300 border border-gray-100 dark:border-gray-800">
                    {/* Video Embed */}
                    <div className="relative aspect-[9/16] bg-black">
                      {video.embedCode ? (
                        <div 
                          className="w-full h-full [&>blockquote]:w-full [&>blockquote]:h-full [&>blockquote]:m-0"
                          dangerouslySetInnerHTML={{ __html: video.embedCode }}
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <a
                            href={video.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex flex-col items-center gap-2 sm:gap-3 text-white hover:text-[#ee2b8c] transition-colors"
                          >
                            <Play className="w-12 h-12 sm:w-16 sm:h-16" />
                            <span className="text-xs sm:text-sm font-semibold">Xem trên TikTok</span>
                          </a>
                        </div>
                      )}
                    </div>

                    {/* Video Info */}
                    <div className="p-3 sm:p-4">
                      <h3 className="font-bold text-xs sm:text-sm mb-2 line-clamp-2 dark:text-white group-hover:text-[#ee2b8c] transition-colors leading-tight">
                        {video.title}
                      </h3>
                      
                      {video.description && (
                        <p className="text-[10px] sm:text-xs text-gray-600 dark:text-gray-400 mb-2 sm:mb-3 line-clamp-2 leading-relaxed">
                          {video.description}
                        </p>
                      )}

                      {/* Stats */}
                      {(video.likes || video.comments || video.shares) && (
                        <div className="flex items-center gap-2 sm:gap-4 text-[10px] sm:text-xs text-gray-500 dark:text-gray-400 mb-2 sm:mb-3">
                          {video.likes && (
                            <div className="flex items-center gap-1">
                              <Heart className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                              <span>{video.likes > 1000 ? `${(video.likes/1000).toFixed(1)}k` : video.likes}</span>
                            </div>
                          )}
                          {video.comments && (
                            <div className="flex items-center gap-1">
                              <MessageCircle className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                              <span>{video.comments > 1000 ? `${(video.comments/1000).toFixed(1)}k` : video.comments}</span>
                            </div>
                          )}
                          {video.shares && (
                            <div className="flex items-center gap-1">
                              <Share2 className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                              <span>{video.shares > 1000 ? `${(video.shares/1000).toFixed(1)}k` : video.shares}</span>
                            </div>
                          )}
                        </div>
                      )}

                      {/* View on TikTok Button */}
                      <a
                        href={video.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-1.5 sm:gap-2 w-full bg-gradient-to-r from-[#ee2b8c] to-[#ff8eb2] text-white py-2 sm:py-2.5 rounded-lg font-semibold text-[10px] sm:text-xs hover:shadow-lg hover:shadow-[#ee2b8c]/30 transition-all active:scale-95"
                      >
                        <ExternalLink className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                        Xem trên TikTok
                      </a>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16 sm:py-20">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="max-w-md mx-auto px-4"
              >
                <div className="w-20 h-20 sm:w-24 sm:h-24 bg-gradient-to-r from-[#ee2b8c] to-[#ff8eb2] rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6">
                  <Play className="w-10 h-10 sm:w-12 sm:h-12 text-white" />
                </div>
                <h3 className="text-lg sm:text-xl font-bold mb-2 dark:text-white">Chưa có video nào</h3>
                <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 mb-4 sm:mb-6">
                  Các video TikTok sẽ được cập nhật sớm nhất!
                </p>
                <a
                  href="https://tiktok.com/@minhchau"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-gradient-to-r from-[#ee2b8c] to-[#ff8eb2] text-white px-5 sm:px-6 py-2.5 sm:py-3 rounded-full font-bold text-sm hover:shadow-lg hover:shadow-[#ee2b8c]/30 transition-all"
                >
                  <Sparkles className="w-4 h-4" />
                  Theo dõi trên TikTok
                </a>
              </motion.div>
            </div>
          )}
        </div>
      </div>
    </>
  )
}

export default TikTok
