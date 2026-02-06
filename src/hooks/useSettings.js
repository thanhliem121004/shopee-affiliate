import { useState, useEffect } from 'react'
import { doc, getDoc, onSnapshot } from 'firebase/firestore'
import { db } from '../firebase'

export const useSettings = () => {
  const [settings, setSettings] = useState({
    siteName: 'Minh Châu Collection',
    siteTagline: 'Bộ Sưu Tập Sang Trọng & Tinh Tế',
    heroTitle: 'Phùng Thị Minh Châu',
    heroSubtitle: 'Bộ Sưu Tập Sang Trọng & Tinh Tế',
    heroDescription: 'Những sản phẩm cao cấp được chọn lọc kỹ càng với gu thẩm mỹ tinh tế, mang đến phong cách sống đẳng cấp và sang trọng',
    heroImage: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1920&q=80',
    contactEmail: 'phungchau07122004@gmail.com',
    contactPhone: '0123456789',
    zaloLink: 'https://zalo.me/0123456789',
    facebookLink: 'https://www.facebook.com/profile.php?id=100007412345678',
    instagramLink: 'https://www.instagram.com/minhchau_collection',
    aboutDescription: 'Minh Châu Collection ra đời từ niềm đam mê với vẻ đẹp và sự hoàn hảo. Mỗi sản phẩm trong bộ sưu tập không chỉ đơn thuần là một món đồ, mà là một tác phẩm nghệ thuật được chọn lọc kỹ lưỡng.',
    primaryColor: '#D4AF37',
    secondaryColor: '#F4E4B0'
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Real-time listener
    const unsubscribe = onSnapshot(
      doc(db, 'settings', 'site'),
      (doc) => {
        if (doc.exists()) {
          setSettings(prev => ({ ...prev, ...doc.data() }))
        }
        setLoading(false)
      },
      (error) => {
        console.error('Error loading settings:', error)
        setLoading(false)
      }
    )

    return () => unsubscribe()
  }, [])

  return { settings, loading }
}
