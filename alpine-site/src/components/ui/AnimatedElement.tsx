import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

interface AnimatedElementProps {
  children: React.ReactNode
  className?: string
  delay?: number
}

export default function AnimatedElement({ children, className = '', delay = 0 }: AnimatedElementProps) {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
    rootMargin: '-50px',
  })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, ease: 'easeOut', delay }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
