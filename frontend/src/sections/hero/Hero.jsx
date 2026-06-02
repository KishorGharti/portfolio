import { Suspense, lazy } from 'react';
import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import { FiArrowRight, FiDownload, FiMessageCircle } from 'react-icons/fi';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { SOCIAL_LINKS } from '../../constants';

const HeroScene = lazy(() => import('../../components/three/HeroScene'));

const Hero = () => {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      {/* 3D Background Scene */}
      <div className="absolute inset-0 z-0">
        <Suspense fallback={
          <div className="absolute inset-0 bg-grid bg-grid-pattern opacity-30" />
        }>
          <HeroScene />
        </Suspense>
      </div>

      {/* Gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-dark-950/60 via-transparent to-dark-950 z-10" />
      <div className="absolute inset-0 bg-gradient-to-r from-dark-950/80 via-transparent to-transparent z-10" />

      {/* Content */}
      <div className="container-custom relative z-20 pt-24 pb-20">
        <div className="max-w-3xl">
          {/* Status badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex items-center gap-3 mb-8"
          >
            <div className="flex items-center gap-2 px-4 py-2 glass rounded-full border border-green-500/20">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <span className="font-mono text-xs text-green-400 tracking-widest">AVAILABLE FOR WORK</span>
            </div>
          </motion.div>

          {/* Name */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <h1 className="font-display leading-none mb-2">
              <span className="block text-slate-400 text-2xl sm:text-3xl font-medium mb-3 tracking-widest uppercase">
                Hello, I'm
              </span>
              <span className="block text-white text-6xl sm:text-7xl lg:text-8xl font-bold tracking-tight">
                Kishor
              </span>
              <span className="block gradient-text text-6xl sm:text-7xl lg:text-8xl font-bold tracking-tight">
                Gharti
              </span>
            </h1>
          </motion.div>

          {/* Typing animation */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mt-6 mb-8 flex items-center gap-3"
          >
            <span className="font-mono text-slate-500 text-lg">{'>'}</span>
            <span className="font-mono text-xl sm:text-2xl">
              <TypeAnimation
                sequence={[
                  'Full Stack Developer', 2000,
                  'Backend Developer', 2000,
                  'MERN Stack Developer', 2000,
                  'React Specialist', 2000,
                ]}
                repeat={Infinity}
                className="text-primary-400"
              />
            </span>
            <span className="w-0.5 h-6 bg-primary-400 animate-pulse" />
          </motion.div>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-slate-400 text-lg leading-relaxed max-w-xl mb-10 font-body"
          >
            I craft scalable, high-performance web applications with modern
            technologies. Passionate about clean code, exceptional UX, and
            solving complex problems.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="flex flex-wrap gap-4 mb-12"
          >
            <button
              onClick={() => scrollTo('projects')}
              className="btn-primary relative z-10"
            >
              <span className="relative z-10 flex items-center gap-2">
                View Projects <FiArrowRight />
              </span>
            </button>
            <button
              onClick={() => scrollTo('contact')}
              className="btn-ghost"
            >
              <FiMessageCircle />
              Contact Me
            </button>
            <a
              href="/resume.pdf"
              download
              className="btn-ghost"
            >
              <FiDownload />
              Resume
            </a>
          </motion.div>

          {/* Social links */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.9 }}
            className="flex items-center gap-6"
          >
            <span className="font-mono text-xs text-slate-600 tracking-widest">FIND ME ON</span>
            <div className="flex items-center gap-4">
              {[
                { icon: FaGithub, href: SOCIAL_LINKS.github, label: 'GitHub' },
                { icon: FaLinkedin, href: SOCIAL_LINKS.linkedin, label: 'LinkedIn' },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 glass rounded-xl flex items-center justify-center text-slate-400 hover:text-white hover:border-primary-500/50 transition-all duration-300"
                  aria-label={label}
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="font-mono text-xs text-slate-600 tracking-widest">SCROLL</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-px h-8 bg-gradient-to-b from-primary-500 to-transparent"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
