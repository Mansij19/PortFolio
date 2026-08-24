import React, { useState, FormEvent } from 'react';
import { motion } from 'motion/react';
import { X, Send, CheckCircle2, Sparkles, Mail, User, MessageSquare } from 'lucide-react';
import { ContactFormInput } from '../types';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialProjectInterest?: string;
}

export const ContactModal: React.FC<ContactModalProps> = ({
  isOpen,
  onClose,
  initialProjectInterest = 'Job / Internship',
}) => {
  const [form, setForm] = useState<ContactFormInput>({
    name: '',
    email: '',
    projectType: initialProjectInterest,
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    if (!form.name || !form.email || !form.message) {
      setError('Please fill in all required fields.');
      return;
    }
    if (!EMAIL_RE.test(form.email)) {
      setError('Please enter a valid email address.');
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch('http://localhost:5000/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          subject: form.projectType,
          message: form.message,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Something went wrong.');
      setIsSuccess(true);
      setForm({ name: '', email: '', projectType: initialProjectInterest, message: '' });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to send message. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const projectTypes = [
    'Job / Internship',
    'Project / Freelance',
    'Collaboration',
    'General Inquiry',
  ];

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

      {/* Form Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        transition={{ type: 'spring', duration: 0.5 }}
        className="relative w-full max-w-xl glass-surface rounded-3xl overflow-hidden border border-white/10 shadow-2xl z-10 max-h-[90vh] flex flex-col"
      >
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-primary via-tertiary to-secondary" />

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-full bg-white/5 hover:bg-white/10 text-on-surface-variant hover:text-white transition-colors border border-white/5 cursor-pointer z-20"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Dynamic State Layout */}
        <div className="p-8 md:p-10 overflow-y-auto flex-1">
          {!isSuccess ? (
            <form onSubmit={handleSubmit} className="space-y-6 pt-4">
              <div className="space-y-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-mono tracking-widest uppercase bg-primary-container/10 border border-primary-container/30 text-primary">
                  <Sparkles className="w-3 h-3" /> Connect &amp; Collaborate
                </span>
                <h3 className="font-display text-3xl font-bold text-white">
                  Let&apos;s Build Something Great
                </h3>
                <p className="text-sm text-on-surface-variant">
                  Have a project, opportunity, or idea in mind? I&apos;d love to hear about it.
                </p>
              </div>

              {/* Name field */}
              <div className="space-y-2">
                <label htmlFor="contact-name" className="block text-xs font-mono uppercase tracking-wider text-on-surface-variant">
                  Full Name <span className="text-primary">*</span>
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-3.5 w-4 h-4 text-outline" />
                  <input
                    id="contact-name"
                    required
                    aria-required="true"
                    type="text"
                    placeholder="Your name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full pl-10 pr-4 py-3 bg-surface-container-low border border-white/5 rounded-xl text-white text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                  />
                </div>
              </div>

              {/* Email field */}
              <div className="space-y-2">
                <label htmlFor="contact-email" className="block text-xs font-mono uppercase tracking-wider text-on-surface-variant">
                  Email Address <span className="text-primary">*</span>
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3.5 w-4 h-4 text-outline" />
                  <input
                    id="contact-email"
                    required
                    aria-required="true"
                    type="email"
                    placeholder="your@email.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full pl-10 pr-4 py-3 bg-surface-container-low border border-white/5 rounded-xl text-white text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                  />
                </div>
              </div>

              {/* Engagement Type */}
              <div className="space-y-2">
                <label className="block text-xs font-mono uppercase tracking-wider text-on-surface-variant">
                  What Can I Help You With?
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {projectTypes.map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setForm({ ...form, projectType: type })}
                      className={`text-left p-3 rounded-xl border text-xs font-medium transition-all cursor-pointer ${
                        form.projectType === type
                          ? 'bg-primary-container/20 border-primary text-white'
                          : 'bg-surface-container-lowest/40 border-white/5 text-on-surface-variant hover:border-white/20'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              {/* Message field */}
              <div className="space-y-2">
                <label htmlFor="contact-message" className="block text-xs font-mono uppercase tracking-wider text-on-surface-variant">
                  Message <span className="text-primary">*</span>
                </label>
                <div className="relative">
                  <MessageSquare className="absolute left-3 top-3.5 w-4 h-4 text-outline" />
                  <textarea
                    id="contact-message"
                    required
                    aria-required="true"
                    rows={4}
                    placeholder="Tell me about your project, opportunity, or idea..."
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full pl-10 pr-4 py-3 bg-surface-container-low border border-white/5 rounded-xl text-white text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all resize-none"
                  />
                </div>
              </div>

              {error && (
                <p className="text-xs text-red-400 text-center" role="alert">
                  {error}
                </p>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 rounded-xl bg-primary text-background font-medium hover:bg-primary/90 active:scale-95 transition-all flex items-center justify-center gap-2 text-sm font-sans cursor-pointer disabled:opacity-50 disabled:pointer-events-none"
              >
                {isSubmitting ? (
                  <div className="w-5 h-5 border-2 border-background border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    Send Message <Send className="w-4 h-4" />
                  </>
                )}
              </button>
              <p className="text-center text-xs text-on-surface-variant/70">
                Your information is only used to respond to your inquiry.
              </p>
            </form>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-12 space-y-6 flex flex-col items-center justify-center"
            >
              <div className="p-4 rounded-full bg-primary/10 border border-primary/20 w-fit">
                <CheckCircle2 className="w-16 h-16 text-primary animate-pulse" />
              </div>
              <div className="space-y-2 max-w-sm">
                <h3 className="font-display text-2xl font-bold text-white">
                  Message Sent Successfully!
                </h3>
                <p className="text-sm text-on-surface-variant leading-relaxed">
                  Thank you for reaching out. Your message has been delivered, and I&apos;ll get back to you as soon as possible — usually within 24 hours.
                </p>
              </div>
              <button
                onClick={onClose}
                className="px-6 py-2.5 rounded-full bg-white/5 hover:bg-white/10 text-sm font-medium text-white border border-white/10 transition-colors cursor-pointer"
              >
                Return to Workspace
              </button>
            </motion.div>
          )}
        </div>
      </motion.div>
    </div>
  );
};

export default ContactModal;
