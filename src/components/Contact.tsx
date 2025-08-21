import { motion } from 'framer-motion'
import { Mail, Phone, Github, Send, MapPin, Clock } from 'lucide-react'

export default function Contact() {
  return (
    <section id="contact" className="relative py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* 섹션 헤더 */}
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <motion.h2 
            className="text-4xl md:text-6xl font-bold gradient-text mb-6"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
          >
            Get In Touch
          </motion.h2>
          <p className="text-xl text-white/70 max-w-3xl mx-auto">
            새로운 프로젝트나 협업 기회에 대해 언제든 연락주세요
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* 연락처 정보 */}
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div>
              <h3 className="text-3xl font-bold text-white mb-6">
                함께 만들어가요! 🚀
              </h3>
              <p className="text-lg text-white/70 leading-relaxed">
                혁신적인 아이디어가 있으시거나, 3D 웹 프로젝트를 함께 작업하고 싶으시다면 
                언제든지 연락주세요. 창의적인 협업을 통해 멋진 결과물을 만들어갑시다!
              </p>
            </div>

            {/* 연락처 카드들 */}
            <div className="space-y-4">
              {[
                {
                  icon: <Mail className="w-6 h-6" />,
                  title: '이메일',
                  value: 'cmhblue1225@naver.com',
                  href: 'mailto:cmhblue1225@naver.com',
                  color: 'from-blue-500 to-cyan-500'
                },
                {
                  icon: <Phone className="w-6 h-6" />,
                  title: '전화',
                  value: '010-5116-5305',
                  href: 'tel:010-5116-5305',
                  color: 'from-green-500 to-teal-500'
                },
                {
                  icon: <Github className="w-6 h-6" />,
                  title: 'GitHub',
                  value: 'cmhblue1225',
                  href: 'https://github.com/cmhblue1225',
                  color: 'from-purple-500 to-pink-500'
                },
                {
                  icon: <MapPin className="w-6 h-6" />,
                  title: '위치',
                  value: 'Seoul, Korea',
                  href: '#',
                  color: 'from-orange-500 to-red-500'
                }
              ].map((contact, index) => (
                <motion.a
                  key={contact.title}
                  href={contact.href}
                  target={contact.href.startsWith('http') ? '_blank' : undefined}
                  rel={contact.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="group block"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.02 }}
                >
                  <div className="relative p-6 bg-dark-200/50 backdrop-blur-sm border border-white/10 rounded-2xl overflow-hidden">
                    {/* 호버 그라데이션 */}
                    <div className={`absolute inset-0 bg-gradient-to-r ${contact.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />
                    
                    <div className="relative z-10 flex items-center space-x-4">
                      <div className={`p-3 bg-gradient-to-r ${contact.color} rounded-xl text-white`}>
                        {contact.icon}
                      </div>
                      <div>
                        <h4 className="text-lg font-semibold text-white">{contact.title}</h4>
                        <p className="text-white/70">{contact.value}</p>
                      </div>
                    </div>
                  </div>
                </motion.a>
              ))}
            </div>

            {/* 추가 정보 */}
            <motion.div
              className="p-6 bg-gradient-to-r from-primary-500/10 to-purple-500/10 rounded-2xl border border-white/10"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center space-x-3 mb-3">
                <Clock className="w-5 h-5 text-primary-400" />
                <h4 className="text-lg font-semibold text-white">응답 시간</h4>
              </div>
              <p className="text-white/70">
                평일 24시간 이내, 주말 48시간 이내에 답변드립니다
              </p>
            </motion.div>
          </motion.div>

          {/* 연락 폼 */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <div className="relative p-8 bg-dark-200/50 backdrop-blur-sm border border-white/10 rounded-3xl">
              <h3 className="text-2xl font-bold text-white mb-6">
                메시지를 보내주세요
              </h3>
              
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                    viewport={{ once: true }}
                  >
                    <label className="block text-white/80 font-medium mb-2">
                      이름
                    </label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white placeholder-white/50 focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-400/20 transition-all duration-300"
                      placeholder="홍길동"
                    />
                  </motion.div>
                  
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    viewport={{ once: true }}
                  >
                    <label className="block text-white/80 font-medium mb-2">
                      이메일
                    </label>
                    <input
                      type="email"
                      className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white placeholder-white/50 focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-400/20 transition-all duration-300"
                      placeholder="your@email.com"
                    />
                  </motion.div>
                </div>
                
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  viewport={{ once: true }}
                >
                  <label className="block text-white/80 font-medium mb-2">
                    제목
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white placeholder-white/50 focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-400/20 transition-all duration-300"
                    placeholder="프로젝트 협업 제안"
                  />
                </motion.div>
                
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                  viewport={{ once: true }}
                >
                  <label className="block text-white/80 font-medium mb-2">
                    메시지
                  </label>
                  <textarea
                    rows={6}
                    className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white placeholder-white/50 focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-400/20 transition-all duration-300 resize-none"
                    placeholder="안녕하세요! 프로젝트에 대해 상의하고 싶어서 연락드립니다..."
                  />
                </motion.div>
                
                <motion.button
                  type="submit"
                  className="group w-full px-8 py-4 bg-gradient-to-r from-primary-500 to-purple-500 rounded-xl font-semibold text-white hover:shadow-lg hover:shadow-primary-500/25 transition-all duration-300 overflow-hidden relative"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.5 }}
                  viewport={{ once: true }}
                >
                  <span className="flex items-center justify-center space-x-2">
                    <Send className="w-5 h-5" />
                    <span>메시지 전송</span>
                  </span>
                </motion.button>
              </form>
            </div>

            {/* 글로우 효과 */}
            <div className="absolute -inset-1 bg-gradient-to-r from-primary-500/20 to-purple-500/20 rounded-3xl blur-xl opacity-0 hover:opacity-100 transition-opacity duration-500 -z-10" />
          </motion.div>
        </div>
      </div>
    </section>
  )
}