import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { Github, Folder, ArrowRight, ArrowLeft, ChevronDown, Code } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';

export function Projects() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [expandedTech, setExpandedTech] = useState<number | null>(null);

  const projects = [
    {
      title: 'Personal AI Assistant',
      description: 'An intelligent personal assistant powered by AI that can help with daily tasks, answer questions, and provide personalized recommendations. Features natural language processing and machine learning capabilities.',
      image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=500&h=300&fit=crop',
      technologies: ['Python', 'AI/ML', 'Natural Language Processing', 'APIs'],
      category: 'Artificial Intelligence',
      featured: true,
      links: {
        github: 'https://github.com/yameenaabbas/Personal-AI-Assistant'
      }
    },
    {
      title: 'Sorting Visualizer',
      description: 'An interactive web application that visualizes various sorting algorithms in real-time. Built with HTML, CSS, and JavaScript to help students understand how different sorting algorithms work through dynamic animations.',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=500&h=300&fit=crop',
      technologies: ['JavaScript', 'HTML5', 'CSS3', 'Algorithms'],
      category: 'Data Structures & Algorithms',
      featured: true,
      links: {
        github: 'https://github.com/yameenaabbas/SortingVisualizer'
      }
    },
    {
      title: 'Task Management App',
      description: 'A collaborative task management application with real-time updates, team collaboration features, and intuitive drag-and-drop interface.',
      image: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=500&h=300&fit=crop',
      technologies: ['React', 'TypeScript', 'Firebase', 'Tailwind CSS'],
      category: 'Frontend',
      featured: false,
      links: {
        github: 'https://github.com/yameenaabbas',
        live: 'https://example.com'
      }
    },
    {
      title: 'Portfolio Website',
      description: 'A responsive portfolio website showcasing my design and development skills with smooth animations and modern aesthetics.',
      image: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=500&h=300&fit=crop',
      technologies: ['React', 'Tailwind CSS', 'Framer Motion', 'Figma'],
      category: 'Design & Development',
      featured: false,
      links: {
        github: 'https://github.com/yameenaabbas',
        live: 'https://example.com'
      }
    }
  ];

  const categories = ['All', 'Data Structures & Algorithms', 'Artificial Intelligence', 'Frontend', 'Design & Development'];
  const filteredProjects = selectedCategory === 'All'
    ? projects
    : projects.filter(project => project.category === selectedCategory);

  const nextCard = () => {
    setCurrentIndex((prev) => (prev + 1) % filteredProjects.length);
    setExpandedTech(null);
  };

  const prevCard = () => {
    setCurrentIndex((prev) => (prev - 1 + filteredProjects.length) % filteredProjects.length);
    setExpandedTech(null);
  };

  const goToCard = (index: number) => {
    setCurrentIndex(index);
    setExpandedTech(null);
  };

  return (
    <section id="projects" className="py-20 bg-section-background min-h-screen flex items-center">
      <div className="container mx-auto px-6 max-w-6xl w-full">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <motion.div 
            className="inline-flex items-center gap-2 px-4 py-2 bg-stone-100 text-stone-600 rounded-full text-sm font-medium mb-6 shadow-sm border border-stone-200 cursor-pointer"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.4 }}
            whileHover={{ scale: 1.05 }}
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            >
              <Folder className="w-4 h-4" />
            </motion.div>
            My Projects
          </motion.div>

          <h2 className="text-4xl font-bold mt-4 text-gray-600">
            Work & Projects
          </h2>

          <div className="w-24 h-1 bg-gradient-to-r from-gray-500 to-gray-600 mx-auto rounded-full mt-4"></div>

          <p className="text-lg text-gray-600 mt-6 max-w-2xl mx-auto">
            A showcase of my latest projects, from full-stack applications to UI/UX designs,
            each crafted with attention to detail and modern best practices.
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          className="flex flex-wrap justify-center gap-4 mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          {categories.map(category => (
            <Button
              key={category}
              variant={selectedCategory === category ? 'default' : 'outline'}
              onClick={() => {
                setSelectedCategory(category);
                setCurrentIndex(0);
                setExpandedTech(null);
              }}
              className={`px-6 py-2 transition-all cursor-pointer ${
                selectedCategory === category
                  ? 'bg-gray-600 text-white'
                  : 'hover:bg-gray-100 hover:text-gray-700'
              }`}
            >
              {category}
            </Button>
          ))}
        </motion.div>

        {/* Project Display */}
        <div className="relative">
          {/* Navigation Controls */}
          <div className="flex justify-center gap-4 mb-8">
            <motion.button 
              onClick={prevCard} 
              className="w-12 h-12 bg-white border border-gray-300 rounded-full flex items-center justify-center text-gray-600 hover:bg-gray-600 hover:text-white shadow-lg cursor-pointer"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <ArrowLeft className="w-5 h-5" />
            </motion.button>
            <motion.button 
              onClick={nextCard} 
              className="w-12 h-12 bg-white border border-gray-300 rounded-full flex items-center justify-center text-gray-600 hover:bg-gray-600 hover:text-white shadow-lg cursor-pointer"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <ArrowRight className="w-5 h-5" />
            </motion.button>
          </div>

          {/* Single Project Card */}
          <div className="flex justify-center min-h-[450px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${selectedCategory}-${currentIndex}`}
                className="w-full max-w-3xl"
                initial={{ opacity: 0, x: 100, rotateY: 15 }}
                animate={{ opacity: 1, x: 0, rotateY: 0 }}
                exit={{ opacity: 0, x: -100, rotateY: -15 }}
                transition={{ 
                  duration: 0.5,
                  type: "spring",
                  stiffness: 100,
                  damping: 20
                }}
              >
                <motion.div
                  className="group relative perspective-1000"
                  whileHover={{ 
                    rotateY: 8,
                    rotateX: 8,
                    scale: 1.02
                  }}
                  transition={{ 
                    type: "spring", 
                    stiffness: 300, 
                    damping: 20 
                  }}
                >
                  <Card className="h-[450px] w-full max-w-3xl bg-white border border-gray-200 shadow-2xl hover:shadow-3xl transition-all duration-500 overflow-hidden rounded-2xl transform-gpu preserve-3d">
                    {/* Floating Project Image */}
                    <div className="relative overflow-hidden h-40 bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center">
                      <motion.div 
                        className="w-56 h-36 rounded-2xl overflow-hidden shadow-2xl border-4 border-white"
                        animate={{
                          y: [0, -8, 0],
                          rotate: [0, 2, -2, 0],
                        }}
                        transition={{
                          duration: 6,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }}
                      >
                        <img
                          src={filteredProjects[currentIndex]?.image}
                          alt={filteredProjects[currentIndex]?.title}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                        />
                      </motion.div>
                    </div>

                    {/* Enhanced Card Content */}
                    <CardHeader className="pb-4">
                      <div className="flex items-start justify-between">
                        <CardTitle className="text-xl font-bold text-gray-700 group-hover:text-gray-900 transition-colors">
                          {filteredProjects[currentIndex]?.title}
                        </CardTitle>
                        <motion.div 
                          className="text-xs text-gray-500 bg-gray-100 px-3 py-1 rounded-full font-medium"
                          whileHover={{ scale: 1.05 }}
                        >
                          {filteredProjects[currentIndex]?.category}
                        </motion.div>
                      </div>
                    </CardHeader>

                    <CardContent className="space-y-6">
                      <p className="text-gray-600 leading-relaxed text-sm line-clamp-2">
                        {filteredProjects[currentIndex]?.description}
                      </p>
                      
                      {/* Technologies Section */}
                      <div>
                        <motion.button
                          onClick={() => setExpandedTech(expandedTech === currentIndex ? null : currentIndex)}
                          className="flex items-center justify-between w-full p-4 bg-gradient-to-r from-stone-50 to-stone-100 rounded-xl border border-stone-200 hover:border-stone-300 transition-all duration-300 cursor-pointer"
                          whileHover={{ scale: 1.01 }}
                          whileTap={{ scale: 0.99 }}
                        >
                          <span className="font-semibold text-sm text-gray-700 flex items-center gap-2">
                            <Code className="w-4 h-4" />
                            Technologies Used
                          </span>
                          <motion.div
                            animate={{ rotate: expandedTech === currentIndex ? 180 : 0 }}
                            transition={{ duration: 0.3 }}
                          >
                            <ChevronDown className="w-4 h-4 text-gray-500" />
                          </motion.div>
                        </motion.button>
                        
                        <AnimatePresence>
                          {expandedTech === currentIndex && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: "auto" }}
                              exit={{ opacity: 0, height: 0 }}
                              transition={{ duration: 0.4, ease: "easeInOut" }}
                              className="overflow-hidden"
                            >
                              <motion.div 
                                className="pt-4 grid grid-cols-2 gap-3"
                                initial={{ y: -10 }}
                                animate={{ y: 0 }}
                                transition={{ delay: 0.1, duration: 0.3 }}
                              >
                                {filteredProjects[currentIndex]?.technologies.map((tech, techIndex) => (
                                  <motion.span
                                    key={tech}
                                    className="px-4 py-3 bg-white text-gray-700 text-xs font-semibold rounded-xl border border-gray-200 text-center hover:bg-stone-50 hover:border-stone-300 transition-all duration-300 shadow-sm cursor-pointer"
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: techIndex * 0.05, duration: 0.3 }}
                                    whileHover={{ scale: 1.05, y: -2 }}
                                  >
                                    {tech}
                                  </motion.span>
                                ))}
                              </motion.div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                      
                      {/* Action Button */}
                      <div className="pt-4">
                        {filteredProjects[currentIndex]?.links.github && (
                          <motion.div
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                          >
                            <Button 
                              size="lg" 
                              className="w-full bg-gradient-to-r from-gray-600 to-gray-700 hover:from-gray-700 hover:to-gray-800 text-white shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer" 
                              asChild
                            >
                              <a href={filteredProjects[currentIndex]?.links.github} target="_blank" rel="noopener noreferrer">
                                <Github className="w-4 h-4 mr-2" /> 
                                Explore Source Code
                                <ArrowRight className="w-4 h-4 ml-2" />
                              </a>
                            </Button>
                          </motion.div>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center gap-3 mt-8">
            {filteredProjects.map((_, index) => (
              <motion.button
                key={index}
                onClick={() => goToCard(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 cursor-pointer ${
                  currentIndex === index 
                    ? 'bg-gray-600 scale-125 shadow-lg' 
                    : 'bg-gray-300 hover:bg-gray-400 hover:scale-110'
                }`}
                whileHover={{ scale: currentIndex === index ? 1.25 : 1.2 }}
                whileTap={{ scale: 0.9 }}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
