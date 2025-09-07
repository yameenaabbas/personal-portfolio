import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  GraduationCap,
  Code,
  Palette,
  Heart,
  Users,
} from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import newProfileImage from "figma:asset/bffb714f70768db2195a9a14d9d4d4d34fe6ed7e.png";

export function About() {
  const [hoveredEducation, setHoveredEducation] = useState<string | null>(null);

  return (
    <section id="about" className="py-20 bg-section-background-alt">
      <div className="container mx-auto px-6 max-w-7xl">
        {/* Section Header */}
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <motion.div
            className="inline-flex items-center gap-2 px-4 py-2 bg-stone-100 text-stone-600 rounded-full text-sm font-medium mb-6 shadow-sm border border-stone-200"
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 400, damping: 10 }}
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            >
              <Heart className="w-4 h-4" />
            </motion.div>
            About Me
          </motion.div>

          <motion.h2
            className="text-4xl lg:text-5xl font-bold mb-4 text-gray-600"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            Crafting digital experiences that matter
          </motion.h2>

          <motion.div
            className="w-24 h-1 bg-gradient-to-r from-stone-500 to-stone-600 mx-auto rounded-full mb-6"
            initial={{ width: 0 }}
            whileInView={{ width: 96 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          />

          <motion.p
            className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            I see technology as a language of creativity—where ideas evolve into experiences that feel alive.
            With mastery in <span className="text-gray-700 font-semibold">next-gen web development</span>,{" "}
            <span className="text-gray-700 font-semibold">immersive UI/UX design</span>, and{" "}
            <span className="text-gray-700 font-semibold">intelligent problem-solving</span>, I shape digital
            solutions that anticipate needs before they're spoken. Every project is not just code or design—it's a
            fusion of innovation, accessibility, and artistry, built to spark curiosity, empower users, and redefine
            how we interact with the digital world.
          </motion.p>
        </motion.div>

        {/* Skills Overview */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          {[
            {
              icon: <Code className="w-8 h-8" />,
              title: "Development",
              description:
                "Frontend expertise with React, JavaScript, and modern web technologies",
              skills: [
                "React",
                "JavaScript",
                "TypeScript",
                "Node.js",
              ],
            },
            {
              icon: <Palette className="w-8 h-8" />,
              title: "Design",
              description:
                "UI/UX design with focus on user experience and visual aesthetics",
              skills: [
                "Figma",
                "Adobe XD",
                "UI/UX",
                "Prototyping",
              ],
            },
            {
              icon: <Users className="w-8 h-8" />,
              title: "Leadership",
              description:
                "Team coordination and mentoring with proven track record",
              skills: [
                "Team Lead",
                "Mentoring",
                "Project Management",
                "Communication",
              ],
            },
          ].map((item, index) => (
            <motion.div
              key={item.title}
              className="bg-white p-8 rounded-xl shadow-lg border border-gray-200"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{
                y: -5,
                transition: { duration: 0.2 },
              }}
            >
              <motion.div
                className="w-16 h-16 bg-gradient-to-r from-gray-500 to-gray-600 rounded-xl flex items-center justify-center text-white mb-4"
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.5 }}
              >
                {item.icon}
              </motion.div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">
                {item.title}
              </h3>
              <p className="text-gray-600 mb-4">
                {item.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {item.skills.map((skill, skillIndex) => (
                  <span
                    key={skillIndex}
                    className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Photo Gallery - Educational Journey */}
        <div className="border-t border-gray-300 pt-20 w-full">
          <div className="text-center mb-20">
            <motion.div
              className="w-20 h-20 bg-gradient-to-r from-gray-600 to-gray-700 rounded-2xl flex items-center justify-center text-white shadow-lg mx-auto mb-6"
              whileHover={{ scale: 1.1, rotate: 5 }}
              transition={{ type: "spring", stiffness: 400, damping: 10 }}
            >
              <GraduationCap className="w-10 h-10" />
            </motion.div>
            <motion.h3
              className="text-4xl font-bold text-gray-700 mb-4"
              initial={{ y: -20 }}
              whileInView={{ y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              My Educational Journey 
            </motion.h3>
            <p className="text-gray-500 text-lg">
              Hover over each stage to explore my academic and personal path
            </p>
          </div>

          {/* Three Column Layout with Proper Spacing */}
         <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center justify-center max-w-5xl mx-auto">
            
             {/* University */}
  <motion.div
    className="relative group cursor-pointer flex flex-col items-center"
    onHoverStart={() => setHoveredEducation("university")}
    onHoverEnd={() => setHoveredEducation(null)}
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.3, duration: 0.6 }}
            >
              <div className="relative mb-4">
                <ImageWithFallback
                  src="https://www.hindustantimes.com/ht-img/img/2024/02/07/1600x900/The-proposed-main-gate-of-Lucknow-University---Sou_1707323360013.jpg"
                  alt="University of Lucknow"
                  className="w-72 h-72 object-cover rounded-2xl shadow-2xl group-hover:shadow-3xl transition-all duration-500 group-hover:scale-105"
                />
                <motion.div
                  className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-2 rounded-full text-gray-700 font-semibold text-sm shadow-lg"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 }}
                >
                  🏛️ University
                </motion.div>
              </div>

              <AnimatePresence>
                {hoveredEducation === "university" && (
                  <motion.div
                    className="absolute -bottom-24 left-1/2 transform -translate-x-1/2 w-96 z-20"
                    initial={{ opacity: 0, y: 20, scale: 0.8 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 20, scale: 0.8 }}
                    transition={{ duration: 0.3, type: "spring", stiffness: 300 }}
                  >
                    <div className="bg-white/95 backdrop-blur-xl rounded-2xl p-6 shadow-2xl border border-gray-300">
                      <div className="flex items-center gap-3 mb-3">
                        <span className="bg-gray-100 text-gray-700 text-xs font-semibold rounded-full px-3 py-1">
                          Currently Pursuing
                        </span>
                        <span className="text-gray-500 text-sm">2021 - 2027</span>
                      </div>
                      <h4 className="text-lg font-bold text-gray-800 mb-1">Bachelor of Technology</h4>
                      <p className="text-md font-semibold text-gray-700 mb-2">Computer Science Engineering</p>
                      <p className="text-gray-600 text-sm mb-2">University of Lucknow</p>
                      <p className="text-gray-500 text-xs mb-3">Lucknow, Uttar Pradesh</p>
                      <div className="flex items-center gap-2">
                        <span className="text-gray-500 text-sm">CGPA:</span>
                        <span className="text-lg font-bold text-gray-700">8.35</span>
                      </div>
                    </div>
                    <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 w-4 h-4 bg-white/95 rotate-45 border-l border-t border-gray-200" />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>

           
  {/* School */}
  <motion.div
    className="relative group cursor-pointer flex flex-col items-center"
    onHoverStart={() => setHoveredEducation("school")}
    onHoverEnd={() => setHoveredEducation(null)}
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.7, duration: 0.6 }}
            >
              <div className="relative mb-4">
                <ImageWithFallback
                  src="https://uniformapp.in/blog/wp-content/uploads/2019/07/CMS-1212-1024x576.png"
                  alt="City Montessori School"
                  className="w-72 h-72 object-cover rounded-2xl shadow-2xl group-hover:shadow-3xl transition-all duration-500 group-hover:scale-105"
                />
                <motion.div
                  className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-2 rounded-full text-gray-700 font-semibold text-sm shadow-lg"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.6 }}
                >
                  🏫 School
                </motion.div>
              </div>

              <AnimatePresence>
                {hoveredEducation === "school" && (
                  <motion.div
                    className="absolute -bottom-24 left-1/2 transform -translate-x-1/2 w-96 z-20"
                    initial={{ opacity: 0, y: 20, scale: 0.8 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 20, scale: 0.8 }}
                    transition={{ duration: 0.3, type: "spring", stiffness: 300 }}
                  >
                    <div className="bg-white/95 backdrop-blur-xl rounded-2xl p-6 shadow-2xl border border-gray-300">
                      <div className="flex items-center gap-3 mb-3">
                        <span className="bg-gray-100 text-gray-700 text-xs font-semibold rounded-full px-3 py-1">
                          Completed
                        </span>
                        <span className="text-gray-500 text-sm">2020 - 2022</span>
                      </div>
                      <h4 className="text-lg font-bold text-gray-800 mb-1">Higher Secondary Education</h4>
                      <p className="text-md font-semibold text-gray-700 mb-2">Science (PCM - Physics, Chemistry, Mathematics)</p>
                      <p className="text-gray-600 text-sm mb-2">City Montessori School</p>
                      <p className="text-gray-500 text-xs mb-3">Lucknow, Uttar Pradesh</p>
                      <div className="flex items-center gap-2">
                        <span className="text-gray-500 text-sm">Score:</span>
                        <span className="text-lg font-bold text-gray-700">94%</span>
                      </div>
                    </div>
                    <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 w-4 h-4 bg-white/95 rotate-45 border-l border-t border-gray-200" />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}