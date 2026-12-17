import { motion, useScroll, useSpring } from 'framer-motion'

export default function ScrollProgress({ reduced }: { reduced: boolean }) {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 28, mass: 0.2 })

  return (
    <div className="scroll-progress" aria-hidden="true">
      <motion.span
        className="scroll-progress__bar"
        style={{ scaleX: reduced ? scrollYProgress : scaleX, transformOrigin: '0% 50%' }}
      />
    </div>
  )
}
