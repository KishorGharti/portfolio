import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiSend, FiUser, FiMail, FiMessageCircle, FiCheck, FiAlertCircle } from 'react-icons/fi';
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';
import { sendContact } from '../../services/api';
import { useSectionReveal } from '../../hooks';
import { SOCIAL_LINKS } from '../../constants';

const FormField = ({ label, icon: Icon, error, ...props }) => (
  <div className="mb-5">
    <label className="block font-mono text-xs text-slate-500 tracking-widest uppercase mb-2">
      {label}
    </label>
    <div className={`relative group flex items-start gap-3 glass rounded-xl px-4 py-3 transition-all duration-300 border ${
      error ? 'border-red-500/50' : 'border-transparent focus-within:border-primary-500/50'
    } focus-within:shadow-[0_0_20px_rgba(99,102,241,0.15)]`}>
      <Icon size={16} className="text-slate-500 group-focus-within:text-primary-400 transition-colors mt-0.5 flex-shrink-0" />
      {props.as === 'textarea' ? (
        <textarea
          {...props}
          className="flex-1 bg-transparent text-white placeholder-slate-600 text-sm outline-none resize-none font-body"
          rows={5}
        />
      ) : (
        <input
          {...props}
          className="flex-1 bg-transparent text-white placeholder-slate-600 text-sm outline-none font-body"
        />
      )}
    </div>
    {error && (
      <p className="mt-1 text-xs text-red-400 font-mono flex items-center gap-1">
        <FiAlertCircle size={11} /> {error}
      </p>
    )}
  </div>
);

const SOCIAL = [
  { icon: FaGithub, label: 'GitHub', href: SOCIAL_LINKS.github, color: '#f1f5f9' },
  { icon: FaLinkedin, label: 'LinkedIn', href: SOCIAL_LINKS.linkedin, color: '#0077b5' },
  { icon: FaEnvelope, label: 'Email', href: SOCIAL_LINKS.email, color: '#6366f1' },
];

const Contact = () => {
  const { ref, inView } = useSectionReveal(0.1);
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | loading | success | error

  const validate = () => {
    const e = {};
    if (!form.name.trim() || form.name.length < 2) e.name = 'Name must be at least 2 characters';
    if (!form.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Valid email required';
    if (!form.message.trim() || form.message.length < 10) e.message = 'Message must be at least 10 characters';
    return e;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setErrors({});
    setStatus('loading');

    try {
      await sendContact(form);
      setStatus('success');
      setForm({ name: '', email: '', message: '' });
      setTimeout(() => setStatus('idle'), 5000);
    } catch {
      setStatus('error');
      setTimeout(() => setStatus('idle'), 5000);
    }
  };

  return (
    <section id="contact" className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 bg-grid bg-grid-pattern opacity-20 pointer-events-none" />
      <div className="orb orb-primary w-[400px] h-[400px] top-1/4 right-1/4 opacity-15 pointer-events-none" />

      <div className="container-custom relative">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <div className="section-tag">
            <FiMail size={12} />
            Get In Touch
          </div>
          <h2 className="font-display text-5xl sm:text-6xl font-bold text-white mb-4">
            Let's{' '}
            <span className="gradient-text">Connect</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Have a project in mind or just want to say hello? I'd love to hear from you.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start max-w-5xl mx-auto">
          {/* Left: Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="glass rounded-3xl p-8 mb-6">
              <h3 className="font-display text-xl font-bold text-white mb-4">
                Open to opportunities
              </h3>
              <p className="text-slate-400 leading-relaxed mb-6">
                I'm currently available for freelance projects, full-time positions, 
                or exciting collaborations. Whether you need a full-stack solution 
                or just want to discuss tech — let's talk.
              </p>

              <div className="space-y-4">
                {[
                  { icon: FiUser, label: 'Response time', value: 'Within 24 hours' },
                  { icon: FiMail, label: 'Email', value: 'Kishor.gharti95@gmail.com' },
                  { icon: FiCheck, label: 'Status', value: 'Available for work', green: true },
                ].map(({ icon: Icon, label, value, green }) => (
                  <div key={label} className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-primary-500/10 border border-primary-500/20 flex items-center justify-center">
                      <Icon size={15} className="text-primary-400" />
                    </div>
                    <div>
                      <p className="font-mono text-xs text-slate-500 uppercase tracking-wider">{label}</p>
                      <p className={`text-sm font-medium ${green ? 'text-green-400' : 'text-slate-300'}`}>{value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Social links */}
            <div className="glass rounded-2xl p-6">
              <p className="font-mono text-xs text-slate-500 tracking-widest mb-4">FIND ME ON</p>
              <div className="flex gap-3">
                {SOCIAL.map(({ icon: Icon, label, href, color }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 glass-hover glass rounded-xl py-3 flex flex-col items-center gap-2 text-slate-400 hover:text-white transition-all duration-300 border border-transparent hover:border-slate-700"
                    aria-label={label}
                  >
                    <Icon size={20} />
                    <span className="font-mono text-xs">{label}</span>
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <div className="glass rounded-3xl p-8">
              <h3 className="font-display text-xl font-bold text-white mb-6">
                Send a message
              </h3>

              {status === 'success' ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12"
                >
                  <div className="w-16 h-16 rounded-full bg-green-500/20 border border-green-500/30 flex items-center justify-center mx-auto mb-4">
                    <FiCheck size={28} className="text-green-400" />
                  </div>
                  <h4 className="font-display text-xl font-bold text-white mb-2">Message Sent!</h4>
                  <p className="text-slate-400 text-sm">Thank you! I'll get back to you within few hours.</p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  <FormField
                    label="Your Name"
                    icon={FiUser}
                    type="text"
                    placeholder="John Doe"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    error={errors.name}
                  />
                  <FormField
                    label="Email Address"
                    icon={FiMail}
                    type="email"
                    placeholder="john@example.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    error={errors.email}
                  />
                  <FormField
                    label="Message"
                    icon={FiMessageCircle}
                    as="textarea"
                    placeholder="Tell me about your project..."
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    error={errors.message}
                  />

                  {status === 'error' && (
                    <div className="mb-4 px-4 py-3 bg-red-500/10 border border-red-500/20 rounded-xl flex items-center gap-2 text-red-400 text-sm">
                      <FiAlertCircle size={15} />
                      Failed to send. Please try again or email me directly.
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={status === 'loading'}
                    className="btn-primary w-full justify-center"
                  >
                    {status === 'loading' ? (
                      <span className="flex items-center gap-2">
                        <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Sending...
                      </span>
                    ) : (
                      <span className="flex items-center gap-2 relative z-10">
                        <FiSend size={15} />
                        Send Message
                      </span>
                    )}
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
