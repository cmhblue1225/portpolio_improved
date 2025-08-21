import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'

export default function LoadingScreen() {
  const [progress, setProgress] = useState(0)
  const [currentText, setCurrentText] = useState(0)

  const loadingTexts = [
    "환상적인 3D 세상을 준비하고 있습니다...",
    "창의적인 포트폴리오를 구성하는 중...",
    "인터랙티브한 경험을 로딩 중...",
    "조민혁의 디지털 세계에 오신 것을 환영합니다!"
  ]

  useEffect(() => {
    const progressTimer = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(progressTimer)
          return 100
        }
        return prev + 1
      })
    }, 30)

    const textTimer = setInterval(() => {
      setCurrentText(prev => (prev + 1) % loadingTexts.length)
    }, 800)

    return () => {
      clearInterval(progressTimer)
      clearInterval(textTimer)
    }
  }, [])

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-br from-dark-300 via-dark-200 to-dark-100"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1 }}
    >
      <div className="text-center space-y-8">
        {/* 3D 로고 애니메이션 */}
        <motion.div
          className="relative"
          animate={{ 
            rotateY: 360,
            scale: [1, 1.1, 1]
          }}
          transition={{ 
            rotateY: { duration: 3, repeat: Infinity, ease: "linear" },
            scale: { duration: 2, repeat: Infinity }
          }}
        >
          <div className="w-24 h-24 mx-auto relative">
            <motion.div 
              className="absolute inset-0 bg-gradient-to-r from-primary-500 to-purple-500 rounded-2xl"
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            />
            <motion.div 
              className="absolute inset-2 bg-dark-200 rounded-xl flex items-center justify-center"
              animate={{ rotate: -360 }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            >
              <span className="text-2xl font-bold gradient-text">MH</span>
            </motion.div>
          </div>
        </motion.div>

        {/* 타이핑 텍스트 */}
        <motion.h1
          className="text-4xl md:text-6xl font-bold gradient-text"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          민혁의 3D 포트폴리오
        </motion.h1>

        {/* 로딩 텍스트 */}
        <motion.div
          className="h-8"
          key={currentText}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
        >
          <p className="text-lg text-white/80 font-mono">
            {loadingTexts[currentText]}
          </p>
        </motion.div>

        {/* 진행률 바 */}
        <div className="w-80 mx-auto space-y-4">
          <div className="relative h-2 bg-white/10 rounded-full overflow-hidden">
            <motion.div
              className="absolute left-0 top-0 h-full bg-gradient-to-r from-primary-500 to-purple-500 rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.1 }}
            />
            <motion.div
              className="absolute top-0 h-full w-20 bg-white/30 rounded-full blur-sm"
              animate={{ 
                x: `${progress * 3.2}px`,
                opacity: [0.3, 0.7, 0.3]
              }}
              transition={{ 
                x: { duration: 0.1 },
                opacity: { duration: 1, repeat: Infinity }
              }}
            />
          </div>
          
          <div className="flex justify-between text-sm text-white/60 font-mono">
            <span>Loading...</span>
            <span>{progress}%</span>
          </div>
        </div>

        {/* 파티클 효과 */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-primary-400 rounded-full"
              initial={{
                x: Math.random() * window.innerWidth,
                y: window.innerHeight + 10,
                scale: 0
              }}
              animate={{
                y: -10,
                scale: [0, 1, 0],
                opacity: [0, 1, 0]
              }}
              transition={{
                duration: Math.random() * 3 + 2,
                repeat: Infinity,
                delay: Math.random() * 2
              }}
            />
          ))}
        </div>

        {/* 글로우 효과 */}
        <div className="absolute inset-0 bg-gradient-radial from-primary-500/10 via-transparent to-transparent" />
      </div>
    </motion.div>
  )
}