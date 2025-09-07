import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { Calendar, MapPin, Users, Code2, Briefcase, ChevronDown, Star, TrendingUp } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';

export function Experience() {
  const [expandedCard, setExpandedCard] = useState<number | null>(null);

  const experiences = [
    {
      title: 'Frontend Development Intern',
      company: 'IT Orange Solutions',
      location: 'Lucknow',
      period: 'Jun 2025 - Present',
      type: 'Internship',
      icon: <Code2 className="w-5 h-5" />,
      color: 'from-gray-500 to-gray-600',
      description: 'Developing responsive web applications and collaborating with design teams.',
      responsibilities: [
        'Engineered responsive web applications using HTML, CSS, and JavaScript, optimizing for performance and cross-device compatibility',
        'Collaborated closely with UI/UX teams to craft modern, intuitive user interfaces with pixel-perfect precision',
        'Integrated and visualized backend data through REST APIs, enabling real-time content updates',
      ],
      skills: ['React', 'JavaScript', 'CSS', 'REST APIs', 'Responsive Design'],
      achievements: ['Improved page load speed by 40%', 'Successfully delivered 8+ projects'],
      impact: 'Enhanced user experience for 10,000+ daily active users'
    },
    {
      title: 'Internship Coordination Team Lead',
      company: 'Training and Placement Cell, University of Lucknow',
      location: 'Lucknow',
      period: 'Jan 2025 - Present',
      type: 'Leadership',
      icon: <Users className="w-5 h-5" />,
      color: 'from-gray-600 to-gray-700',
      description: 'Leading placement coordination efforts and conducting professional development workshops.',
      responsibilities: [
        'Spearheaded placement efforts for over 100+ students, achieving a notable 30% increase in internship conversions',
        'Designed and conducted engaging workshops on resume building, portfolio design, and mock interviews',
        'Demonstrated exceptional leadership, coordination, and communication skills across departments and with corporate stakeholders',
      ],
      skills: ['Leadership', 'Workshop Design', 'Communication', 'Project Management'],
      achievements: ['30% increase in placement rate', 'Conducted 15+ workshops', 'Mentored 100+ students'],
      impact: 'Directly contributed to career growth of 100+ students'
    }
  ];

  const toggleExpanded = (index: number) => {
    setExpandedCard(expandedCard === index ? null : index);
  };

  return (
    <section id="experience" className="py-28 bg-section-background">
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
              <Briefcase className="w-4 h-4" />
            </motion.div>
            Professional Experience
          </motion.div>
          
          <motion.h2 
            className="text-4xl lg:text-5xl font-bold mb-4 text-gray-600"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            My Professional Journey
          </motion.h2>
          
          <motion.div 
            className="w-24 h-1 bg-gradient-to-r from-stone-500 to-stone-600 mx-auto rounded-full mb-6"
            initial={{ width: 0 }}
            whileInView={{ width: 96 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          />
          
          <motion.p 
            className="text-lg text-gray-600 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            Building expertise through hands-on experience in frontend development 
            and leadership roles that shape the future of technology.
          </motion.p>
        </motion.div>

        {/* Dynamic Stats */}
        <motion.div
          className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          {[
            { label: 'Projects Delivered', value: '8+', icon: <Code2 className="w-5 h-5" /> },
            { label: 'Students Mentored', value: '100+', icon: <Users className="w-5 h-5" /> },
            { label: 'Workshops Conducted', value: '15+', icon: <Star className="w-5 h-5" /> },
            { label: 'Performance Improvement', value: '40%', icon: <TrendingUp className="w-5 h-5" /> }
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              className="bg-white p-6 rounded-xl shadow-md border border-gray-200 text-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
            >
              <motion.div
                className="w-12 h-12 bg-gradient-to-r from-gray-500 to-gray-600 rounded-full flex items-center justify-center text-white mx-auto mb-3"
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.5 }}
              >
                {stat.icon}
              </motion.div>
              <motion.div
                className="text-2xl font-bold text-gray-800 mb-1"
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                transition={{ delay: index * 0.1 + 0.3, type: "spring", stiffness: 500 }}
              >
                {stat.value}
              </motion.div>
              <div className="text-sm text-gray-600">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Experience Cards - Enhanced with Horizontal Expansion */}
        <div className="relative w-full">
          <AnimatePresence mode="wait">
            {expandedCard === null ? (
              <motion.div
                key="grid"
                className="grid md:grid-cols-2 gap-8"
                initial={{ opacity: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
              >
                {experiences.map((exp, index) => (
                  <motion.div
                    key={index}
                    className="relative"
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.2, duration: 0.6 }}
                    whileHover={{ y: -10 }}
                  >
              <Card className="h-full bg-white border border-gray-200 shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden rounded-xl">
                {/* Animated Background Gradient */}
                <motion.div
                  className={`absolute top-0 left-0 right-0 h-2 bg-gradient-to-r ${exp.color}`}
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  transition={{ delay: index * 0.2 + 0.5, duration: 0.8 }}
                />

                {/* Card Header */}
                <CardHeader className="pb-4">
                  <div className="flex items-start gap-4">
                    <motion.div 
                      className={`w-16 h-16 bg-gradient-to-r ${exp.color} rounded-xl flex items-center justify-center text-white shadow-lg`}
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      transition={{ type: "spring", stiffness: 400, damping: 10 }}
                    >
                      {exp.icon}
                    </motion.div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <CardTitle className="text-xl lg:text-2xl text-gray-800 leading-tight">{exp.title}</CardTitle>
                        <motion.div 
                          className="inline-flex items-center px-3 py-1 bg-gray-500/10 text-gray-600 text-xs font-medium rounded-full border border-gray-500/20"
                          whileHover={{ scale: 1.05 }}
                        >
                          {exp.type}
                        </motion.div>
                      </div>
                      <h4 className="font-semibold text-gray-600 mb-2">{exp.company}</h4>
                      <div className="flex flex-col gap-1 text-sm text-gray-600">
                        <div className="flex items-center"><Calendar className="w-4 h-4 mr-2" />{exp.period}</div>
                        <div className="flex items-center"><MapPin className="w-4 h-4 mr-2" />{exp.location}</div>
                      </div>
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="space-y-6">
                  {/* Description */}
                  <motion.p 
                    className="text-gray-600 leading-relaxed"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: index * 0.2 + 0.8, duration: 0.6 }}
                  >
                    {exp.description}
                  </motion.p>

                  {/* Impact Highlight */}
                  <motion.div
                    className="bg-gradient-to-r from-gray-50 to-gray-100 p-4 rounded-lg border border-gray-200"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.2 + 1, duration: 0.6 }}
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <TrendingUp className="w-4 h-4 text-gray-600" />
                      <span className="font-semibold text-gray-700 text-sm">Impact</span>
                    </div>
                    <p className="text-sm text-gray-700">{exp.impact}</p>
                  </motion.div>

                  {/* Expandable Content */}
                  <div>
                    <Button
                      variant="ghost"
                      onClick={() => toggleExpanded(index)}
                      className="w-full justify-between text-gray-600 hover:text-gray-700 hover:bg-gray-50 p-0 h-auto py-2"
                    >
                      <span className="font-medium">View Responsibilities</span>
                      <motion.div
                        animate={{ rotate: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <ChevronDown className="w-4 h-4" />
                      </motion.div>
                    </Button>

                  </div>
                </CardContent>
              </Card>
            </motion.div>
                  ))}
                </motion.div>
              ) : (
                <motion.div
                  key="expanded"
                  className="w-full"
                  initial={{ opacity: 0, rotateY: -15, scale: 0.9 }}
                  animate={{ opacity: 1, rotateY: 0, scale: 1 }}
                  exit={{ opacity: 0, rotateY: 15, scale: 0.9 }}
                  transition={{ duration: 0.6, ease: "easeInOut" }}
                  style={{ perspective: "1000px" }}
                >
                  {/* Expanded Experience Card */}
                  <Card className="w-full bg-white border border-gray-200 shadow-2xl rounded-2xl overflow-hidden">
                    {/* Header with Back Button */}
                    <div className="bg-gradient-to-r from-gray-600 to-gray-700 text-white p-6">
                      <div className="flex items-center justify-between mb-4">
                        <Button
                          variant="ghost"
                          onClick={() => setExpandedCard(null)}
                          className="text-white hover:bg-white/20 p-2"
                        >
                          <motion.div
                            whileHover={{ x: -3 }}
                            transition={{ duration: 0.2 }}
                          >
                            ← Back to All Experiences
                          </motion.div>
                        </Button>
                        <div className="flex gap-2">
                          {experiences.map((_, index) => (
                            <div
                              key={index}
                              className={`w-3 h-3 rounded-full transition-all ${
                                expandedCard === index ? 'bg-white' : 'bg-white/30'
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                      
                      <div className="flex items-start gap-6">
                        <motion.div 
                          className={`w-20 h-20 bg-white/20 rounded-xl flex items-center justify-center text-white shadow-lg`}
                          whileHover={{ scale: 1.1, rotate: 5 }}
                          transition={{ type: "spring", stiffness: 400, damping: 10 }}
                        >
                          {experiences[expandedCard].icon}
                          {experiences[expandedCard].icon}
                        </motion.div>
                        <div className="flex-1">
                          <h3 className="text-2xl font-bold mb-2">{experiences[expandedCard].title}</h3>
                          <h4 className="text-xl font-semibold text-white/90 mb-3">{experiences[expandedCard].company}</h4>
                          <div className="flex flex-wrap gap-4 text-sm text-white/80">
                            <div className="flex items-center gap-2">
                              <Calendar className="w-4 h-4" />
                              {experiences[expandedCard].period}
                            </div>
                            <div className="flex items-center gap-2">
                              <MapPin className="w-4 h-4" />
                              {experiences[expandedCard].location}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Detailed Content */}
                    <div className="p-8 space-y-8">
                      {/* Impact Section */}
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2, duration: 0.6 }}
                        className="bg-gradient-to-r from-gray-50 to-gray-100 p-6 rounded-xl border border-gray-200"
                      >
                        <div className="flex items-center gap-3 mb-4">
                          <TrendingUp className="w-6 h-6 text-gray-600" />
                          <h5 className="text-xl font-bold text-gray-800">Impact & Results</h5>
                        </div>
                        <p className="text-gray-700 text-lg leading-relaxed">{experiences[expandedCard].impact}</p>
                      </motion.div>

                      <div className="grid lg:grid-cols-2 gap-8">
                        {/* Responsibilities */}
                        <motion.div
                          initial={{ opacity: 0, x: -30 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.3, duration: 0.6 }}
                          className="space-y-4"
                        >
                          <h5 className="text-xl font-bold text-gray-800 flex items-center gap-3">
                            <div className="w-4 h-4 bg-gray-600 rounded-full" />
                            Key Responsibilities
                          </h5>
                          <ul className="space-y-4">
                            {experiences[expandedCard].responsibilities.map((resp, idx) => (
                              <motion.li 
                                key={idx} 
                                className="flex items-start gap-3 text-gray-700 leading-relaxed p-4 bg-white rounded-lg border border-gray-100 hover:shadow-md transition-all"
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.4 + (0.1 * idx), duration: 0.4 }}
                                whileHover={{ x: 5, transition: { duration: 0.2 } }}
                              >
                                <div className="w-2 h-2 bg-gray-400 rounded-full mt-3 flex-shrink-0" />
                                <span>{resp}</span>
                              </motion.li>
                            ))}
                          </ul>
                        </motion.div>

                        {/* Skills & Achievements */}
                        <motion.div
                          initial={{ opacity: 0, x: 30 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.4, duration: 0.6 }}
                          className="space-y-8"
                        >
                          {/* Skills */}
                          <div>
                            <h5 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-3">
                              <div className="w-4 h-4 bg-gray-600 rounded-full" />
                              Technologies & Skills
                            </h5>
                            <div className="flex flex-wrap gap-3">
                              {experiences[expandedCard].skills.map((skill, idx) => (
                                <motion.span
                                  key={idx}
                                  className="px-4 py-3 bg-gradient-to-r from-gray-600 to-gray-700 text-white text-sm font-medium rounded-full hover:shadow-lg transition-all"
                                  initial={{ opacity: 0, scale: 0 }}
                                  animate={{ opacity: 1, scale: 1 }}
                                  transition={{ delay: 0.5 + (0.05 * idx), duration: 0.4 }}
                                  whileHover={{ scale: 1.1, y: -2 }}
                                >
                                  {skill}
                                </motion.span>
                              ))}
                            </div>
                          </div>

                          {/* Achievements */}
                          <div>
                            <h5 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-3">
                              <div className="w-4 h-4 bg-gray-700 rounded-full" />
                              Key Achievements
                            </h5>
                            <ul className="space-y-3">
                              {experiences[expandedCard].achievements.map((ach, idx) => (
                                <motion.li 
                                  key={idx} 
                                  className="flex items-center gap-3 text-gray-700 p-4 bg-white rounded-lg border border-gray-100 hover:shadow-md transition-all"
                                  initial={{ opacity: 0, y: 20 }}
                                  animate={{ opacity: 1, y: 0 }}
                                  transition={{ delay: 0.6 + (0.1 * idx), duration: 0.4 }}
                                  whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
                                >
                                  <div className="w-2 h-2 bg-gray-700 rounded-full" />
                                  <span className="font-medium">{ach}</span>
                                </motion.li>
                              ))}
                            </ul>
                          </div>
                        </motion.div>
                      </div>

                      {/* Navigation for Future Experiences */}
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.8, duration: 0.6 }}
                        className="flex justify-center pt-8"
                      >
                        <div className="flex gap-4">
                          {experiences.map((_, index) => (
                            <motion.button
                              key={index}
                              onClick={() => setExpandedCard(index)}
                              className={`px-6 py-3 rounded-xl font-medium transition-all ${
                                expandedCard === index 
                                  ? 'bg-gray-600 text-white shadow-lg' 
                                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                              }`}
                              whileHover={{ scale: 1.05 }}
                              whileTap={{ scale: 0.95 }}
                            >
                              Experience {index + 1}
                            </motion.button>
                          ))}
                        </div>
                      </motion.div>
                    </div>
                  </Card>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
      </div>
    </section>
  );
}