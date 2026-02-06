import { motion } from 'framer-motion'
import { ExternalLink, Tag } from 'lucide-react'
import { logEvent } from 'firebase/analytics'
import { analytics } from '../firebase'

const ProductCard = ({ product }) => {
  const handleClick = () => {
    if (analytics) {
      logEvent(analytics, 'product_click', {
        product_id: product.id,
        product_name: product.title
      })
    }
  }

  return (
    <motion.div
      whileHover={{ y: -8, scale: 1.02 }}
      transition={{ duration: 0.3 }}
      className="group bg-white dark:bg-gray-900/50 rounded-xl sm:rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl hover:shadow-[#ee2b8c]/20 transition-all duration-300 border border-gray-100 dark:border-gray-800 hover:border-[#ee2b8c]/30"
    >
      <div className="relative h-56 sm:h-72 overflow-hidden bg-gray-100 dark:bg-gray-800">
        <motion.img
          src={product.imageUrl || 'https://via.placeholder.com/400x400?text=Product'}
          alt={product.title}
          className="w-full h-full object-cover"
          loading="lazy"
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.5 }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        {product.category && (
          <div className="absolute top-2 sm:top-3 right-2 sm:right-3 bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm text-[#ee2b8c] px-2 sm:px-3 py-1 sm:py-1.5 rounded-full text-[10px] sm:text-xs font-bold shadow-lg">
            {product.category}
          </div>
        )}
        
        {product.featured && (
          <div className="absolute top-2 sm:top-3 left-2 sm:left-3 bg-gradient-to-r from-[#ee2b8c] to-[#ff8eb2] text-white px-2 sm:px-3 py-1 sm:py-1.5 rounded-full text-[10px] sm:text-xs font-bold shadow-lg flex items-center gap-1">
            <span>⭐</span>
            <span>HOT</span>
          </div>
        )}
      </div>

      <div className="p-4 sm:p-5">
        <h3 className="text-base sm:text-lg font-bold mb-2 line-clamp-2 group-hover:text-[#ee2b8c] transition-colors dark:text-white">
          {product.title}
        </h3>
        <p className="text-gray-600 dark:text-gray-400 text-xs sm:text-sm mb-3 sm:mb-4 line-clamp-2 leading-relaxed">
          {product.description}
        </p>

        <div className="flex items-baseline gap-2 mb-3 sm:mb-4">
          <span className="text-xl sm:text-2xl font-bold text-[#ee2b8c]">
            {product.price?.toLocaleString('vi-VN')}đ
          </span>
          {product.originalPrice && product.originalPrice > product.price && (
            <span className="text-xs sm:text-sm text-gray-400 line-through">
              {product.originalPrice?.toLocaleString('vi-VN')}đ
            </span>
          )}
        </div>

        <motion.a
          href={product.affiliateUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={handleClick}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-[#ee2b8c] to-[#ff8eb2] text-white font-bold py-2.5 sm:py-3 rounded-lg sm:rounded-xl text-xs sm:text-sm shadow-lg hover:shadow-xl hover:shadow-[#ee2b8c]/30 transition-all duration-300"
        >
          <span>Mua Ngay</span>
          <ExternalLink className="w-3 h-3 sm:w-4 sm:h-4" />
        </motion.a>
      </div>
    </motion.div>
  )
}

export default ProductCard
