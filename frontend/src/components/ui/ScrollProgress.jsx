import { motion, useSpring } from 'framer-motion';
import { useScrollProgress } from '../../hooks';

const ScrollProgress = () => {
  const progress = useScrollProgress();
  const scaleX = useSpring(progress / 100, { stiffness: 400, damping: 40 });

  return (
    <motion.div
      className="scroll-progress"
      style={{ scaleX }}
    />
  );
};

export default ScrollProgress;
