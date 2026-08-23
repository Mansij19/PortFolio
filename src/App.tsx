import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Code2, 
  Palette, 
  FileCode, 
  Layers, 
  ArrowRight, 
  Github, 
  Linkedin, 
  Twitter, 
  Dribbble, 
  Menu, 
  X, 
  Mail, 
  MapPin, 
  Briefcase, 
  GraduationCap, 
  Terminal, 
  Clock, 
  CheckCircle2, 
  Sparkles,
  Info,
  ChevronRight,
  Send,
  Download,
  Award
} from 'lucide-react';

import { Project, ExperienceItem, SkillCategory } from './types';
import { PROJECTS_DATA, EXPERIENCE_DATA, SKILLS_DATA } from './data';

import MagneticButton from './components/MagneticButton';
import SpotlightCard from './components/SpotlightCard';
import ProjectModal from './components/ProjectModal';
import ContactModal from './components/ContactModal';
import ResumeModal from './components/ResumeModal';

export default function App() {
  // State variables for interactive screens
  const [activeSection, setActiveSection] = useState('hero');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [initialContactInterest, setInitialContactInterest] = useState('Full-Time Engineering Role');
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [selectedSkillCategory, setSelectedSkillCategory] = useState<string | null>('frontend');
  
  // Parallax glow zone position tracking
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });

  // Custom typing animation
  const [typedText, setTypedText] = useState('');
  const textToType = "Computer Science undergraduate with a strong foundation in web development technologies such as React.js, Node.js, JavaScript, and SQL.";

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      if (index <= textToType.length) {
        setTypedText(textToType.slice(0, index));
        index++;
      } else {
        clearInterval(interval);
      }
    }, 45);
    return () => clearInterval(interval);
  }, []);

  // Parallax effect on global mouse move
  const handleGlobalMouseMove = (e: React.MouseEvent) => {
    const x = (e.clientX / window.innerWidth) - 0.5;
    const y = (e.clientY / window.innerHeight) - 0.5;
    setMouseOffset({ x: x * 45, y: y * 45 });
  };

  // Scroll spy for current section indicator
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'about', 'skills', 'projects', 'experience', 'contact'];
      // Offset to trigger earlier
      const scrollPosition = window.scrollY + window.innerHeight / 3;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Open contact form with prepopulated message topic
  const handleOpenContactWithTopic = (topic: string) => {
    setInitialContactInterest(topic);
    setIsContactOpen(true);
  };

  // Skill category helper icons
  const getSkillCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case 'language':
        return <Code2 className="w-5 h-5 text-primary" />;
      case 'css':
        return <Palette className="w-5 h-5 text-secondary" />;
      case 'javascript':
        return <FileCode className="w-5 h-5 text-primary" />;
      case 'architecture':
        return <Layers className="w-5 h-5 text-secondary" />;
      default:
        return <Code2 className="w-5 h-5 text-primary" />;
    }
  };

  return (
    <div 
      onMouseMove={handleGlobalMouseMove} 
      className="relative min-h-screen bg-[#0F0B14] text-[#e8dfee] selection:bg-primary-container selection:text-white"
    >
      {/* Background Interactive Glow Zones */}
      <div 
        className="glow-zone glow-purple fixed" 
        style={{ 
          top: '-15%', 
          left: '-15%',
          transform: `translate3d(${mouseOffset.x}px, ${mouseOffset.y}px, 0)`,
        }} 
      />
      <div 
        className="glow-zone glow-copper fixed" 
        style={{ 
          bottom: '15%', 
          right: '-10%',
          transform: `translate3d(${-mouseOffset.x}px, ${-mouseOffset.y}px, 0)`,
        }} 
      />

      {/* Top Navbar */}
      <nav id="main-nav" className="fixed top-0 w-full z-50 bg-[#15121b]/40 backdrop-blur-2xl border-b border-white/5 transition-all duration-300">
        <div className="flex justify-between items-center w-full px-6 py-4 md:py-5">
          <a href="#hero" className="font-display text-2xl md:text-3xl text-primary font-bold tracking-tighter hover:scale-105 transition-transform duration-300">
            Mansi Jain
          </a>
          
          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center space-x-8">
            {[
              { id: 'hero', label: 'Home' },
              { id: 'about', label: 'About' },
              { id: 'skills', label: 'Skills' },
              { id: 'projects', label: 'Projects' },
              { id: 'experience', label: 'Experience' },
              { id: 'contact', label: 'Contact' }
            ].map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={`font-mono text-xs tracking-widest uppercase pb-1 border-b-2 transition-all duration-300 ${
                  activeSection === link.id
                    ? 'text-primary border-primary font-bold'
                    : 'text-on-surface-variant border-transparent hover:text-white'
                }`}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Hire Me CTA Button */}
          <div className="hidden md:block">
            <MagneticButton 
              onClick={() => handleOpenContactWithTopic('Full-Time Engineering Role')}
              className="bg-primary-container text-white py-2.5 px-6 rounded-full hover:bg-primary-container/90 border border-primary-container hover:shadow-[0_0_20px_rgba(124,58,237,0.3)] text-sm font-semibold transition-all"
            >
              Hire Me
            </MagneticButton>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden text-primary p-1 hover:bg-white/5 rounded-lg transition-colors cursor-pointer"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Responsive Menu Drawer */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-[#15121b]/95 border-b border-white/10 backdrop-blur-3xl overflow-hidden"
            >
              <div className="flex flex-col space-y-4 px-6 py-6">
                {[
                  { id: 'hero', label: 'Home' },
                  { id: 'about', label: 'About' },
                  { id: 'skills', label: 'Skills' },
                  { id: 'projects', label: 'Projects' },
                  { id: 'experience', label: 'Experience' },
                  { id: 'contact', label: 'Contact' }
                ].map((link) => (
                  <a
                    key={link.id}
                    href={`#${link.id}`}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`font-mono text-xs tracking-wider uppercase py-2 transition-colors ${
                      activeSection === link.id
                        ? 'text-primary font-bold border-l-2 border-primary pl-3'
                        : 'text-on-surface-variant hover:text-white pl-3 border-l-2 border-transparent'
                    }`}
                  >
                    {link.label}
                  </a>
                ))}
                <div className="pt-4 border-t border-white/5">
                  <button 
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      handleOpenContactWithTopic('Full-Time Engineering Role');
                    }}
                    className="w-full bg-primary-container text-white py-3 rounded-full hover:bg-primary-container/90 text-sm font-semibold transition-colors"
                  >
                    Hire Me
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <main className="relative z-10">
        {/* HERO SECTION */}
        <section 
          id="hero" 
          className="relative w-full min-h-screen flex items-center justify-center pt-24 px-6 sm:px-8 overflow-hidden"
        >
          <div className="w-full max-w-4xl mx-auto text-center space-y-8 flex flex-col items-center">
            {/* Tag chip */}
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-mono tracking-widest uppercase bg-primary-container/10 border border-primary-container/30 text-primary hover:bg-primary-container/20 transition-all duration-300"
            >
              <Terminal className="w-4 h-4" /> Systems Engineer Portfolio
            </motion.div>

            {/* Huge display typography */}
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.15 }}
              className="font-display text-5xl sm:text-7xl md:text-8xl text-white font-bold tracking-tight leading-none glow-text-subtle"
            >
              Mansi Jain
            </motion.h1>

            {/* Typewritten description placeholder with fixed height to prevent layouts jumping */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="min-h-24 sm:min-h-20 max-w-2xl mx-auto flex items-center justify-center"
            >
              <p className="font-sans text-lg sm:text-xl md:text-2xl text-on-surface-variant font-light leading-relaxed">
                {typedText}
                <span className="inline-block w-1 h-5 ml-1 bg-primary animate-pulse" />
              </p>
            </motion.div>

            {/* Action buttons with magnetic cursor behavior */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.45 }}
              className="flex flex-col sm:flex-row gap-4 sm:gap-6 pt-6"
            >
              <MagneticButton 
                href="#projects"
                className="bg-primary text-background font-semibold py-4 px-8 border border-primary text-base hover:bg-primary/95 transition-all"
              >
                View My Work
              </MagneticButton>
              <MagneticButton 
                onClick={() => setIsResumeOpen(true)}
                className="bg-white/[0.04] backdrop-blur-lg border border-white/20 text-[#e8dfee] hover:border-secondary hover:text-secondary py-4 px-8 text-base transition-all"
              >
                Resume
              </MagneticButton>
            </motion.div>
          </div>
        </section>

        {/* ABOUT SECTION */}
        <section id="about" className="py-12 sm:py-16 px-6 relative">
          <div className="w-full">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
              
              {/* Core description spotlight glass card */}
              <div className="lg:col-span-7">
                <SpotlightCard className="p-8 sm:p-10 h-full flex flex-col justify-center space-y-6">
                  <span className="text-xs font-mono text-primary uppercase tracking-widest flex items-center gap-1.5">
                    <Award className="w-4 h-4" /> Professional Background
                  </span>
                  <h2 className="font-display text-4xl sm:text-5xl text-white font-semibold leading-tight">
                    Building Ideas Into Digital Experiences.
                  </h2>
                  <p className="font-sans text-base sm:text-lg text-on-surface-variant leading-relaxed">
                    From developing interactive interfaces to working on real-world projects, I’m constantly learning, experimenting, and improving my skills. I’m particularly interested in frontend development and exploring how technology can solve meaningful problems.
                  </p>
                  
                  {/* Category Chips */}
                  <div className="flex flex-wrap gap-3 pt-4">
                    {['Development', 'Problem Solving', 'Creativity', 'Learning'].map((chip) => (
                      <span 
                        key={chip}
                        className="px-4 py-1.5 rounded-full text-xs font-mono tracking-widest uppercase bg-primary-container/10 border border-primary-container/20 text-primary"
                      >
                        {chip}
                      </span>
                    ))}
                  </div>
                </SpotlightCard>
              </div>

              {/* Graphical developer showcase panel */}
              <div className="lg:col-span-5 flex items-stretch">
                <div className="group w-full glass-surface rounded-2xl border border-white/5 flex flex-col p-8 relative overflow-hidden bg-gradient-to-br from-surface-container-low to-surface-container-lowest min-h-[350px] transition-all duration-500 hover:border-primary/30 hover:shadow-[0_0_30px_rgba(124,58,237,0.1)]">
                  {/* Subtle graphical background mesh */}
                  <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:24px_24px] group-hover:opacity-20 transition-opacity duration-500" />
                  
                  {/* Background icon (very subtle) */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.03] group-hover:opacity-[0.05] transition-opacity duration-500 pointer-events-none">
                    <span className="material-symbols-outlined text-[200px] select-none">code_blocks</span>
                  </div>

                  <div className="w-full relative z-10 flex flex-col h-full">
                    <div className="flex items-center justify-center gap-3 mb-6">
                      <span className="material-symbols-outlined text-secondary text-xl">terminal</span>
                      <p className="font-mono text-xs text-secondary tracking-widest uppercase">Developer Diagnostics</p>
                    </div>
                    
                    <div className="space-y-4 font-mono text-xs flex-grow flex flex-col justify-center w-full">
                      <div className="flex flex-col xl:flex-row justify-between border-b border-white/5 pb-2 gap-1.5">
                        <span className="text-secondary/70 text-[10px] tracking-widest uppercase">Role</span>
                        <span className="text-primary font-bold xl:text-right">Computer Science Engineer</span>
                      </div>
                         
                      <div className="flex flex-col xl:flex-row justify-between border-b border-white/5 pb-2 gap-1.5">
                        <span className="text-secondary/70 text-[10px] tracking-widest uppercase">Primary Focus</span>
                        <span className="text-white/90 font-medium xl:text-right">Frontend & Web Development</span>
                      </div>

                      <div className="flex flex-col xl:flex-row justify-between border-b border-white/5 pb-2 gap-1.5">
                        <span className="text-secondary/70 text-[10px] tracking-widest uppercase shrink-0">Frontend</span>
                        <span className="text-on-surface-variant/90 text-[11px] xl:text-right">React.js · JavaScript · HTML · CSS · Tailwind CSS</span>
                      </div>

                      <div className="flex flex-col xl:flex-row justify-between border-b border-white/5 pb-2 gap-1.5">
                        <span className="text-secondary/70 text-[10px] tracking-widest uppercase shrink-0">Backend</span>
                        <span className="text-on-surface-variant/90 text-[11px] xl:text-right">Node.js · Express.js</span>
                      </div>

                      <div className="flex flex-col xl:flex-row justify-between border-b border-white/5 pb-2 gap-1.5">
                        <span className="text-secondary/70 text-[10px] tracking-widest uppercase shrink-0">Databases</span>
                        <span className="text-on-surface-variant/90 text-[11px] xl:text-right">SQL · MongoDB</span>
                      </div>

                      <div className="flex flex-col xl:flex-row justify-between border-b border-white/5 pb-2 gap-1.5">
                        <span className="text-secondary/70 text-[10px] tracking-widest uppercase shrink-0">Currently Exploring</span>
                        <span className="text-on-surface-variant/90 text-[11px] xl:text-right">Full-Stack Development</span>
                      </div>

                      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center pt-2 gap-2">
                        <span className="text-secondary/70 text-[10px] tracking-widest uppercase w-full sm:w-auto text-left">Status</span>
                        <span className="text-emerald-400 font-bold flex items-center gap-2 text-xs w-full sm:w-auto justify-start sm:justify-end">
                          <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                          </span>
                          Open to Opportunities
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* SKILLS SECTION ("TECHNICAL ARSENAL") */}
        <section id="skills" className="py-12 sm:py-16 px-6 bg-surface-container-lowest/30 relative">
          <div className="w-full space-y-16">
            <div className="text-center max-w-3xl mx-auto space-y-4">
              <span className="text-xs font-mono text-secondary uppercase tracking-widest">Architectural Inventory</span>
              <h2 className="font-display text-4xl sm:text-5xl text-white font-bold tracking-tight">Technical Skills</h2>
              <p className="font-sans text-base text-on-surface-variant max-w-xl mx-auto leading-relaxed">
                A growing toolkit of programming languages and web technologies focused on building practical applications and solving real-world problems.
              </p>
            </div>

            {/* Clickable Skill Category grid cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {SKILLS_DATA.map((category) => {
                const isSelected = selectedSkillCategory === category.id;
                return (
                  <SpotlightCard 
                    key={category.id}
                    id={`skill-card-${category.id}`}
                    onClick={() => setSelectedSkillCategory(category.id)}
                    className={`cursor-pointer transition-all duration-300 ${
                      isSelected 
                        ? 'border-primary/50 bg-[#1d1a24]/50 shadow-[0_0_25px_rgba(124,58,237,0.15)] scale-[1.02]' 
                        : 'hover:-translate-y-1'
                    }`}
                  >
                    <div className="p-6 space-y-4 flex flex-col justify-between h-full">
                      <div className="space-y-4">
                        <div className="p-3 rounded-xl bg-surface-container-high border border-white/5 w-fit">
                          {getSkillCategoryIcon(category.iconName)}
                        </div>
                        <h3 className="font-mono text-white text-sm uppercase tracking-wider font-bold">
                          {category.title}
                        </h3>
                        <p className="text-xs text-on-surface-variant/80 leading-relaxed h-12">
                          {category.summary}
                        </p>
                      </div>

                      <div className="pt-4 border-t border-white/5 flex items-center justify-between">
                        <span className="text-[10px] font-mono text-secondary uppercase tracking-widest">
                          {isSelected ? 'Active Spec' : 'Inspect Stack'}
                        </span>
                        <ChevronRight className={`w-4 h-4 text-primary transition-transform duration-300 ${
                          isSelected ? 'transform rotate-90' : ''
                        }`} />
                      </div>
                    </div>
                  </SpotlightCard>
                );
              })}
            </div>

            {/* Interactive proficiency analytics drawer */}
            <AnimatePresence mode="wait">
              {selectedSkillCategory && (
                <motion.div
                  key={selectedSkillCategory}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.4 }}
                  className="glass-surface rounded-2xl border border-white/5 p-8 relative overflow-hidden bg-gradient-to-br from-[#1d1a24]/30 to-[#100d16]/30"
                >
                  <div className="absolute top-0 right-0 p-8 opacity-5 select-none pointer-events-none">
                    <Terminal className="w-48 h-48 text-primary" />
                  </div>

                  <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    
                    {/* Left text */}
                    <div className="lg:col-span-4 space-y-4">
                      <p className="text-xs font-mono text-primary uppercase tracking-widest">Active Inspection Spec</p>
                      <h4 className="font-sans font-bold text-2xl text-white">
                        {SKILLS_DATA.find((c) => c.id === selectedSkillCategory)?.title} Details
                      </h4>
                      <p className="text-xs text-on-surface-variant font-mono leading-normal">
                        Click other categories above to query live profiles. Interactive indicators correspond to verified codebase architectures.
                      </p>
                      <div className="flex flex-wrap gap-2 pt-2">
                        {SKILLS_DATA.find((c) => c.id === selectedSkillCategory)?.skills.map((skill) => (
                          <span 
                            key={skill}
                            className="px-2.5 py-1 rounded-md text-[10px] font-mono bg-surface-container-high border border-white/5 text-primary tracking-widest"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Right progress sliders */}
                    <div className="lg:col-span-8 space-y-5 w-full">
                      {SKILLS_DATA.find((c) => c.id === selectedSkillCategory)?.detailedProficiency.map((prof) => (
                        <div key={prof.name} className="space-y-2">
                          <div className="flex justify-between items-center text-xs font-mono">
                            <span className="text-white font-medium">{prof.name}</span>
                            <span className="text-secondary">{prof.level}% Proficiency</span>
                          </div>
                          {/* Progress bar container */}
                          <div className="h-2 w-full bg-surface-container-highest rounded-full overflow-hidden border border-white/5">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: `${prof.level}%` }}
                              transition={{ duration: 0.8, ease: 'easeOut' }}
                              className="h-full bg-gradient-to-r from-primary to-tertiary rounded-full"
                            />
                          </div>
                        </div>
                      ))}
                    </div>

                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </section>

        {/* PROJECTS SECTION */}
        <section id="projects" className="py-12 sm:py-16 px-6 relative">
          <div className="w-full space-y-16">
            <div className="text-center max-w-3xl mx-auto space-y-4">
              <h2 className="font-display text-4xl sm:text-5xl text-white font-bold tracking-tight">Featured Work</h2>
              <p className="font-sans text-base text-on-surface-variant max-w-xl mx-auto leading-relaxed">
                A showcase of production-ready layouts, advanced rendering optimizations, and complete full-stack systems.
              </p>
            </div>

            {/* Alternating Projects Grid */}
            <div className="space-y-12">
              {PROJECTS_DATA.map((project, index) => {
                const isEven = index % 2 === 0;
                
                // Set appropriate icon from Material Symbols
                let materialIcon = 'dashboard';
                if (project.iconName === 'shopping_cart') materialIcon = 'shopping_cart';
                if (project.iconName === 'group_work') materialIcon = 'group_work';

                return (
                  <div
                    key={project.id}
                    className="spotlight-card glass-surface rounded-3xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-8 items-center border border-white/5 hover:border-primary/20 transition-all duration-500"
                  >
                    {/* Text block */}
                    <div className={`p-8 sm:p-12 spotlight-content lg:col-span-7 space-y-6 ${
                      isEven ? 'order-2 lg:order-1' : 'order-2'
                    }`}>
                      <div className="flex flex-wrap gap-2">
                        {project.tags.map((tag) => (
                          <span 
                            key={tag}
                            className="chip px-3 py-1 rounded-full text-xs font-mono tracking-widest bg-primary-container/10 border border-primary-container/30 text-primary"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <div className="space-y-2">
                        <h3 className="font-display text-2xl sm:text-3xl text-white font-bold">
                          {project.title}
                        </h3>
                        <p className="text-xs font-mono text-secondary tracking-wider uppercase">
                          {project.headline}
                        </p>
                      </div>

                      <p className="font-sans text-sm sm:text-base text-on-surface-variant/95 leading-relaxed">
                        {project.description}
                      </p>

                      <div className="pt-2 flex items-center gap-6 sm:gap-8">
                        <button
                          onClick={() => setSelectedProject(project)}
                          className="inline-flex items-center text-xs font-mono uppercase tracking-widest text-primary hover:text-secondary hover:translate-x-1.5 transition-all group cursor-pointer"
                        >
                          View Project <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                        </button>
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-on-surface-variant hover:text-secondary transition-all duration-300 group/link"
                          >
                            <Github className="w-4 h-4 transition-transform duration-300 group-hover/link:-translate-y-0.5" />
                            GitHub <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover/link:translate-x-1" />
                          </a>
                        )}
                      </div>
                    </div>

                    {/* Graphic showcase block */}
                    <div className={`h-full min-h-[300px] lg:col-span-5 relative flex items-center justify-center border-t lg:border-t-0 border-white/5 overflow-hidden ${
                      isEven ? 'order-1 lg:order-2 lg:border-l' : 'order-1 lg:border-r'
                    }`}>
                      {project.imageUrl ? (
                        <>
                          <img 
                            src={project.imageUrl} 
                            alt={project.title} 
                            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                          />
                          {/* Subtle dark overlay for contrast */}
                          <div className="absolute inset-0 bg-black/20" />
                        </>
                      ) : (
                        <>
                          <div className="absolute inset-0 bg-gradient-to-br from-surface-container-high/40 to-surface-container-lowest/40" />
                          <div className="p-6 rounded-full bg-white/[0.02] border border-white/5 relative z-10 transition-transform duration-500 hover:scale-110">
                            <span className={`material-symbols-outlined text-[80px] sm:text-[100px] ${
                              isEven ? 'text-primary/30' : 'text-secondary/30'
                            }`}>
                              {materialIcon}
                            </span>
                          </div>
                        </>
                      )}
                      
                      {/* Background grid accent */}
                      <div className="absolute inset-0 opacity-5 bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none" />
                    </div>

                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* EXPERIENCE TIMELINE SECTION */}
        <section id="experience" className="py-12 sm:py-16 px-6 bg-surface-container-lowest/30 relative">
          <div className="w-full space-y-16">
            <div className="text-center max-w-3xl mx-auto space-y-4">
              <span className="text-xs font-mono text-secondary uppercase tracking-widest">Chronicle of Operations</span>
              <h2 className="font-display text-4xl sm:text-5xl text-white font-bold tracking-tight">Professional Journey</h2>
              <p className="font-sans text-base text-on-surface-variant max-w-xl mx-auto leading-relaxed">
                A timeline of verified technical responsibilities, academic achievements, and software engineering milestones.
              </p>
            </div>

            {/* Vertical Timeline */}
            <div className="max-w-3xl mx-auto">
              <div className="relative border-l border-outline-variant/30 ml-4 pl-8 md:pl-10 space-y-12">
                
                {EXPERIENCE_DATA.map((exp, idx) => {
                  const isWork = exp.type === 'work';
                  return (
                    <motion.div 
                      key={exp.id}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: '-100px' }}
                      transition={{ duration: 0.6, delay: idx * 0.1 }}
                      className="relative space-y-4 group"
                    >
                      {/* Interactive dot node on line */}
                      <div className={`absolute -left-[45px] md:-left-[49px] top-1.5 h-4 w-4 rounded-full border-4 border-[#0F0B14] transition-all duration-300 group-hover:scale-125 ${
                        idx === 0 
                          ? 'bg-primary scale-110 shadow-[0_0_12px_rgba(210,187,255,0.8)]' 
                          : 'bg-primary/50'
                      }`} />

                      <div className="flex items-center gap-3">
                        <span className="font-mono text-xs text-secondary font-bold tracking-widest uppercase py-0.5 px-2.5 rounded-full bg-secondary-container/10 border border-secondary-container/30">
                          {exp.period}
                        </span>
                        <span className="text-[10px] font-mono text-on-surface-variant/60 uppercase">
                          {isWork ? 'Industrial Dispatch' : 'Academic Tenure'}
                        </span>
                      </div>

                      <div className="space-y-1">
                        <h3 className="font-display text-xl sm:text-2xl text-white font-semibold group-hover:text-primary transition-colors">
                          {exp.role}
                        </h3>
                        <h4 className="font-sans text-sm font-bold text-on-surface-variant tracking-wide uppercase flex items-center gap-1.5">
                          {isWork ? <Briefcase className="w-3.5 h-3.5 text-primary" /> : <GraduationCap className="w-4 h-4 text-secondary" />}
                          {exp.company}
                        </h4>
                      </div>

                      <p className="font-sans text-sm sm:text-base text-on-surface-variant leading-relaxed">
                        {exp.description}
                      </p>

                      {/* Performance Highlights list */}
                      <ul className="space-y-2 pl-4 list-none">
                        {exp.highlights.map((hl, itemIdx) => (
                          <li key={itemIdx} className="text-xs sm:text-sm text-on-surface-variant/80 leading-relaxed flex items-start gap-2">
                            <span className="text-primary mt-1.5 shrink-0 block w-1 h-1 rounded-full bg-primary" />
                            <span>{hl}</span>
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  );
                })}

              </div>
            </div>
          </div>
        </section>

        {/* CONTACT / FOOTER SECTION */}
        <footer id="contact" className="relative z-10 w-full py-12 sm:py-16 px-6 border-t border-outline-variant/30 bg-[#15121b]/80 backdrop-blur-3xl">
          <div className="w-full space-y-16">
            
            {/* Call to action card */}
            <div className="text-center space-y-8 max-w-3xl mx-auto flex flex-col items-center">
              <span className="text-xs font-mono text-primary uppercase tracking-widest flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-primary animate-pulse" /> Secure Connection Portal
              </span>
              <h2 className="font-display text-4xl sm:text-5xl md:text-6xl text-white font-bold tracking-tight leading-tight">
                Let's build something extraordinary.
              </h2>
              <p className="font-sans text-base sm:text-lg text-on-surface-variant/90 max-w-2xl leading-relaxed">
                Available for freelance contracts, full-time system engineering vacancies, and creative collaborative briefs. Open to discussing code architecture, interface layout systems, or remote technical roles.
              </p>
              
              <div className="pt-4">
                <MagneticButton
                  onClick={() => handleOpenContactWithTopic('Contract / Freelance Project')}
                  className="bg-primary text-background font-semibold py-4 px-10 text-lg hover:bg-primary/95 hover:shadow-[0_0_30px_rgba(210,187,255,0.4)] transition-all"
                >
                  Get in Touch
                </MagneticButton>
              </div>
            </div>

            {/* Middle horizontal divider */}
            <div className="h-[1px] w-full bg-white/5" />

            {/* Social links & Copyright bottom block */}
            <div className="flex flex-col md:flex-row justify-between items-center gap-8 pt-4">
              <div className="text-center md:text-left space-y-2">
                <a href="#hero" className="font-display text-2xl text-primary font-bold tracking-tighter hover:scale-105 transition-transform block">
                  Mansi Jain
                </a>
                <p className="font-mono text-[10px] sm:text-xs text-on-surface-variant tracking-wider uppercase">
                  © {new Date().getFullYear()} Mansi Jain. Built with technical luxury.
                </p>
              </div>

              {/* Verified links with click animations / redirections */}
              <div className="flex flex-wrap justify-center gap-6 sm:gap-8">
                {[
                  { name: 'LinkedIn', icon: <Linkedin className="w-4 h-4" />, href: 'https://www.linkedin.com/in/mansi-jain1904' },
                  { name: 'GitHub', icon: <Github className="w-4 h-4" />, href: 'https://github.com/Mansij19' }
                ].map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-xs tracking-wider uppercase text-on-surface-variant hover:text-secondary flex items-center gap-1.5 transition-colors opacity-80 hover:opacity-100"
                  >
                    {social.icon}
                    <span>{social.name}</span>
                  </a>
                ))}
              </div>
            </div>

          </div>
        </footer>
      </main>

      {/* MODAL VIEWPORTS (AnimatePresence powered popups) */}
      <AnimatePresence>
        {/* Project detail viewer */}
        {selectedProject && (
          <ProjectModal 
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
            onGetInTouch={() => {
              const projTitle = selectedProject.title;
              setSelectedProject(null);
              handleOpenContactWithTopic(`Project Integration: ${projTitle}`);
            }}
          />
        )}

        {/* Dispatch Contact Form */}
        {isContactOpen && (
          <ContactModal 
            isOpen={isContactOpen}
            onClose={() => setIsContactOpen(false)}
            initialProjectInterest={initialContactInterest}
          />
        )}

        {/* Dynamic Resume presentation */}
        {isResumeOpen && (
          <ResumeModal 
            isOpen={isResumeOpen}
            onClose={() => setIsResumeOpen(false)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
