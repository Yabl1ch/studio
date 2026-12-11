import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export const bentoSpringTransition = {
  type: 'spring' as const,
  stiffness: 320,
  damping: 26,
  mass: 0.8,
};

interface RevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
  immediate?: boolean;
}

export function Reveal({ children, delay = 0, className = '', immediate = false }: RevealProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  const initial = { opacity: 0, y: 16, scale: 0.985, filter: 'blur(8px)' };
  const visible = { opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' };

  if (immediate) {
    return (
      <motion.div
        className={className}
        initial={initial}
        animate={visible}
        transition={{
          duration: 0.56,
          delay,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      className={className}
      initial={initial}
      whileInView={visible}
      viewport={{ once: true, amount: 0.08 }}
      transition={{
        duration: 0.54,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  );
}
