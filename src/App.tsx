import { Suspense, useState, useEffect } from 'react'
import { Canvas } from '@react-three/fiber'
import { Loader } from '@react-three/drei'
import { motion, AnimatePresence } from 'framer-motion'

// Components
import Scene3D from './components/Scene3D'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Contact from './components/Contact'
import LoadingScreen from './components/LoadingScreen'

function App() {
  const [isLoading, setIsLoading] = useState(true)
  const [currentSection, setCurrentSection] = useState('hero')

  useEffect(() => {
    // 초기 로딩 시뮬레이션
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 3000)

    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    // 스크롤 이벤트로 현재 섹션 추적
    const handleScroll = () => {
      const sections = ['hero', 'about', 'skills', 'projects', 'contact']
      const scrollPosition = window.scrollY + window.innerHeight / 2

      for (const section of sections) {
        const element = document.getElementById(section)
        if (element) {
          const { offsetTop, offsetHeight } = element
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setCurrentSection(section)
            break
          }
        }
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-dark-300 via-dark-200 to-dark-100">
      <AnimatePresence>
        {isLoading && <LoadingScreen key="loading" />}
      </AnimatePresence>

      {!isLoading && (
        <>
          {/* 3D 배경 캔버스 */}
          <div className="fixed inset-0 z-0">
            <Canvas
              camera={{ position: [0, 0, 5], fov: 75 }}
              gl={{ 
                antialias: true, 
                alpha: true,
                powerPreference: "high-performance" 
              }}
            >
              <Suspense fallback={null}>
                <Scene3D currentSection={currentSection} />
              </Suspense>
            </Canvas>
            <Loader />
          </div>

          {/* 네비게이션 */}
          <Navbar currentSection={currentSection} />

          {/* 메인 콘텐츠 */}
          <main className="relative z-10">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.5 }}
            >
              <Hero />
              <About />
              <Skills />
              <Projects />
              <Contact />
            </motion.div>
          </main>

          {/* 스크롤 인디케이터 */}
          <motion.div
            className="fixed right-6 top-1/2 transform -translate-y-1/2 z-20"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 2 }}
          >
            <div className="flex flex-col space-y-3">
              {['hero', 'about', 'skills', 'projects', 'contact'].map((section) => (
                <motion.button
                  key={section}
                  onClick={() => {
                    const element = document.getElementById(section)
                    element?.scrollIntoView({ behavior: 'smooth' })
                  }}
                  className={`w-3 h-3 rounded-full border-2 transition-all duration-300 ${
                    currentSection === section
                      ? 'bg-primary-500 border-primary-500 shadow-lg shadow-primary-500/50'
                      : 'border-white/30 hover:border-primary-400'
                  }`}
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.9 }}
                />
              ))}
            </div>
          </motion.div>

          {/* 마우스 팔로워 */}
          <motion.div
            className="fixed w-6 h-6 bg-primary-500/30 rounded-full pointer-events-none z-50 mix-blend-difference"
            animate={{
              x: typeof window !== 'undefined' ? window.innerWidth / 2 : 0,
              y: typeof window !== 'undefined' ? window.innerHeight / 2 : 0,
            }}
            transition={{
              type: "spring",
              stiffness: 500,
              damping: 30,
            }}
          />
        </>
      )}
    </div>
  )
}

export default App