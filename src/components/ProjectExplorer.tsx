import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Globe, Layers, ArrowRight, CheckCircle2, Cpu, ShieldCheck, Terminal, ExternalLink, Image as ImageIcon } from 'lucide-react';
import type { ProjectItem } from '../data/projects';

interface Props {
  projects: ProjectItem[];
}

export const ProjectExplorer: React.FC<Props> = ({ projects }) => {
  const [selectedId, setSelectedId] = useState<string>(projects[0].id);
  const activeProject = projects.find(p => p.id === selectedId) || projects[0];

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'AI & Automation':
        return <Sparkles className="w-4 h-4 text-purple-400" />;
      case 'High-Performance Web':
        return <Globe className="w-4 h-4 text-emerald-400" />;
      case 'Enterprise & SaaS':
        return <Layers className="w-4 h-4 text-cyan-400" />;
      default:
        return <Cpu className="w-4 h-4 text-blue-400" />;
    }
  };

  return (
    <div className="w-full flex flex-col gap-6">
      {/* Navigation tabs - Technical Switcher with Snap Layout Animation */}
      <div className="flex flex-wrap items-center justify-center gap-1.5 p-1.5 rounded-xl bg-[#090b10] border border-zinc-800 max-w-fit mx-auto shadow-inner">
        {projects.map((proj) => {
          const isSelected = proj.id === selectedId;
          return (
            <motion.button
              key={proj.id}
              onClick={() => setSelectedId(proj.id)}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 450, damping: 30 }}
              className={`relative flex items-center gap-2 px-4 py-2 rounded-lg font-mono text-xs cursor-pointer transition-colors duration-150 ${
                isSelected
                  ? 'text-white'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              {isSelected && (
                <motion.div
                  layoutId="activeTabBackground"
                  className="absolute inset-0 bg-[#151924] border border-zinc-700/80 rounded-lg shadow-sm -z-0"
                  transition={{ type: 'spring', stiffness: 500, damping: 35 }}
                />
              )}
              <span className="relative z-10 flex items-center gap-2">
                {isSelected && <span className="w-1.5 h-1.5 rounded-full bg-amber-400"></span>}
                <span>{proj.title}</span>
              </span>
            </motion.button>
          );
        })}
      </div>

      {/* Project details showcase - Technical Precision Box */}
      <div className="tech-card p-6 lg:p-9 relative overflow-hidden">
        
        <AnimatePresence mode="wait">
          <motion.div
            key={activeProject.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start relative z-10"
          >
          
          {/* Left Column: Visual Mockup / Project Image */}
          <div className="lg:col-span-6 flex flex-col gap-5">
            {/* Visual Frame */}
            <div className="relative rounded-xl overflow-hidden border border-zinc-800 bg-[#06070a] shadow-xl group">
              {/* Window Header Bar */}
              <div className="h-8 bg-[#0a0c12] border-b border-zinc-800/80 px-3.5 flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-zinc-700"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-zinc-700"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-zinc-700"></div>
                </div>
                <div className="text-[10px] font-mono text-zinc-400 flex items-center gap-1 bg-zinc-950 px-2.5 py-0.5 rounded border border-zinc-800">
                  <span className="text-zinc-600">https://</span>
                  <span>{activeProject.url.replace('https://', '')}</span>
                </div>
                <div className="w-8"></div>
              </div>

              {/* Main Image Container */}
            <a href={activeProject.url} target="_blank" rel="noopener noreferrer">
              <div className="relative aspect-[16/10] overflow-hidden bg-zinc-950">
                <img 
                  src={activeProject.image} 
                  alt={activeProject.title}
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 via-transparent to-transparent opacity-60" />
                
                {/* Overlay Badge */}
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                  <span className="px-2.5 py-1 rounded text-[11px] font-mono bg-zinc-950/90 border border-zinc-800 text-zinc-300 backdrop-blur-md">
                    {activeProject.subtitle}
                  </span>
                </div>
              </div>
            </a>
          </div>

            {/* Quick Metrics Bar */}
            <div className="grid grid-cols-3 gap-2.5">
              {activeProject.stats.map((st, i) => (
                <div key={i} className="p-3 rounded-lg bg-zinc-950 border border-zinc-800/80 flex flex-col text-center">
                  <span className="text-sm lg:text-base font-bold font-mono text-white tracking-tight">
                    {st.value}
                  </span>
                  <span className="text-[10px] font-mono text-zinc-400 mt-0.5">
                    {st.label}
                  </span>
                </div>
              ))}
            </div>

            {/* Tech Stack Pills */}
            <div className="p-3.5 rounded-xl bg-zinc-950 border border-zinc-800/80 flex flex-wrap gap-1.5 items-center">
              <span className="text-[11px] font-mono text-zinc-400 mr-2 flex items-center gap-1">
                <Terminal className="w-3 h-3 text-amber-400" />
                STACK:
              </span>
              {activeProject.techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-2 py-0.5 rounded text-[11px] font-mono bg-zinc-900 text-zinc-300 border border-zinc-800"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Right Column: Case Details & Value Proposition */}
          <div className="lg:col-span-6 flex flex-col gap-5">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded text-[11px] font-mono bg-zinc-900 border border-zinc-800 text-zinc-300">
                {getCategoryIcon(activeProject.category)}
                {activeProject.category}
              </span>
              <span className="text-xs text-amber-400 font-mono">EN PRODUCCIÓN</span>
            </div>

            <div>
              <h3 className="text-2xl font-bold tracking-tight text-white mb-2">
                {activeProject.title}
              </h3>
              <p className="text-sm text-zinc-400 font-normal leading-relaxed">
                {activeProject.tagline}
              </p>
            </div>

            {/* Impact Box */}
            <div className="p-4 rounded-xl bg-amber-950/20 border border-amber-500/25 text-amber-100 text-xs flex items-start gap-2.5">
              <ShieldCheck className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <div>
                <strong className="text-amber-300">Resultado clave:</strong> {activeProject.highlight}
              </div>
            </div>

            {/* Key Technical Features Checklist */}
            <div className="flex flex-col gap-2">
              <h4 className="text-[11px] font-mono font-semibold uppercase tracking-wider text-zinc-400">
                Detalle del desarrollo
              </h4>
              {activeProject.keyFeatures.map((feat, idx) => (
                <div key={idx} className="flex items-start gap-2 text-xs text-zinc-300">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>

            {/* Action CTA box */}
            <div className="pt-4 border-t border-zinc-800 flex flex-col sm:flex-row items-center justify-between gap-3">
              <p className="text-[11px] text-zinc-400 max-w-xs">
                ¿Buscás implementar algo parecido en tu empresa o emprendimiento?
              </p>
              <div className="flex items-center gap-2.5 w-full sm:w-auto flex-wrap">
                {activeProject.liveDemoUrl && (
                  <a
                    href={activeProject.liveDemoUrl}
                    className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg text-xs font-semibold bg-emerald-600/90 hover:bg-emerald-500 text-white transition-all shadow-sm"
                  >
                    <Sparkles className="w-3 h-3" />
                    <span>Ver demo en vivo</span>
                  </a>
                )}
                <a
                  href="#contacto"
                  className="flex-1 sm:flex-none btn-tactile-primary px-5 py-2.5 flex items-center justify-center gap-1.5 text-xs font-bold"
                >
                  <span>Consultar por este desarrollo</span>
                  <ArrowRight className="w-3 h-3" />
                </a>
              </div>
            </div>

          </div>

        </motion.div>
      </AnimatePresence>

      </div>
    </div>
  );
};
