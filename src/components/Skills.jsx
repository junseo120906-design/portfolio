import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Code2, Database, Gamepad2, Wrench, Palette, Brain } from 'lucide-react'

const Skills = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const skillCategories = [
    {
      title: '게임 개발',
      icon: <Gamepad2 size={32} />,
      skills: ['HTML', 'CSS', 'JavaScript', 'Three.js', 'Phaser', 'WebSim'],
      color: 'from-blue-500 to-cyan-500'
    },
    {
      title: 'AI 활용',
      icon: <Brain size={32} />,
      skills: ['Windsurf', 'Gemini', 'GitHub Copilot', 'ChatGPT'],
      color: 'from-indigo-500 to-purple-500'
    },
    {
      title: '협업 도구',
      icon: <Wrench size={32} />,
      skills: ['GitHub', 'Notion', 'Figma'],
      color: 'from-orange-500 to-red-500'
    },
    {
      title: '디자인 도구',
      icon: <Palette size={32} />,
      skills: ['Figma', 'Miricanvas', 'Meshy', 'Canva'],
      color: 'from-pink-500 to-rose-500'
    },
    {
      title: '데이터베이스',
      icon: <Database size={32} />,
      skills: ['D1 DB'],
      color: 'from-green-500 to-emerald-500'
    },
    {
      title: '배포',
      icon: <Code2 size={32} />,
      skills: ['Cloudflare Pages'],
      color: 'from-purple-500 to-pink-500'
    }
  ]

  return (
    <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8 bg-black">
      <div className="max-w-7xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-center mb-4">
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Skills & Tools
            </span>
          </h2>
          <p className="text-center text-gray-400 mb-16">
            다양한 기술 스택과 도구를 활용하여 프로젝트를 완성했습니다.
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {skillCategories.map((category, index) => (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-6 hover:shadow-xl hover:shadow-primary/20 transition-all duration-300 border border-gray-800 hover:border-primary/50"
              >
                <div className={`inline-block p-3 rounded-xl bg-gradient-to-r ${category.color} mb-4`}>
                  {category.icon}
                </div>
                <h3 className="text-2xl font-bold mb-4">{category.title}</h3>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 bg-white/5 hover:bg-white/10 rounded-full text-sm border border-gray-700 hover:border-gray-600 transition-all duration-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Skills
