'use client';

import { useEffect, useState, useCallback } from 'react';
import { motion } from 'motion/react';

export function GlobalCursor() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  const updateMousePosition = useCallback((e: MouseEvent) => {
    setMousePosition({ x: e.clientX, y: e.clientY });
  }, []);

  const handleMouseEnter = useCallback((e: MouseEvent) => {
    const target = e.target as HTMLElement;
    if (
      target.tagName === 'BUTTON' ||
      target.tagName === 'A' ||
      target.classList.contains('cursor-pointer') ||
      target.closest('button, a, [role="button"]')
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
      target.closest('button, a, [role="button"]')
    ) {
      setIsHovering(false);
    }
  }, []);

  useEffect(() => {
    // Throttle mousemove to reduce performance impact
    let rafId: number;
    const throttledUpdateMousePosition = (e: MouseEvent) => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        updateMousePosition(e);
        rafId = 0;
      });
    };

    window.addEventListener('mousemove', throttledUpdateMousePosition, { passive: true });
    document.addEventListener('mouseenter', handleMouseEnter, { capture: true, passive: true });
    document.addEventListener('mouseleave', handleMouseLeave, { capture: true, passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', throttledUpdateMousePosition);
      document.removeEventListener('mouseenter', handleMouseEnter, { capture: true });
      document.removeEventListener('mouseleave', handleMouseLeave, { capture: true });
    };
  }, [updateMousePosition, handleMouseEnter, handleMouseLeave]);

  return (
    <motion.div
      className="fixed pointer-events-none z-50"
      style={{
        left: mousePosition.x - 8,
        top: mousePosition.y - 8,
      }}
      transition={{
        type: "spring",
        stiffness: 150,
        damping: 15,
        mass: 0.1,
      }}
    >
      <motion.div
        className="w-4 h-4 rounded-full"
        style={{
          background: isHovering ? 'rgba(107, 114, 128, 0.8)' : 'rgba(156, 163, 175, 0.6)',
          boxShadow: isHovering ? '0 0 15px rgba(107, 114, 128, 0.4)' : '0 0 8px rgba(156, 163, 175, 0.3)',
        }}
        animate={{
          scale: isHovering ? 2 : 1,
        }}
        transition={{
          duration: 0.2,
        }}
      />
    </motion.div>
  );
}