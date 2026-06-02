import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';
import { FiHeart } from 'react-icons/fi';
import { SOCIAL_LINKS, NAV_LINKS } from '../../constants';

const Footer = () => {
  const scrollTo = (href) => {
    document.getElementById(href.replace('#', ''))?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t border-dark-600/50 py-12">
      <div className="absolute inset-0 bg-gradient-to-t from-dark-950 to-transparent pointer-events-none" />

      <div className="container-custom relative">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg border border-primary-500/30 flex items-center justify-center">
              <span className="font-display font-bold gradient-text text-sm">K</span>
            </div>
            <span className="font-display font-semibold text-white">Kishor Gharti</span>
          </div>

          {/* Links */}
          <div className="flex items-center gap-6">
            {NAV_LINKS.map((link) => (
              <button
                key={link.href}
                onClick={() => scrollTo(link.href)}
                className="font-body text-sm text-slate-500 hover:text-white transition-colors"
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* Social */}
          <div className="flex items-center gap-3">
            {[
              { icon: FaGithub, href: SOCIAL_LINKS.github },
              { icon: FaLinkedin, href: SOCIAL_LINKS.linkedin },
              { icon: FaEnvelope, href: SOCIAL_LINKS.email },
            ].map(({ icon: Icon, href }, i) => (
              <a
                key={i}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-lg glass flex items-center justify-center text-slate-400 hover:text-white transition-all"
              >
                <Icon size={15} />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-dark-600/30 text-center">
          <p className="font-mono text-xs text-slate-600 flex items-center justify-center gap-2">
            © {new Date().getFullYear()} Kishor Gharti. Built with{' '}
            <FiHeart size={11} className="text-red-500" />
            using React & Three.js
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
