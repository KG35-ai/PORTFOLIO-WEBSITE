import React from 'react';
import { Menu, X, Github, Linkedin, Mail } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const [isOpen, setIsOpen] = React.useState(false);

  const links = [
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Experience', href: '#experience' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4">
      <div className="max-w-7xl mx-auto glass-panel rounded-full px-6 py-3 flex justify-between items-center shadow-lg shadow-cyan-900/20">
        <a href="#" className="text-2xl font-bold font-orbitron tracking-wider text-cyan-400">
          DEV<span className="text-white">PORT</span>
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-8 items-center">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-medium hover:text-cyan-400 transition-colors tracking-wide uppercase"
            >
              {link.name}
            </a>
          ))}
          <div className="flex gap-4 ml-4 border-l border-white/10 pl-4">
            <a href="https://github.com/KG35-ai" target="_blank" rel="noopener noreferrer" className="hover:text-cyan-400 transition-colors"><Github size={18} /></a>
            <a href="#" className="hover:text-cyan-400 transition-colors"><Linkedin size={18} /></a>
          </div>
        </div>

        {/* Mobile Toggle */}
        <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-white">
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-20 left-6 right-6 glass-panel rounded-2xl p-6 md:hidden flex flex-col gap-4 items-center"
          >
            {links.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="text-lg font-medium hover:text-cyan-400 transition-colors"
              >
                {link.name}
              </a>
            ))}
            <div className="flex gap-6 mt-4 pt-4 border-t border-white/10 w-full justify-center">
              <a href="https://github.com/KG35-ai" target="_blank" rel="noopener noreferrer" className="hover:text-cyan-400"><Github /></a>
              <a href="#" className="hover:text-cyan-400"><Linkedin /></a>
              <a href="mailto:phirikg22@gmail.com" className="hover:text-cyan-400"><Mail /></a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;