import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import AIChat from './components/AIChat';
import { Mail, Linkedin, Github, Phone } from 'lucide-react';

const App = () => {
  return (
    <div className="bg-[#050505] min-h-screen text-white selection:bg-cyan-500/30">
      <Navbar />
      
      <main>
        <Hero />
        <div className="relative z-10 space-y-12">
           <Skills />
           <Projects />
           <Experience />
        </div>

        {/* Contact Section */}
        <section id="contact" className="py-24 relative overflow-hidden">
           <div className="absolute inset-0 bg-gradient-to-t from-cyan-900/20 to-transparent pointer-events-none" />
           <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
              <h2 className="text-4xl md:text-5xl font-bold font-orbitron mb-8">
                READY TO <span className="text-cyan-400">COLLABORATE?</span>
              </h2>
              <p className="text-xl text-gray-400 mb-12">
                Whether you have a question, a project idea, or just want to say hi, I'll try my best to get back to you!
              </p>
              
              <div className="flex flex-col md:flex-row justify-center gap-6 mb-16">
                 <a href="mailto:phirikg22@gmail.com" className="flex items-center justify-center gap-3 px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl transition-all hover:scale-105">
                    <Mail className="text-cyan-400" />
                    <span>phirikg22@gmail.com</span>
                 </a>
                 <a href="tel:0659681959" className="flex items-center justify-center gap-3 px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl transition-all hover:scale-105">
                    <Phone className="text-cyan-400" />
                    <span>065 9681959</span>
                 </a>
                 <a href="https://github.com/KG35-ai" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-3 px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl transition-all hover:scale-105">
                    <Github className="text-cyan-400" />
                    <span>KG35-ai</span>
                 </a>
              </div>

              <footer className="text-gray-600 text-sm border-t border-white/5 pt-8">
                 <p>© {new Date().getFullYear()} Kgotso Phiri. Built with React, Tailwind & Gemini AI.</p>
              </footer>
           </div>
        </section>
      </main>

      <AIChat />
    </div>
  );
};

export default App;