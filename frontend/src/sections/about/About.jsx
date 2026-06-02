import { motion } from 'framer-motion';
import { STATS, EXPERIENCE, EDUCATION } from '../../constants';
import { FiBriefcase, FiBook, FiAward } from 'react-icons/fi';

const StatCard = ({ value, label, suffix = '', delay }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay }}
      className="glass glass-hover rounded-2xl p-6 text-center"
    >
      <div className="font-display text-4xl font-bold gradient-text mb-2">
        {value}
        {suffix}
      </div>
      <div className="font-body text-sm text-slate-500">{label}</div>
    </motion.div>
  );
};

const TimelineItem = ({ item, type, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: -30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="relative flex gap-4 pb-8 last:pb-0"
    >
      {/* Icon */}
      <div className="flex flex-col items-center">
        <div className="w-10 h-10 rounded-xl bg-primary-500/20 border border-primary-500/30 flex items-center justify-center flex-shrink-0 mt-1">
          {type === 'experience' ? (
            <FiBriefcase size={16} className="text-primary-400" />
          ) : (
            <FiBook size={16} className="text-primary-400" />
          )}
        </div>
        <div className="w-px flex-1 bg-gradient-to-b from-primary-500/30 to-transparent mt-2" />
      </div>

      {/* Content */}
      <div className="flex-1 glass glass-hover rounded-2xl p-5 mb-2">
        <div className="flex flex-wrap justify-between gap-2 mb-2">
          <div>
            <h4 className="font-display font-semibold text-white">
              {type === 'experience' ? item.role : item.degree}
            </h4>
            <p className="text-primary-400 text-sm">
              {type === 'experience' ? item.company : item.institution}
            </p>
          </div>

          <span className="font-mono text-xs text-slate-500">
            {item.period}
          </span>
        </div>

        {type === 'experience' ? (
          <p className="text-slate-400 text-sm">
            {item.description}
          </p>
        ) : (
          <p className="text-slate-400 text-sm">
            {item.gpa}
          </p>
        )}
      </div>
    </motion.div>
  );
};

const About = () => {
  return (
    <section id="about" className="section-padding relative">
      <div className="container-custom relative">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-20"
        >
          <div className="section-tag">
            <FiAward size={12} />
            About Me
          </div>

          <h2 className="font-display text-5xl font-bold text-white mb-4">
            Crafting Digital <span className="gradient-text">Experiences</span>
          </h2>

          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            A passionate developer building scalable web applications
          </p>
        </motion.div>

        {/* Content */}
        <div className="grid lg:grid-cols-2 gap-16">

          {/* Left */}
          <div>
            <div className="glass rounded-3xl p-8 mb-6">
              <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-primary-500 to-violet-600 mb-6 flex items-center justify-center text-white font-bold text-2xl">
                KG
              </div>

              <h3 className="text-2xl font-bold text-white mb-4">
                Kishor Gharti
              </h3>

              <p className="text-slate-400 mb-3">
                Full Stack Developer with experience building scalable web applications.
              </p>

              <p className="text-slate-400">
                Passionate about clean code, performance, and UI/UX design.
              </p>
            </div>

            {/* Stats safe */}
            <div className="grid grid-cols-2 gap-4">
              {(STATS || []).map((stat, i) => (
                <StatCard key={i} {...stat} delay={i * 0.1} />
              ))}
            </div>
          </div>

          {/* Right */}
          <div>

            <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
              <FiBriefcase className="text-primary-400" />
              Experience
            </h3>

            {(EXPERIENCE || []).map((item, i) => (
              <TimelineItem
                key={i}
                item={item}
                type="experience"
                index={i}
              />
            ))}

            <h3 className="text-xl font-bold text-white mt-10 mb-6 flex items-center gap-2">
              <FiBook className="text-primary-400" />
              Education
            </h3>

            {(EDUCATION || []).map((item, i) => (
              <TimelineItem
                key={i}
                item={item}
                type="education"
                index={i}
              />
            ))}

          </div>
        </div>
      </div>
    </section>
  );
};

export default About;