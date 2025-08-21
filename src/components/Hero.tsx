import { motion } from 'framer-motion'
import { TypeAnimation } from 'react-type-animation'
import { ArrowDown, Sparkles, Code, Brain } from 'lucide-react'
import { useEffect, useState } from 'react'

export default function Hero() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100
      })
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  const scrollToNext = () => {
    const element = document.querySelector('#about')
    element?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section 
      id="hero" 
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* 동적 배경 그라데이션 */}
      <motion.div
        className="absolute inset-0 opacity-30"
        style={{
          background: `radial-gradient(circle at ${mousePosition.x}% ${mousePosition.y}%, #3b82f6 0%, transparent 70%)`
        }}
        animate={{
          background: [
            `radial-gradient(circle at ${mousePosition.x}% ${mousePosition.y}%, #3b82f6 0%, transparent 70%)`,
            `radial-gradient(circle at ${mousePosition.x}% ${mousePosition.y}%, #8b5cf6 0%, transparent 70%)`,
            `radial-gradient(circle at ${mousePosition.x}% ${mousePosition.y}%, #3b82f6 0%, transparent 70%)`
          ]
        }}
        transition={{ duration: 4, repeat: Infinity }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* 인사말 */}
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <motion.div
            className="inline-flex items-center space-x-2 px-6 py-3 bg-white/5 backdrop-blur-lg rounded-full border border-white/10"
            whileHover={{ scale: 1.05, backgroundColor: 'rgba(255,255,255,0.1)' }}
          >
            <Sparkles className="w-5 h-5 text-primary-400" />
            <span className="text-white/80 font-medium">안녕하세요! 반갑습니다 👋</span>
          </motion.div>
        </motion.div>

        {/* 메인 타이틀 */}
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
        >
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6">
            <motion.span
              className="block gradient-text"
              animate={{ 
                textShadow: [
                  '0 0 20px rgba(59, 130, 246, 0.5)',
                  '0 0 40px rgba(139, 92, 246, 0.5)',
                  '0 0 20px rgba(59, 130, 246, 0.5)'
                ]
              }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              조민혁
            </motion.span>
            <motion.span 
              className="block text-white/90 text-3xl md:text-4xl lg:text-5xl mt-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.5 }}
            >
              Developer Portfolio
            </motion.span>
          </h1>
        </motion.div>

        {/* 타이핑 애니메이션 */}
        <motion.div
          className="mb-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.8 }}
        >
          <div className="text-xl md:text-2xl lg:text-3xl font-medium h-20 flex items-center justify-center">
            <TypeAnimation
              sequence={[
                '🚀 혁신적인 3D 웹 경험을 만듭니다',
                2000,
                '🤖 AI와 웹 풀스택 개발 전문가',
                2000,
                '🎨 창의적이고 인터랙티브한 솔루션 제공',
                2000,
                '💡 사용자 중심의 디지털 경험 설계',
                2000,
              ]}
              wrapper="span"
              speed={50}
              repeat={Infinity}
              className="neon-text text-primary-300"
            />
          </div>
        </motion.div>

        {/* 설명 텍스트 */}
        <motion.p
          className="text-lg md:text-xl text-white/70 max-w-3xl mx-auto mb-12 leading-relaxed"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 2.2 }}
        >
          Three.js, React, AI 기술을 활용하여 몰입감 있는 3D 웹 경험을 구현합니다.
          사용자가 기억에 남는 디지털 여정을 만드는 것이 저의 목표입니다.
        </motion.p>

        {/* 액션 버튼들 */}
        <motion.div
          className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 2.6 }}
        >
          <motion.button
            onClick={() => {
              const element = document.querySelector('#projects')
              element?.scrollIntoView({ behavior: 'smooth' })
            }}
            className="group relative px-8 py-4 bg-gradient-to-r from-primary-500 to-purple-500 rounded-full font-semibold text-white shadow-lg overflow-hidden"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-purple-500 to-primary-500"
              initial={{ x: '100%' }}
              whileHover={{ x: 0 }}
              transition={{ duration: 0.3 }}
            />
            <span className="relative z-10 flex items-center space-x-2">
              <Code className="w-5 h-5" />
              <span>프로젝트 보기</span>
            </span>
          </motion.button>
          
          <motion.button
            onClick={() => {
              const element = document.querySelector('#about')
              element?.scrollIntoView({ behavior: 'smooth' })
            }}
            className="group px-8 py-4 border-2 border-primary-400/50 text-primary-300 rounded-full font-semibold hover:bg-primary-500/10 transition-all duration-300"
            whileHover={{ scale: 1.05, borderColor: 'rgba(59, 130, 246, 1)' }}
            whileTap={{ scale: 0.95 }}
          >
            <span className="flex items-center space-x-2">
              <Brain className="w-5 h-5" />
              <span>더 알아보기</span>
            </span>
          </motion.button>
        </motion.div>

        {/* 기술 스택 미리보기 */}
        <motion.div
          className="flex flex-wrap justify-center items-center gap-4 mb-16"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 3 }}
        >
          {['React', 'Three.js', 'TypeScript', 'Node.js', 'AI/ML'].map((tech, index) => (
            <motion.span
              key={tech}
              className="px-4 py-2 bg-white/5 backdrop-blur-sm border border-white/10 rounded-full text-sm text-white/80 font-medium"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 3.2 + index * 0.1 }}
              whileHover={{ 
                scale: 1.1, 
                backgroundColor: 'rgba(255,255,255,0.1)',
                boxShadow: '0 0 20px rgba(59, 130, 246, 0.3)'
              }}
            >
              {tech}
            </motion.span>
          ))}
        </motion.div>

        {/* 스크롤 다운 버튼 */}
        <motion.button
          onClick={scrollToNext}
          className="group flex flex-col items-center space-y-2 text-white/60 hover:text-primary-400 transition-colors duration-300"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3.5 }}
          whileHover={{ y: -5 }}
        >
          <span className="text-sm font-medium">Scroll Down</span>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <ArrowDown className="w-6 h-6" />
          </motion.div>
        </motion.button>
      </div>

      {/* 플로팅 요소들 */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-primary-400/30 rounded-full"
            initial={{
              x: Math.random() * window.innerWidth,
              y: Math.random() * window.innerHeight,
            }}
            animate={{
              y: [null, -20, 0],
              opacity: [0.3, 1, 0.3],
              scale: [1, 1.5, 1],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>
    </section>
  )
}