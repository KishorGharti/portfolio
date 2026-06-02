import { motion } from 'framer-motion';
import Hero from '../sections/hero/Hero';
import About from '../sections/about/About';
import Skills from '../sections/skills/Skills';
import Projects from '../sections/projects/Projects';
import Contact from '../sections/contact/Contact';

const pageVariants = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { duration: 0.5 } },
};

const HomePage = () => {
  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
    >
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Contact />
    </motion.div>
  );
};

export default HomePage;
