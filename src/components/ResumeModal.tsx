import React, { useRef } from 'react';
import { motion } from 'motion/react';
import { X, Printer, Download, MapPin, Mail, Phone, Calendar, Award, BookOpen, Briefcase, FileCode, CheckCircle2 } from 'lucide-react';
import { EXPERIENCE_DATA, SKILLS_DATA } from '../data';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  const resumePrintRef = useRef<HTMLDivElement>(null);

  if (!isOpen) return null;

  const handlePrint = () => {
    const printContent = resumePrintRef.current?.innerHTML;
    if (!printContent) return;

    const originalContent = document.body.innerHTML;
    const printWindow = window.open('', '_blank');
    if (printWindow) {
      printWindow.document.write(`
        <html>
          <head>
            <title>Mansi Jain - Resume</title>
            <script src="https://cdn.tailwindcss.com"></script>
            <style>
              body { background: white; color: black; font-family: sans-serif; padding: 40px; }
              @media print {
                body { padding: 0; }
                .no-print { display: none; }
              }
            </style>
          </head>
          <body>
            <div>${printContent}</div>
            <script>
              window.onload = function() {
                window.print();
                window.close();
              };
            </script>
          </body>
        </html>
      `);
      printWindow.document.close();
    }
  };

  const handleFakeDownload = () => {
    // Generate a simple TXT/Markdown resume payload and trigger download as a real file!
    const resumeText = `
MANSI JAIN
Computer Science Engineer & Frontend Developer
Email: mansijain.dev@gmail.com | Portfolio: Mansi Jain Portfolio

==================================================
SUMMARY
==================================================
Computer Science Engineer specializing in frontend development. Focused on bridging the gap
between sophisticated design and robust engineering, creating high-performance, beautiful digital experiences.

==================================================
TECHNICAL SKILLS
==================================================
* Frontend: React, Vue, Next.js, Vite, HTML5/Web Components
* Styling: Tailwind CSS, SCSS, CSS-in-JS, Responsive Design
* Languages: TypeScript, JavaScript (ES6+), C++, SQL
* Architecture: Redux Toolkit, GraphQL, REST APIs, Micro-frontends, Git

==================================================
PROFESSIONAL EXPERIENCE
==================================================
1. SENIOR FRONTEND ENGINEER | TechNova Solutions (2023 - Present)
   * Leading architecture and development of core product interfaces.
   * Mentoring junior developers and establishing engineering standards.
   * Boosted Core Web Vitals across the platform by 35% through image/asset optimization.

2. FRONTEND DEVELOPER | Creative Digital (2021 - 2023)
   * Developed responsive web applications for international clients.
   * Improved overall web performance and bundle footprint by 40%.
   * Created rich micro-animations with Framer Motion.

==================================================
EDUCATION
==================================================
* B.TECH COMPUTER SCIENCE & ENGINEERING | University of Engineering (2017 - 2021)
  Graduated with Honors. Specialized in human-computer interaction and web technologies.
    `;

    const blob = new Blob([resumeText], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Mansi_Jain_Resume.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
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

      {/* Resume Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        transition={{ type: 'spring', duration: 0.5 }}
        className="relative w-full max-w-4xl glass-surface rounded-3xl overflow-hidden border border-white/10 shadow-2xl z-10 h-[90vh] flex flex-col"
      >
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-primary via-tertiary to-secondary" />

        {/* Header toolbar */}
        <div className="p-6 border-b border-white/5 flex justify-between items-center bg-surface-container-lowest/50">
          <div className="flex gap-2">
            <span className="w-3 h-3 rounded-full bg-red-500/80" />
            <span className="w-3 h-3 rounded-full bg-yellow-500/80" />
            <span className="w-3 h-3 rounded-full bg-green-500/80" />
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={handlePrint}
              className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-on-surface-variant hover:text-white transition-colors cursor-pointer border border-white/5 flex items-center gap-2 text-xs font-mono uppercase tracking-wider"
              title="Print resume"
            >
              <Printer className="w-4 h-4" /> Print
            </button>
            <button
              onClick={handleFakeDownload}
              className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-on-surface-variant hover:text-white transition-colors cursor-pointer border border-white/5 flex items-center gap-2 text-xs font-mono uppercase tracking-wider"
              title="Download TXT resume"
            >
              <Download className="w-4 h-4" /> Download TXT
            </button>
            <button
              onClick={onClose}
              className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-on-surface-variant hover:text-white transition-colors cursor-pointer border border-white/5"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Scrollable Document */}
        <div className="overflow-y-auto flex-1 p-8 md:p-12 space-y-10" ref={resumePrintRef}>
          {/* Header */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 border-b border-white/5 pb-8">
            <div className="space-y-2">
              <h1 className="font-display text-4xl md:text-5xl text-white font-bold leading-none tracking-tight">
                Mansi Jain
              </h1>
              <p className="font-mono text-sm text-primary uppercase tracking-widest">
                Computer Science Engineer &amp; Frontend Architect
              </p>
            </div>
            <div className="space-y-1.5 text-xs font-mono text-on-surface-variant md:text-right">
              <div className="flex items-center md:justify-end gap-2">
                <Mail className="w-3.5 h-3.5 text-secondary" /> mansijain.dev@gmail.com
              </div>
              <div className="flex items-center md:justify-end gap-2">
                <MapPin className="w-3.5 h-3.5 text-secondary" /> San Francisco, CA
              </div>
              <div className="flex items-center md:justify-end gap-2">
                <Award className="w-3.5 h-3.5 text-secondary" /> Honors Engineering
              </div>
            </div>
          </div>

          {/* Profile Summary */}
          <div className="space-y-3">
            <h2 className="text-sm font-mono text-primary uppercase tracking-widest flex items-center gap-2">
              <Award className="w-4 h-4" /> Professional Profile
            </h2>
            <p className="text-sm md:text-base text-on-surface-variant leading-relaxed">
              Meticulous Computer Science Engineer specializing in client-side architectures, pixel-perfect user interface design, and robust front-end systems engineering. Proven track record of boosting system speed, improving core vitals, and bridging the gap between design systems and complex engineering workflows.
            </p>
          </div>

          {/* Core Technical skills */}
          <div className="space-y-4">
            <h2 className="text-sm font-mono text-secondary uppercase tracking-widest flex items-center gap-2">
              <FileCode className="w-4 h-4" /> Core Technical Stack
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {SKILLS_DATA.map((cat) => (
                <div key={cat.id} className="p-4 rounded-xl bg-white/[0.02] border border-white/5">
                  <h3 className="font-sans font-bold text-white text-sm mb-2">{cat.title}</h3>
                  <div className="flex flex-wrap gap-1.5">
                    {cat.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-2.5 py-0.5 rounded text-[10px] font-mono uppercase bg-primary-container/10 text-primary border border-primary-container/20"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Professional Journey */}
          <div className="space-y-6">
            <h2 className="text-sm font-mono text-primary uppercase tracking-widest flex items-center gap-2">
              <Briefcase className="w-4 h-4" /> Professional Experience
            </h2>
            <div className="space-y-8 pl-4 border-l border-white/5">
              {EXPERIENCE_DATA.filter((exp) => exp.type === 'work').map((exp) => (
                <div key={exp.id} className="relative space-y-2">
                  <div className="absolute -left-[21px] top-1.5 w-2 h-2 rounded-full bg-primary" />
                  <div className="flex justify-between items-start flex-wrap gap-2">
                    <div>
                      <h3 className="font-sans font-bold text-white text-base">{exp.role}</h3>
                      <p className="text-xs font-mono text-on-surface-variant">{exp.company}</p>
                    </div>
                    <span className="text-xs font-mono text-secondary px-2 py-0.5 rounded bg-secondary-container/10 border border-secondary-container/20">
                      {exp.period}
                    </span>
                  </div>
                  <p className="text-xs md:text-sm text-on-surface-variant">{exp.description}</p>
                  <ul className="list-disc pl-4 space-y-1 text-xs text-on-surface-variant">
                    {exp.highlights.map((hl, idx) => (
                      <li key={idx}>{hl}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Education */}
          <div className="space-y-6">
            <h2 className="text-sm font-mono text-secondary uppercase tracking-widest flex items-center gap-2">
              <BookOpen className="w-4 h-4" /> Academic Credentials
            </h2>
            <div className="space-y-6 pl-4 border-l border-white/5">
              {EXPERIENCE_DATA.filter((exp) => exp.type === 'education').map((exp) => (
                <div key={exp.id} className="relative space-y-2">
                  <div className="absolute -left-[21px] top-1.5 w-2 h-2 rounded-full bg-secondary" />
                  <div className="flex justify-between items-start flex-wrap gap-2">
                    <div>
                      <h3 className="font-sans font-bold text-white text-base">{exp.role}</h3>
                      <p className="text-xs font-mono text-on-surface-variant">{exp.company}</p>
                    </div>
                    <span className="text-xs font-mono text-primary px-2 py-0.5 rounded bg-primary-container/10 border border-primary-container/20">
                      {exp.period}
                    </span>
                  </div>
                  <p className="text-xs md:text-sm text-on-surface-variant">{exp.description}</p>
                  <ul className="list-disc pl-4 space-y-1 text-xs text-on-surface-variant">
                    {exp.highlights.map((hl, idx) => (
                      <li key={idx}>{hl}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default ResumeModal;
