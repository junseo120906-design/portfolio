import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

const About = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-black to-gray-900">
      <div className="max-w-7xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-center mb-16">
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              About Me
            </span>
          </h2>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="space-y-6"
            >
              <h3 className="text-2xl sm:text-3xl font-bold">나를 소개합니다</h3>
              <p className="text-gray-400 leading-relaxed">
                안녕하세요! 풀스택 개발자를 꿈꾸는 학생 박준서입니다. 캡스톤 프로젝트에서 겪은 수차례의 실패에도 굴하지 않고 'Three.js'로 기술을 전환해 끝까지 완주해냈듯, 어떤 난관도 집요하게 돌파하는 문제 해결력을 갖췄습니다.
              </p>
              <p className="text-gray-400 leading-relaxed">
                새로운 기술을 배우는 것을 즐기며, 팀과의 협업을 통해 더 나은 결과물을 만들어내는 것을 중요하게 생각합니다.
                끊임없이 성장하며, 실용적이고 확장 가능한 솔루션을 제공하기 위해 노력하고 있습니다.
              </p>
              <div className="flex flex-wrap gap-4 pt-4">
                <div className="px-4 py-2 bg-primary/20 rounded-full">
                  <span className="text-sm">🎯 문제 해결 지향</span>
                </div>
                <div className="px-4 py-2 bg-secondary/20 rounded-full">
                  <span className="text-sm">💡 빠른 학습 능력</span>
                </div>
                <div className="px-4 py-2 bg-pink-500/20 rounded-full">
                  <span className="text-sm">🤝 팀워크 중시</span>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="relative mt-8"
            >
              <div className="aspect-square rounded-2xl bg-gradient-to-br from-primary/20 to-secondary/20 backdrop-blur-sm overflow-hidden border border-gray-700">
                <img 
                  src="/images/profile.png" 
                  alt="박준서 프로필"
                  className="w-full h-full object-cover object-[center_15%]"
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.nextSibling.style.display = 'flex';
                  }}
                />
                <div className="hidden w-full h-full items-center justify-center p-8">
                  <div className="text-center space-y-4">
                    <div className="text-6xl mb-4">👨‍💻</div>
                    <h4 className="text-2xl font-bold">Full Stack Developer</h4>
                    <p className="text-gray-400">창의적 문제 해결자</p>
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-6 -right-6 bg-gradient-to-r from-primary to-secondary rounded-xl p-4 shadow-lg">
                <p className="font-bold text-sm">Full Stack dreamer student</p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default About
