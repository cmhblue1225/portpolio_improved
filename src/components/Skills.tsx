import { motion } from 'framer-motion'

export default function Skills() {
  const skillCategories = [
    {
      title: '3D & Frontend',
      color: 'from-blue-500 to-cyan-500',
      skills: [
        { name: 'Three.js', level: 90 },
        { name: 'React', level: 95 },
        { name: 'TypeScript', level: 90 },
        { name: 'Next.js', level: 85 }
      ]
    },
    {
      title: 'Backend & Database',
      color: 'from-purple-500 to-pink-500',
      skills: [
        { name: 'Node.js', level: 88 },
        { name: 'Supabase', level: 92 },
        { name: 'PostgreSQL', level: 85 },
        { name: 'Express.js', level: 87 }
      ]
    },
    {
      title: 'AI & Tools',
      color: 'from-green-500 to-teal-500',
      skills: [
        { name: 'OpenAI API', level: 90 },
        { name: 'Python', level: 80 },
        { name: 'Framer Motion', level: 92 },
        { name: 'GSAP', level: 85 }
      ]
    }
  ]

  return (
    <section id="skills" className="relative py-32">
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
            Skills & Technologies
          </motion.h2>
          <p className="text-xl text-white/70 max-w-3xl mx-auto">
            끊임없는 학습으로 최신 기술을 습득하고 실무에 적용합니다
          </p>
        </motion.div>

        {/* 스킬 카테고리 */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              className="relative"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: categoryIndex * 0.2 }}
              viewport={{ once: true }}
            >
              <div className="p-8 bg-dark-200/50 backdrop-blur-sm border border-white/10 rounded-2xl">
                <motion.h3 
                  className={`text-2xl font-bold bg-gradient-to-r ${category.color} bg-clip-text text-transparent mb-8`}
                  whileHover={{ scale: 1.05 }}
                >
                  {category.title}
                </motion.h3>
                
                <div className="space-y-6">
                  {category.skills.map((skill, skillIndex) => (
                    <motion.div
                      key={skill.name}
                      className="relative"
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ 
                        duration: 0.6, 
                        delay: categoryIndex * 0.2 + skillIndex * 0.1 
                      }}
                      viewport={{ once: true }}
                    >
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-white font-medium">{skill.name}</span>
                        <span className="text-white/60 text-sm">{skill.level}%</span>
                      </div>
                      
                      <div className="relative h-3 bg-white/10 rounded-full overflow-hidden">
                        <motion.div
                          className={`absolute left-0 top-0 h-full bg-gradient-to-r ${category.color} rounded-full`}
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          transition={{ 
                            duration: 1.5, 
                            delay: categoryIndex * 0.2 + skillIndex * 0.1 + 0.5,
                            ease: "easeOut"
                          }}
                          viewport={{ once: true }}
                        />
                        
                        {/* 글로우 효과 */}
                        <motion.div
                          className={`absolute left-0 top-0 h-full bg-gradient-to-r ${category.color} rounded-full blur-sm opacity-50`}
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          transition={{ 
                            duration: 1.5, 
                            delay: categoryIndex * 0.2 + skillIndex * 0.1 + 0.5,
                            ease: "easeOut"
                          }}
                          viewport={{ once: true }}
                        />
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}