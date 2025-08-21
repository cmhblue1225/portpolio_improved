import { motion } from 'framer-motion'
import { ExternalLink, Github, Play } from 'lucide-react'

export default function Projects() {
  const projects = [
    {
      id: 1,
      title: 'Convi - 편의점 종합 솔루션',
      description: '완전한 상용 수준의 편의점 통합 관리 플랫폼. 고객, 점주, 본사가 실시간으로 연결되어 주문부터 재고 관리, 매출 분석까지 모든 비즈니스 프로세스를 자동화.',
      image: '/api/placeholder/600/400',
      technologies: ['React 19', 'TypeScript', 'Supabase', 'PostgreSQL', '토스페이먼츠'],
      liveUrl: 'https://convi-final.onrender.com',
      githubUrl: 'https://github.com/cmhblue1225/convi',
      gradient: 'from-blue-500 to-purple-600'
    },
    {
      id: 2,
      title: 'NewMind - 감정 AI 상담 서비스',
      description: 'OpenAI ChatGPT API를 활용한 감정 분석 및 상담 서비스. 사용자의 일기를 분석하여 감정 상태를 파악하고, 맞춤형 피드백과 Spotify 음악 추천을 제공.',
      image: '/api/placeholder/600/400',
      technologies: ['Vanilla JS', 'Node.js', 'OpenAI API', 'Spotify API'],
      liveUrl: 'https://beamish-dragon-f15ff7.netlify.app',
      githubUrl: 'https://github.com/cmhblue1225/newmind1',
      gradient: 'from-emerald-500 to-teal-600'
    },
    {
      id: 3,
      title: 'Sensor Game Hub - 센서 게임 플랫폼',
      description: '모바일 센서를 활용한 혁신적인 게임 플랫폼. QR 코드로 간편하게 연결하고, 기울이기와 회전으로 다양한 게임을 즐길 수 있는 멀티플레이어 지원 게임 허브.',
      image: '/api/placeholder/600/400',
      technologies: ['Node.js', 'Socket.IO', 'Canvas API', 'WebSocket'],
      liveUrl: 'https://sensorchatbot.onrender.com',
      githubUrl: 'https://github.com/cmhblue1225/sensorchatbot',
      gradient: 'from-orange-500 to-red-600'
    }
  ]

  return (
    <section id="projects" className="relative py-32">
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
            Featured Projects
          </motion.h2>
          <p className="text-xl text-white/70 max-w-3xl mx-auto">
            실제 사용자가 이용하는 상용 수준의 웹 서비스들을 소개합니다
          </p>
        </motion.div>

        {/* 프로젝트 목록 */}
        <div className="space-y-32">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              className="group relative"
              initial={{ opacity: 0, y: 100 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: index * 0.2 }}
              viewport={{ once: true, margin: "-100px" }}
            >
              <div className={`grid lg:grid-cols-2 gap-12 items-center ${
                index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''
              }`}>
                {/* 프로젝트 이미지/비주얼 */}
                <motion.div
                  className={`relative ${index % 2 === 1 ? 'lg:col-start-2' : ''}`}
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="relative group/card">
                    {/* 3D 카드 효과 */}
                    <div className="card-3d relative overflow-hidden rounded-3xl bg-dark-200/50 backdrop-blur-sm border border-white/10 p-8">
                      {/* 배경 그라데이션 */}
                      <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-20`} />
                      
                      {/* 프로젝트 미리보기 */}
                      <div className="relative z-10 aspect-video bg-dark-300/50 rounded-2xl flex items-center justify-center overflow-hidden">
                        <motion.div
                          className="text-center space-y-4"
                          whileHover={{ scale: 1.1 }}
                          transition={{ duration: 0.3 }}
                        >
                          <div className={`w-20 h-20 mx-auto bg-gradient-to-r ${project.gradient} rounded-2xl flex items-center justify-center`}>
                            <Play className="w-10 h-10 text-white" />
                          </div>
                          <div>
                            <h4 className="text-xl font-bold text-white">{project.title}</h4>
                            <p className="text-white/60">Live Demo</p>
                          </div>
                        </motion.div>
                      </div>

                      {/* 호버 오버레이 */}
                      <motion.div
                        className="absolute inset-0 bg-black/0 group-hover/card:bg-black/20 transition-all duration-300 flex items-center justify-center opacity-0 group-hover/card:opacity-100"
                        whileHover={{ backgroundColor: 'rgba(0,0,0,0.2)' }}
                      >
                        <motion.a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-6 py-3 bg-white/90 text-dark-300 rounded-full font-semibold hover:bg-white transition-colors"
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.95 }}
                        >
                          프로젝트 보기
                        </motion.a>
                      </motion.div>
                    </div>

                    {/* 글로우 효과 */}
                    <div className={`absolute -inset-1 bg-gradient-to-r ${project.gradient} rounded-3xl blur-xl opacity-0 group-hover:opacity-30 transition-opacity duration-500 -z-10`} />
                  </div>
                </motion.div>

                {/* 프로젝트 정보 */}
                <motion.div
                  className={`space-y-8 ${index % 2 === 1 ? 'lg:col-start-1' : ''}`}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: 0.3 }}
                  viewport={{ once: true }}
                >
                  <div>
                    <motion.h3 
                      className="text-3xl md:text-4xl font-bold text-white mb-4"
                      whileHover={{ scale: 1.02 }}
                    >
                      {project.title}
                    </motion.h3>
                    <p className="text-lg text-white/70 leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  {/* 기술 스택 */}
                  <div>
                    <h4 className="text-lg font-semibold text-white mb-4">
                      🛠️ 기술 스택
                    </h4>
                    <div className="flex flex-wrap gap-3">
                      {project.technologies.map((tech, techIndex) => (
                        <motion.span
                          key={techIndex}
                          className="px-4 py-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full text-sm font-medium text-white/90"
                          initial={{ opacity: 0, scale: 0.8 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.4, delay: techIndex * 0.1 }}
                          viewport={{ once: true }}
                          whileHover={{ 
                            scale: 1.1, 
                            backgroundColor: 'rgba(255,255,255,0.2)',
                            boxShadow: '0 0 20px rgba(59, 130, 246, 0.3)'
                          }}
                        >
                          {tech}
                        </motion.span>
                      ))}
                    </div>
                  </div>

                  {/* 액션 버튼들 */}
                  <div className="flex flex-col sm:flex-row gap-4">
                    <motion.a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`group flex items-center justify-center space-x-2 px-6 py-3 bg-gradient-to-r ${project.gradient} rounded-full font-semibold text-white shadow-lg overflow-hidden relative`}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <ExternalLink className="w-5 h-5" />
                      <span>라이브 데모</span>
                    </motion.a>
                    
                    <motion.a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center space-x-2 px-6 py-3 border-2 border-white/30 text-white rounded-full font-semibold hover:bg-white/10 hover:border-white/50 transition-all duration-300"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Github className="w-5 h-5" />
                      <span>GitHub</span>
                    </motion.a>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* 하단 CTA */}
        <motion.div
          className="mt-20 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <div className="p-8 bg-gradient-to-r from-primary-500/10 to-purple-500/10 rounded-3xl border border-white/10">
            <h3 className="text-2xl font-bold text-white mb-4">
              더 많은 프로젝트가 궁금하신가요?
            </h3>
            <p className="text-white/70 mb-6">
              GitHub에서 더 많은 프로젝트와 코드를 확인하실 수 있습니다
            </p>
            <motion.a
              href="https://github.com/cmhblue1225"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 px-8 py-4 bg-white text-dark-300 rounded-full font-semibold hover:bg-white/90 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Github className="w-5 h-5" />
              <span>GitHub 방문하기</span>
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}