import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import { Heart, Sparkles, Star, Award } from 'lucide-react'

const About = () => {
  const values = [
    {
      icon: Heart,
      title: 'Tâm Huyết',
      description: 'Mỗi sản phẩm được chọn lọc với sự tỉ mỉ và yêu thương'
    },
    {
      icon: Sparkles,
      title: 'Tinh Tế',
      description: 'Gu thẩm mỹ cao cấp, phong cách sống sang trọng'
    },
    {
      icon: Star,
      title: 'Chất Lượng',
      description: 'Chỉ những sản phẩm tốt nhất mới được giới thiệu'
    },
    {
      icon: Award,
      title: 'Đẳng Cấp',
      description: 'Mang đến trải nghiệm mua sắm đẳng cấp quốc tế'
    }
  ]

  return (
    <>
      <Helmet>
        <title>Về Minh Châu Collection</title>
        <meta name="description" content="Câu chuyện về Phùng Thị Minh Châu và bộ sưu tập sang trọng" />
      </Helmet>

      <div className="min-h-screen">
        {/* Hero Section */}
        <section className="relative py-20 px-4 bg-gradient-to-br from-black via-gray-900 to-black overflow-hidden">
          <motion.div
            className="absolute inset-0 opacity-10"
            animate={{
              backgroundPosition: ['0% 0%', '100% 100%'],
            }}
            transition={{ duration: 20, repeat: Infinity, repeatType: 'reverse' }}
            style={{
              backgroundImage: 'radial-gradient(circle, #D4AF37 1px, transparent 1px)',
              backgroundSize: '50px 50px',
            }}
          />
          
          <div className="max-w-4xl mx-auto text-center relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <motion.div
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                className="inline-block mb-6"
              >
                <Sparkles className="w-16 h-16 text-gold" />
              </motion.div>
              
              <h1 className="text-5xl md:text-6xl font-display font-bold text-white mb-6">
                Phùng Thị Minh Châu
              </h1>
              
              <div className="w-32 h-1 bg-gradient-to-r from-transparent via-gold to-transparent mx-auto mb-8" />
              
              <p className="text-xl md:text-2xl text-gray-300 leading-relaxed mb-8">
                "Vẻ đẹp thực sự đến từ sự tinh tế trong từng lựa chọn,
                <br className="hidden md:block" />
                và sự tâm huyết trong từng chi tiết"
              </p>
              
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="inline-flex items-center space-x-2 text-gold"
              >
                <Heart className="w-5 h-5 animate-pulse" />
                <span className="text-sm tracking-wider">Curated with Love</span>
                <Heart className="w-5 h-5 animate-pulse" />
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Story Section */}
        <section className="py-20 px-4 bg-white dark:bg-gray-900">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <p className="text-gold text-sm tracking-widest uppercase mb-3">
                Câu Chuyện
              </p>
              <h2 className="text-4xl font-display font-bold mb-6">
                Về Bộ Sưu Tập
              </h2>
              <div className="w-24 h-1 bg-gradient-to-r from-transparent via-gold to-transparent mx-auto" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="prose dark:prose-invert max-w-none"
            >
              <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
                Minh Châu Collection ra đời từ niềm đam mê với vẻ đẹp và sự hoàn hảo.
                Mỗi sản phẩm trong bộ sưu tập không chỉ đơn thuần là một món đồ,
                mà là một tác phẩm nghệ thuật được chọn lọc kỹ lưỡng.
              </p>
              
              <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
                Với gu thẩm mỹ tinh tế và sự am hiểu sâu sắc về phong cách sống đẳng cấp,
                Minh Châu mong muốn mang đến cho bạn những trải nghiệm mua sắm đặc biệt nhất.
                Từ thời trang cao cấp đến các món đồ trang trí tinh xảo,
                mỗi sản phẩm đều được tuyển chọn với tiêu chí khắt khe về chất lượng và thiết kế.
              </p>
              
              <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
                Hãy để Minh Châu Collection đồng hành cùng bạn trên hành trình
                khám phá và tạo nên phong cách sống sang trọng, tinh tế của riêng mình.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-20 px-4 bg-gray-50 dark:bg-black">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <p className="text-gold text-sm tracking-widest uppercase mb-3">
                Giá Trị Cốt Lõi
              </p>
              <h2 className="text-4xl font-display font-bold mb-6">
                Điều Chúng Tôi Tin Tưởng
              </h2>
              <div className="w-24 h-1 bg-gradient-to-r from-transparent via-gold to-transparent mx-auto" />
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value, index) => (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -10 }}
                  className="bg-white dark:bg-gray-900 rounded-xl p-8 text-center shadow-lg hover:shadow-2xl hover:shadow-gold/20 transition-all duration-300 border border-transparent hover:border-gold/30"
                >
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-gold/10 rounded-full mb-6">
                    <value.icon className="w-8 h-8 text-gold" />
                  </div>
                  <h3 className="text-xl font-display font-bold mb-3">
                    {value.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                    {value.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 px-4 bg-gradient-to-br from-gold/10 via-transparent to-gold/10">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-display font-bold mb-6">
                Sẵn Sàng Khám Phá?
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-400 mb-8">
                Hãy cùng Minh Châu khám phá thế giới của sự sang trọng và tinh tế
              </p>
              <motion.a
                href="/products"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center space-x-2 bg-gradient-to-r from-gold via-gold-light to-gold text-black font-semibold px-10 py-4 rounded-full hover:shadow-2xl hover:shadow-gold/50 transition-all duration-300"
              >
                <span>Xem Bộ Sưu Tập</span>
                <Sparkles className="w-5 h-5" />
              </motion.a>
            </motion.div>
          </div>
        </section>
      </div>
    </>
  )
}

export default About
