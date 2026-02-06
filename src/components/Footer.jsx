import { Facebook, Instagram, Mail, Phone } from 'lucide-react'
import { motion } from 'framer-motion'
import { useSettings } from '../hooks/useSettings'

const Footer = () => {
  const { settings } = useSettings()
  
  return (
    <footer className="bg-white dark:bg-black/40 border-t border-[#f7e7ce]/30 pt-12 sm:pt-16 pb-6 sm:pb-8 px-4 sm:px-6 lg:px-40">
      <div className="max-w-[1200px] mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 sm:gap-12 mb-12 sm:mb-16">
        <div className="sm:col-span-2">
          <span className="text-[#ee2b8c] text-2xl sm:text-3xl font-bold tracking-tighter block mb-4 sm:mb-6">
            {settings.siteName || 'Minh Châu'}
          </span>
          <p className="text-[#d4a3a3] dark:text-[#d4a3a3]/60 max-w-sm mb-4 sm:mb-6 leading-relaxed text-sm sm:text-base">
            {settings.aboutDescription || 'Trang chia sẻ phong cách sống, kinh nghiệm làm đẹp và những sản phẩm tâm đắc nhất của Minh Châu.'}
          </p>
          <div className="flex gap-3 sm:gap-4">
            {settings.socialFacebook && (
              <motion.a
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                href={settings.socialFacebook}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#d4a3a3]/10 flex items-center justify-center hover:bg-[#ee2b8c] hover:text-white transition-all"
              >
                <Facebook className="w-4 h-4 sm:w-5 sm:h-5" />
              </motion.a>
            )}
            {settings.socialInstagram && (
              <motion.a
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                href={settings.socialInstagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#d4a3a3]/10 flex items-center justify-center hover:bg-[#ee2b8c] hover:text-white transition-all"
              >
                <Instagram className="w-4 h-4 sm:w-5 sm:h-5" />
              </motion.a>
            )}
          </div>
        </div>
        
        <div>
          <h4 className="font-bold mb-4 sm:mb-6 dark:text-white uppercase tracking-widest text-xs">Khám Phá</h4>
          <ul className="space-y-3 sm:space-y-4 text-xs sm:text-sm text-[#d4a3a3] font-medium">
            <li><a className="hover:text-[#ee2b8c] transition-colors" href="/about">Về Minh Châu</a></li>
            <li><a className="hover:text-[#ee2b8c] transition-colors" href="/products">Sản phẩm khuyên dùng</a></li>
            <li><a className="hover:text-[#ee2b8c] transition-colors" href="/blog">Blog làm đẹp</a></li>
          </ul>
        </div>
        
        <div>
          <h4 className="font-bold mb-4 sm:mb-6 dark:text-white uppercase tracking-widest text-xs">Liên Hệ</h4>
          <ul className="space-y-3 sm:space-y-4 text-xs sm:text-sm text-[#d4a3a3] font-medium">
            <li>
              <a href={`mailto:${settings.contactEmail}`} className="hover:text-[#ee2b8c] transition-colors flex items-center gap-2">
                <Mail className="w-3 h-3 sm:w-4 sm:h-4 flex-shrink-0" />
                <span className="break-all">{settings.contactEmail}</span>
              </a>
            </li>
            {settings.contactPhone && (
              <li>
                <a href={settings.socialZalo} className="hover:text-[#ee2b8c] transition-colors flex items-center gap-2">
                  <Phone className="w-3 h-3 sm:w-4 sm:h-4 flex-shrink-0" />
                  <span>{settings.contactPhone}</span>
                </a>
              </li>
            )}
          </ul>
        </div>
      </div>
      
      <div className="text-center pt-6 sm:pt-8 border-t border-[#f7e7ce]/10">
        <p className="text-[10px] sm:text-xs text-[#d4a3a3]/50 uppercase tracking-[0.2em]">
          {settings.footerText || '© 2024 Minh Châu Collection. All rights reserved.'}
        </p>
        {settings.footerDisclaimer && (
          <p className="text-[10px] sm:text-xs text-[#d4a3a3]/40 mt-2">
            {settings.footerDisclaimer}
          </p>
        )}
      </div>
    </footer>
  )
}

export default Footer
