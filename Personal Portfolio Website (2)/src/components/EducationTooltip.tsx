import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';

interface EducationTooltipProps {
  src: string;
  alt: string;
  name: string;
  qualification: string;
  year: string;
  badge: string;
  details: {
    status: string;
    period: string;
    title: string;
    field: string;
    institution: string;
    location: string;
    score: string;
    scoreLabel: string;
  };
}

export function EducationTooltip({
  src,
  alt,
  name,
  qualification,
  year,
  badge,
  details
}: EducationTooltipProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      className="relative group cursor-pointer"
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5, duration: 0.6 }}
    >
      <img
        src={src}
        alt={alt}
        className="w-80 h-80 object-cover transition-all duration-500 rounded-2xl shadow-2xl"
      />
      <motion.div
        className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-2 rounded-full text-gray-700 font-semibold text-sm shadow-lg"
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.5 }}
      >
        {badge}
      </motion.div>
      
      {/* Popup */}
      <AnimatePresence>
        {isHovered && (
          <motion.div
            className="absolute -bottom-20 left-1/2 transform -translate-x-1/2 w-96 z-20"
            initial={{ opacity: 0, y: 20, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.8 }}
            transition={{ duration: 0.3, type: "spring", stiffness: 300 }}
          >
            <div className="bg-white/95 backdrop-blur-xl rounded-2xl p-6 shadow-2xl border border-gray-300">
              <div className="flex items-center gap-3 mb-3">
                <span className="bg-gray-100 text-gray-700 text-xs font-semibold rounded-full px-3 py-1">
                  {details.status}
                </span>
                <span className="text-gray-500 text-sm">{details.period}</span>
              </div>
              <h4 className="text-lg font-bold text-gray-800 mb-1">
                {details.title}
              </h4>
              <p className="text-md font-semibold text-gray-700 mb-2">
                {details.field}
              </p>
              <p className="text-gray-600 text-sm mb-2">
                {details.institution}
              </p>
              <p className="text-gray-500 text-xs mb-3">
                {details.location}
              </p>
              <div className="flex items-center gap-2">
                <span className="text-gray-500 text-sm">{details.scoreLabel}:</span>
                <span className="text-lg font-bold text-gray-700">{details.score}</span>
              </div>
            </div>
            {/* Arrow pointer */}
            <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 w-4 h-4 bg-white/95 rotate-45 border-l border-t border-gray-200" />
          </motion.div>
        )}
      </AnimatePresence>
      <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 w-4 h-4 bg-gray-700 rounded-full shadow-lg border-4 border-white z-10" />
    </motion.div>
  );
}