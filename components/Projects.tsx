import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';
import { PROJECTS } from '../constants';
import Card3D from './UI/Card3D';

const Projects = () => {
  return (
    <section id="projects" className="py-24 bg-[#080808]">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold font-orbitron mb-4">
            FEATURED <span className="text-purple-500">PROJECTS</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            A selection of work demonstrating capabilities in Full Stack Engineering, AI Integration, and Product Management.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
          {PROJECTS.map((project, index) => (
            <Card3D key={project.id} className="h-full">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass-panel rounded-2xl overflow-hidden h-full flex flex-col group border border-white/5 hover:border-purple-500/30 transition-colors"
                style={{ transformStyle: "preserve-3d" }}
              >
                <div 
                  className="h-64 overflow-hidden relative"
                  style={{ transform: "translateZ(20px)" }}
                >
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050505] to-transparent opacity-80" />
                  <div className="absolute bottom-4 left-4">
                    <span className="bg-purple-500/20 text-purple-300 text-xs px-3 py-1 rounded-full border border-purple-500/30 backdrop-blur-md">
                      {project.category}
                    </span>
                  </div>
                </div>

                <div 
                  className="p-8 flex-1 flex flex-col"
                  style={{ transform: "translateZ(30px)" }}
                >
                  <h3 className="text-2xl font-bold text-white mb-3 font-orbitron group-hover:text-purple-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-gray-400 mb-6 flex-1 text-sm leading-relaxed">
                    {project.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tags.map(tag => (
                      <span key={tag} className="text-xs font-mono text-cyan-300 bg-cyan-900/20 px-2 py-1 rounded">
                        #{tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-4 pt-4 border-t border-white/10">
                    <a href={project.github} className="flex items-center gap-2 text-sm text-white hover:text-purple-400 transition-colors">
                      <Github size={16} /> Code
                    </a>
                    <a href={project.link} className="flex items-center gap-2 text-sm text-white hover:text-purple-400 transition-colors">
                      <ExternalLink size={16} /> Live Demo
                    </a>
                  </div>
                </div>
              </motion.div>
            </Card3D>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;