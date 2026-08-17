import React from 'react';
import { motion } from 'motion/react';
import { Project } from '../types';
import { X, ArrowRight, Sparkles, Layers, ShoppingBag, Users, CheckCircle2 } from 'lucide-react';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
  onGetInTouch: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  onClose,
  onGetInTouch,
}) => {
  if (!project) return null;

  const getIcon = (name: string) => {
    switch (name) {
      case 'dashboard':
        return <Layers className="w-12 h-12 text-primary" />;
      case 'shopping_cart':
        return <ShoppingBag className="w-12 h-12 text-secondary" />;
      case 'group_work':
        default:
        return <Users className="w-12 h-12 text-primary" />;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/80 backdrop-blur-md"
      />

      {/* Modal Container */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        transition={{ type: 'spring', duration: 0.5 }}
        className="relative w-full max-w-3xl glass-surface rounded-3xl overflow-hidden border border-white/10 shadow-2xl z-10 max-h-[90vh] flex flex-col"
      >
        {/* Header decoration */}
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-primary via-tertiary to-secondary" />

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-full bg-white/5 hover:bg-white/10 text-on-surface-variant hover:text-white transition-colors border border-white/5 cursor-pointer z-20"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Scrollable Content */}
        <div className="p-8 md:p-10 overflow-y-auto flex-1 space-y-8">
          {project.imageUrl && (
            <div className="w-full rounded-2xl overflow-hidden border border-white/10 bg-black/30 flex items-center justify-center p-4">
              <img 
                src={project.imageUrl} 
                alt={project.title} 
                className="max-h-[320px] max-w-full object-contain rounded-xl shadow-lg"
              />
            </div>
          )}
          {/* Main Info */}
          <div className="flex flex-col md:flex-row md:items-start gap-6 pt-4">
            <div className="p-4 rounded-2xl bg-surface-container-high border border-white/5 w-fit flex items-center justify-center">
              {getIcon(project.iconName)}
            </div>
            <div className="space-y-2 flex-1">
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-full text-xs font-mono tracking-widest uppercase bg-primary-container/10 border border-primary-container/30 text-primary"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <h3 className="font-display text-3xl md:text-4xl text-white font-bold leading-tight">
                {project.title}
              </h3>
              <p className="font-mono text-xs text-secondary tracking-wider uppercase">
                {project.category} Core Architecture
              </p>
            </div>
          </div>

          {/* Description */}
          <div className="space-y-4">
            <h4 className="text-sm font-mono uppercase tracking-widest text-primary flex items-center gap-2">
              <Sparkles className="w-4 h-4" /> Architectural Overview
            </h4>
            <p className="text-on-surface-variant leading-relaxed text-base">
              {project.detailedDescription}
            </p>
          </div>

          {/* Key Features */}
          <div className="space-y-4">
            <h4 className="text-sm font-mono uppercase tracking-widest text-secondary flex items-center gap-2">
              <Layers className="w-4 h-4" /> Technical Highlights
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {project.features.map((feature, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl bg-white/[0.02] border border-white/5 flex gap-3 items-start"
                >
                  <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <p className="text-sm text-on-surface-variant leading-normal">
                    {feature}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Call to action & External links */}
          <div className="pt-6 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-4">
            <div className="text-xs font-mono text-on-surface-variant">
              Developed by <span className="text-primary font-bold">Mansi Jain</span> • Full Source Code Protected
            </div>
            <div className="flex gap-4">
              <button
                onClick={onGetInTouch}
                className="px-6 py-2.5 rounded-full bg-primary text-background font-medium hover:bg-primary/95 transition-all flex items-center gap-2 text-sm cursor-pointer font-sans"
              >
                Discuss Integration <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default ProjectModal;
