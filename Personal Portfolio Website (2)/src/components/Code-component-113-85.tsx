'use client';

import { useEffect, useState, useCallback } from 'react';
import { motion } from 'motion/react';

export function CustomCursor() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [isVisible, setIsVisible] = useState(true);

  const updateMousePosition = useCallback((e: MouseEvent) => {
    setMousePosition({ x: e.clientX, y: e.clientY });
  }, []);

  const handleMouseEnter = useCallback((e: MouseEvent) => {
    const target = e.target as HTMLElement;
    if (
      target.tagName === 'BUTTON' ||
      target.tagName === 'A' ||
      target.classList.contains('cursor-pointer') ||
      target.closest('button, a, [role="button"], .cursor-pointer')
    ) {
      setIsHovering(true);
    }
  }, []);

  const handleMouseLeave = useCallback((e: MouseEvent) => {
    const target = e.target as HTMLElement;
    if (
      target.tagName === 'BUTTON' ||
      target.tagName === 'A' ||
      target.classList.contains('cursor-pointer') ||
      target.closest('button, a, [role="button"], .cursor-pointer')
    ) {
      setIsHovering(false);
    }
  }, []);

  const handleMouseEnterWindow = useCallback(() => {
    setIsVisible(true);
  }, []);

  const handleMouseLeaveWindow = useCallback(() => {
    setIsVisible(false);
  }, []);

  useEffect(() => {
    // Hide default cursor
    document.body.style.cursor = 'none';
    
    // Throttle mousemove for better performance
    let rafId: number;
    const throttledUpdateMousePosition = (e: MouseEvent) => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        updateMousePosition(e);
        rafId = 0;
      });
    };

    // Add event listeners
    window.addEventListener('mousemove', throttledUpdateMousePosition, { passive: true });
    document.addEventListener('mouseenter', handleMouseEnter, { capture: true, passive: true });
    document.addEventListener('mouseleave', handleMouseLeave, { capture: true, passive: true });
    document.addEventListener('mouseenter', handleMouseEnterWindow, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeaveWindow, { passive: true });

    return () => {
      // Restore default cursor
      document.body.style.cursor = 'auto';
      
      // Clean up
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', throttledUpdateMousePosition);
      document.removeEventListener('mouseenter', handleMouseEnter, { capture: true });
      document.removeEventListener('mouseleave', handleMouseLeave, { capture: true });
      document.removeEventListener('mouseenter', handleMouseEnterWindow);
      document.removeEventListener('mouseleave', handleMouseLeaveWindow);
    };
  }, [updateMousePosition, handleMouseEnter, handleMouseLeave, handleMouseEnterWindow, handleMouseLeaveWindow]);

  if (!isVisible) return null;

  return (
    <>
      {/* Main cursor dot */}
      <motion.div
        className="fixed pointer-events-none z-[9999] mix-blend-difference"
        style={{
          left: mousePosition.x,
          top: mousePosition.y,
        }}
        animate={{
          scale: isHovering ? 0.5 : 1,
        }}
        transition={{
          type: "spring",
          stiffness: 500,
          damping: 28,
          mass: 0.5,
        }}
      >
        <div className="w-2 h-2 bg-gray-800 rounded-full -translate-x-1 -translate-y-1" />
      </motion.div>

      {/* Trailing circle */}
      <motion.div
        className="fixed pointer-events-none z-[9998]"
        animate={{
          x: mousePosition.x - 20,
          y: mousePosition.y - 20,
        }}
        transition={{
          type: "spring",
          stiffness: 150,
          damping: 15,
          mass: 0.2,
        }}
      >
        <motion.div
          className="w-10 h-10 border border-gray-400 rounded-full"
          animate={{
            scale: isHovering ? 1.5 : 1,
            opacity: isHovering ? 0.8 : 0.3,
          }}
          transition={{
            duration: 0.2,
          }}
        />
      </motion.div>
    </>
  );
}