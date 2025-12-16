import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { ExternalLink, Github, Award } from 'lucide-react'

const Projects = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const projects = [
    {
      title: 'EcoChaser',
      type: 'Team Project',
      description: '지역별 다른 분리수거 정보 문제를 이해하기 쉽게 게임으로 만든 3D 인터랙티브 웹 게임',
      image: '/images/projects/ecochaser.png',
      imageAlt: 'EcoChaser 게임 스크린샷',
      emoji: '♻️',
      tags: ['Three.js', 'JavaScript', 'WebGL', 'Game Development'],
      myRole: '게임개발 및 디자인 총괄',
      contribution: [
        'Three.js를 활용한 3D 게임 환경 구축',
        '분리수거 규칙 데이터베이스 설계 및 구현',
        '인터랙티브한 게임 메커니즘 개발'
      ],
      problemSolving: {
        problem: '복잡한 지역별 분리수거 규칙을 사용자가 이해하기 어려움',
        approach: '게임화를 통한 학습 경험 제공',
        solution: '3D 인터랙티브 환경에서 실제 상황을 시뮬레이션하여 직관적으로 분리수거 방법을 학습할 수 있도록 구현',
        result: '사용자 참여도 향상 및 재미있는 학습 경험 제공'
      },
      github: 'https://github.com/junseo120906-design/MainEcoChaser',
      demo: 'https://42f29a4d.ecochaser.pages.dev/'
    }
  ]

  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-gray-900 to-black">
      <div className="max-w-[1400px] mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-center mb-4">
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Projects
            </span>
          </h2>
          <p className="text-center text-gray-400 mb-16">
            프로젝트
          </p>

          <div className="space-y-12">
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl overflow-hidden border border-gray-700 hover:border-primary/50 transition-all duration-300"
              >
                {/* 프로젝트 이미지 */}
                <div className="relative h-64 sm:h-80 md:h-[500px] bg-gray-800 overflow-hidden flex items-center justify-center">
                  <img 
                    src={project.image} 
                    alt={project.imageAlt}
                    className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-300"
                    onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.nextSibling.style.display = 'flex';
                    }}
                  />
                  <div className="hidden w-full h-full items-center justify-center bg-gradient-to-br from-primary/20 to-secondary/20">
                    <span className="text-8xl">{project.emoji}</span>
                  </div>
                  {project.type === 'Capstone Project' && (
                    <div className="absolute top-4 right-4 bg-yellow-500/90 backdrop-blur-sm px-3 py-1 rounded-full flex items-center space-x-1">
                      <Award size={16} />
                      <span className="text-sm font-bold text-black">Capstone</span>
                    </div>
                  )}
                </div>

                <div className="p-4 sm:p-6 md:p-8">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-2xl font-bold mb-2">{project.title}</h3>
                      <span className="text-sm text-primary font-semibold">{project.type}</span>
                    </div>
                    <div className="flex space-x-2">
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 bg-white/5 hover:bg-white/10 rounded-lg transition-colors"
                        >
                          <Github size={20} />
                        </a>
                      )}
                      {project.demo && (
                        <a
                          href={project.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 bg-white/5 hover:bg-white/10 rounded-lg transition-colors"
                        >
                          <ExternalLink size={20} />
                        </a>
                      )}
                    </div>
                  </div>

                  <p className="text-gray-400 mb-6">{project.description}</p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 bg-primary/20 text-primary rounded-full text-sm"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="space-y-6 border-t border-gray-700 pt-6">
                    <div>
                      <h4 className="text-lg font-semibold mb-2 text-secondary">
                        💼 역할: {project.myRole}
                      </h4>
                      <ul className="space-y-2">
                        {project.contribution.map((item, i) => (
                          <li key={i} className="text-gray-400 flex items-start">
                            <span className="text-primary mr-2">▸</span>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="bg-black/30 rounded-xl p-6 border border-gray-700">
                      <h4 className="text-lg font-semibold mb-4 text-yellow-500 flex items-center">
                        <span className="mr-2">🔥</span>
                        문제 해결 사례
                      </h4>
                      <div className="space-y-4">
                        <div>
                          <span className="text-sm font-semibold text-red-400">문제:</span>
                          <p className="text-gray-400 mt-1">{project.problemSolving.problem}</p>
                        </div>
                        <div>
                          <span className="text-sm font-semibold text-blue-400">접근:</span>
                          <p className="text-gray-400 mt-1">{project.problemSolving.approach}</p>
                        </div>
                        <div>
                          <span className="text-sm font-semibold text-green-400">해결:</span>
                          <p className="text-gray-400 mt-1">{project.problemSolving.solution}</p>
                        </div>
                        <div>
                          <span className="text-sm font-semibold text-purple-400">결과:</span>
                          <p className="text-gray-400 mt-1">{project.problemSolving.result}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Projects
