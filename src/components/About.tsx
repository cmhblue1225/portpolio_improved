import { motion } from 'framer-motion'
import { Code, Heart, Brain, Users, Download, MapPin } from 'lucide-react'

export default function About() {
  const features = [
    {
      icon: <Brain className="w-8 h-8" />,
      title: 'AI 전문성',
      description: 'OpenAI API를 활용한 감정 분석, 추천 시스템 등 인공지능 기술을 실제 서비스에 적용',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: <Code className="w-8 h-8" />,
      title: '3D 웹 개발',
      description: 'Three.js와 React를 결합하여 몰입감 있는 3D 웹 경험과 인터랙티브 인터페이스 구현',
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: '사용자 중심',
      description: '실제 사용자의 니즈를 파악하고 직관적이며 효율적인 사용자 경험을 설계',
      color: 'from-green-500 to-teal-500'
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: '창의적 솔루션',
      description: '복잡한 비즈니스 요구사항을 분석하고 창의적인 기술 솔루션으로 해결',
      color: 'from-orange-500 to-red-500'
    }
  ]

  return (
    <section id="about" className="relative py-32 overflow-hidden">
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
            About Me
          </motion.h2>
          <p className="text-xl text-white/70 max-w-3xl mx-auto">
            혁신적인 기술로 세상을 더 나은 곳으로 만들고자 하는 개발자입니다
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          {/* 프로필 정보 */}
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="relative">
              <motion.div
                className="w-80 h-80 mx-auto lg:mx-0 relative"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
              >
                {/* 3D 프로필 프레임 */}
                <div className="absolute inset-0 bg-gradient-to-r from-primary-500 to-purple-500 rounded-3xl blur-xl opacity-30" />
                <div className="relative w-full h-full bg-dark-200 rounded-3xl p-4 border border-white/10 overflow-hidden">
                  <div className="w-full h-full rounded-2xl overflow-hidden relative">
                    {/* 실제 프로필 사진 */}
                    <img
                      src="/profile.png"
                      alt="조민혁 프로필 사진"
                      className="w-full h-full object-cover object-center"
                    />
                    {/* 오버레이 그라데이션 */}
                    <div className="absolute inset-0 bg-gradient-to-t from-dark-300/80 via-transparent to-transparent" />
                    {/* 프로필 정보 오버레이 */}
                    <div className="absolute bottom-4 left-4 right-4 text-center">
                      <h3 className="text-xl font-bold text-white mb-1 drop-shadow-lg">조민혁</h3>
                      <p className="text-primary-300 text-sm font-medium drop-shadow-lg">Full-Stack Developer</p>
                      <div className="flex items-center justify-center space-x-2 text-white/80 text-xs mt-2">
                        <MapPin className="w-3 h-3" />
                        <span>Seoul, Korea</span>
                      </div>
                    </div>
                    {/* 네온 테두리 효과 */}
                    <div className="absolute inset-0 rounded-2xl border-2 border-primary-500/50 opacity-0 hover:opacity-100 transition-opacity duration-300" />
                  </div>
                </div>
              </motion.div>
            </div>

            {/* 연락 정보 */}
            <motion.div
              className="space-y-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center space-x-3 text-white/80">
                <span className="text-primary-400">📧</span>
                <a 
                  href="mailto:cmhblue1225@naver.com"
                  className="hover:text-primary-400 transition-colors"
                >
                  cmhblue1225@naver.com
                </a>
              </div>
              <div className="flex items-center space-x-3 text-white/80">
                <span className="text-primary-400">📱</span>
                <a 
                  href="tel:010-5116-5305"
                  className="hover:text-primary-400 transition-colors"
                >
                  010-5116-5305
                </a>
              </div>
            </motion.div>
          </motion.div>

          {/* 소개 텍스트 */}
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h3 className="text-3xl font-bold text-white mb-6">
              안녕하세요! 👨‍💻
            </h3>
            
            <div className="space-y-4 text-white/70 leading-relaxed text-lg">
              <p>
                AI와 3D 웹 기술에 열정을 가진 풀스택 개발자로, 
                <span className="text-primary-400 font-semibold"> Three.js, React, TypeScript</span>를 
                활용하여 몰입감 있는 디지털 경험을 만듭니다.
              </p>
              
              <p>
                <span className="text-purple-400 font-semibold">편의점 종합 솔루션</span>부터 
                <span className="text-green-400 font-semibold"> AI 감정 상담 서비스</span>, 
                <span className="text-orange-400 font-semibold"> 혁신적인 센서 게임 플랫폼</span>까지
                다양한 프로젝트를 통해 실제 사용자가 필요로 하는 솔루션을 구현해왔습니다.
              </p>
              
              <p>
                최신 기술과 창의적 아이디어를 결합하여 
                <span className="text-primary-400 font-semibold"> 사용자에게 의미 있는 가치</span>를 
                제공하는 서비스를 만드는 것이 저의 목표입니다.
              </p>
            </div>

            <motion.button
              className="group flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-primary-500 to-purple-500 rounded-full text-white font-semibold hover:shadow-lg hover:shadow-primary-500/25 transition-all duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Download className="w-5 h-5" />
              <span>이력서 다운로드</span>
            </motion.button>
          </motion.div>
        </div>

        {/* 특징 카드들 */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
        >
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              className="group relative"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
            >
              <div className="relative p-8 bg-dark-200/50 backdrop-blur-sm border border-white/10 rounded-2xl h-full overflow-hidden">
                {/* 배경 그라데이션 */}
                <div className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />
                
                <div className="relative z-10 text-center space-y-4">
                  <motion.div
                    className={`inline-flex p-4 bg-gradient-to-r ${feature.color} rounded-2xl text-white`}
                    whileHover={{ rotate: 10, scale: 1.1 }}
                  >
                    {feature.icon}
                  </motion.div>
                  
                  <h4 className="text-xl font-bold text-white">
                    {feature.title}
                  </h4>
                  
                  <p className="text-white/70 text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}