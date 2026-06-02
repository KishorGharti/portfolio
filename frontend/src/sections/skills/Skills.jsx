import { useState, Suspense, lazy } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SKILLS } from '../../constants';
import { FiCode, FiServer, FiDatabase, FiTool, FiGitBranch, FiCpu } from 'react-icons/fi';

const CATEGORIES = [
  { key: 'frontend', label: 'Frontend', icon: FiCode, color: '#6366f1' },
  { key: 'backend', label: 'Backend', icon: FiServer, color: '#a855f7' },
  { key: 'database', label: 'Database', icon: FiDatabase, color: '#22d3ee' },
  { key: 'tools', label: 'Tools', icon: FiTool, color: '#f59e0b' },
  { key: 'vcs', label: 'Version Control', icon: FiGitBranch, color: '#10b981' },
];

const SkillBar = ({ skill, index, color }) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="mb-4"
    >
      <div className="flex justify-between items-center mb-2">
        <span className="text-sm text-slate-300">
          {skill?.name || "Skill"}
        </span>
        <span className="text-xs text-slate-500">
          {skill?.level || 0}%
        </span>
      </div>

      <div className="h-1.5 bg-dark-600 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${skill?.level || 0}%` }}
          transition={{ duration: 1 }}
          className="h-full"
          style={{
            background: color,
          }}
        />
      </div>
    </motion.div>
  );
};

const Skills = () => {
  const [activeCategory, setActiveCategory] = useState('frontend');

  const currentSkills = SKILLS?.[activeCategory] || [];
  const currentCategory = CATEGORIES.find(c => c.key === activeCategory);

  return (
    <section id="skills" className="section-padding">
      <div className="container-custom">

        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-white">
            Skills & <span className="text-indigo-400">Expertise</span>
          </h2>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap gap-2 mb-8 justify-center">
          {CATEGORIES.map(({ key, label, icon: Icon }) => (
            <button
              key={key}
              onClick={() => setActiveCategory(key)}
              className={`px-4 py-2 rounded-lg flex items-center gap-2 ${
                activeCategory === key
                  ? 'bg-indigo-500 text-white'
                  : 'bg-gray-800 text-gray-400'
              }`}
            >
              <Icon size={14} />
              {label}
            </button>
          ))}
        </div>

        {/* Skills list */}
        <div className="glass rounded-2xl p-6">
          <h3 className="text-lg mb-4 text-indigo-400">
            {currentCategory?.label || "Skills"}
          </h3>

          {currentSkills.length === 0 ? (
            <p className="text-gray-500">No skills found</p>
          ) : (
            currentSkills.map((skill, i) => (
              <SkillBar
                key={skill?.name || i}
                skill={skill}
                index={i}
                color={currentCategory?.color || '#6366f1'}
              />
            ))
          )}
        </div>

      </div>
    </section>
  );
};

export default Skills;