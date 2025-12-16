import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Award, Users, Trophy } from 'lucide-react'

const Awards = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const awards = [
    {
      title: '캡스톤 졸업작품 우수상',
      organization: '대학교',
      date: '2025',
      teamName: '1조답게',
      members: ['박준서', '서예나', '이혜원'],
      description: 'EcoChaser 프로젝트로 캡스톤 졸업작품 우수상 수상',
      image: '/images/capstone-award.png',
      imageAlt: '캡스톤 졸업작품 우수상 수상',
      emoji: '🏆'
    }
  ]

  return (
    <section id="awards" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-gray-900 to-black">
      <div className="max-w-7xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-center mb-4">
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Awards
            </span>
          </h2>
          <p className="text-center text-gray-400 mb-16">
            수상 내역
          </p>

          <div className="space-y-8">
            {awards.map((award, index) => (
              <motion.div
                key={award.title}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl overflow-hidden border border-gray-700 hover:border-yellow-500/50 transition-all duration-300"
              >
                <div className="grid md:grid-cols-2 gap-8 items-center">
                  {/* 수상 정보 - 왼쪽 */}
                  <div className="p-4 sm:p-6 md:p-8 space-y-4 sm:space-y-6">
                    {/* 헤더 */}
                    <div className="flex items-center space-x-3 sm:space-x-4">
                      <div className="p-3 sm:p-4 bg-gradient-to-br from-yellow-500/20 to-orange-500/20 rounded-2xl">
                        <Trophy className="text-yellow-500" size={32} />
                      </div>
                      <div>
                        <h3 className="text-xl sm:text-2xl md:text-3xl font-bold mb-1">{award.title}</h3>
                        <p className="text-gray-400 text-sm sm:text-base md:text-lg">{award.organization} · {award.date}</p>
                      </div>
                    </div>

                    {/* 구분선 */}
                    <div className="border-t border-gray-700"></div>
                    
                    {/* 설명 */}
                    <p className="text-gray-300 text-sm sm:text-base md:text-lg leading-relaxed">{award.description}</p>

                    {/* 팀 정보 */}
                    <div className="bg-gray-800/50 rounded-xl p-5 space-y-4 border border-gray-700">
                      <div className="flex items-start space-x-3">
                        <Award className="text-primary mt-1" size={22} />
                        <div className="flex-1">
                          <span className="text-sm text-gray-400 block mb-1">팀명</span>
                          <p className="text-white font-bold text-lg sm:text-xl">{award.teamName}</p>
                        </div>
                      </div>

                      <div className="border-t border-gray-700/50"></div>

                      <div className="flex items-start space-x-3">
                        <Users className="text-secondary mt-1" size={22} />
                        <div className="flex-1">
                          <span className="text-sm text-gray-400 block mb-2">팀원</span>
                          <div className="flex flex-wrap gap-2">
                            {award.members.map((member) => (
                              <span
                                key={member}
                                className="px-4 py-2 bg-gradient-to-r from-primary/20 to-secondary/20 text-white rounded-lg text-sm font-medium border border-primary/30"
                              >
                                {member}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* 수상 이미지 - 오른쪽 */}
                  <div className="relative overflow-hidden flex items-center justify-center p-8">
                    <div className="w-full bg-gradient-to-br from-gray-800/50 to-gray-900/50 rounded-2xl p-6 border border-gray-700">
                      <img 
                        src={award.image} 
                        alt={award.imageAlt}
                        className="w-full h-auto object-contain hover:scale-[1.02] transition-transform duration-300 rounded-lg shadow-xl"
                        onError={(e) => {
                          e.target.style.display = 'none';
                          e.target.nextSibling.style.display = 'flex';
                        }}
                      />
                      <div className="hidden w-full h-full min-h-[300px] items-center justify-center bg-gradient-to-br from-yellow-500/20 to-orange-500/20 rounded-lg">
                        <span className="text-8xl">{award.emoji}</span>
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

export default Awards
