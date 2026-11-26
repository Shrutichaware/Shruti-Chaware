import {AlertCircle, CheckCircle2, Github, Linkedin, Mail, MapPin, Send} from 'lucide-react';
import {type FormEvent, useState} from 'react';
import {PROFILE} from '../data/portfolioData';
import {isEmailJsConfigured, sendContactViaEmailJs} from '../lib/emailjsConnection';
import {SectionHeader} from './SectionHeader';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export function ContactSection() {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const trimmed = {
      name: form.name.trim(),
      email: form.email.trim(),
      subject: form.subject.trim(),
      message: form.message.trim(),
    };

    if (trimmed.name.length < 2) {
      setStatus('error');
      setFeedback('Please enter your full name (at least 2 characters).');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed.email)) {
      setStatus('error');
      setFeedback('Please provide a valid email address.');
      return;
    }
    if (trimmed.subject.length < 2) {
      setStatus('error');
      setFeedback('Please enter a subject (at least 2 characters).');
      return;
    }
    if (trimmed.message.length < 10) {
      setStatus('error');
      setFeedback('Please enter a message of at least 10 characters.');
      return;
    }

    setStatus('submitting');
    setFeedback('');

    try {
      if (isEmailJsConfigured()) {
        await sendContactViaEmailJs(trimmed);
        // Best-effort backend log of validated inquiry
        await fetch('/api/contact', {
          method: 'POST',
          headers: {'Content-Type': 'application/json'},
          body: JSON.stringify(trimmed),
        }).catch(() => undefined);

        setStatus('success');
        setFeedback(
          'Thank you! Your message has been sent via EmailJS and Shruti will respond shortly.',
        );
        setForm({name: '', email: '', subject: '', message: ''});
        return;
      }

      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(trimmed),
      });
      const data = await response.json();

      if (!response.ok || !data.success) {
        setStatus('error');
        setFeedback(
          data.error || 'Unable to send your message. Please verify your details and try again.',
        );
        return;
      }

      setStatus('success');
      setFeedback(
        data.message || 'Thank you for reaching out. Your message has been received.',
      );
      setForm({name: '', email: '', subject: '', message: ''});
    } catch {
      setStatus('error');
      setFeedback(
        'Unable to deliver your message right now. Please try emailing directly at shrutichaware100@gmail.com.',
      );
    }
  };

  return (
    <section id="contact" className="border-b border-slate-400/10 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          kicker="Contact"
          title="Let's Connect"
          subtitle={PROFILE.contact.description}
        />

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Column: Direct Details & Links */}
          <div className="lg:col-span-5 flex flex-col justify-between rounded-2xl border border-blue-400/15 bg-[#151F32] p-6 sm:p-8">
            <div>
              <h3 className="text-xl font-bold text-white">Direct Contact</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#A7B2C5]">
                Available for full-time entry-level roles, internships, and collaborative analytics
                initiatives.
              </p>

              <dl className="mt-6 space-y-5 divide-y divide-slate-400/12">
                <div className="flex items-start gap-3.5 pt-1">
                  <Mail className="mt-0.5 h-5 w-5 text-[#00D4FF] shrink-0" aria-hidden="true" />
                  <div>
                    <dt className="text-xs font-medium text-[#A7B2C5]">Email</dt>
                    <dd className="mt-0.5 text-sm font-medium text-white break-all">
                      <a
                        href={`mailto:${PROFILE.contact.email}`}
                        className="hover:text-[#00D4FF] transition-colors"
                      >
                        {PROFILE.contact.email}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 pt-4">
                  <MapPin className="mt-0.5 h-5 w-5 text-[#00D4FF] shrink-0" aria-hidden="true" />
                  <div>
                    <dt className="text-xs font-medium text-[#A7B2C5]">Preferred Job Location</dt>
                    <dd className="mt-0.5 text-sm font-medium text-white">
                      {PROFILE.contact.location}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 pt-4">
                  <Linkedin className="mt-0.5 h-5 w-5 text-[#00D4FF] shrink-0" aria-hidden="true" />
                  <div>
                    <dt className="text-xs font-medium text-[#A7B2C5]">LinkedIn</dt>
                    <dd className="mt-0.5 text-sm font-medium text-white break-all">
                      <a
                        href={PROFILE.contact.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-[#00D4FF] transition-colors"
                      >
                        linkedin.com/in/shruti-chaware2004
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 pt-4">
                  <Github className="mt-0.5 h-5 w-5 text-[#00D4FF] shrink-0" aria-hidden="true" />
                  <div>
                    <dt className="text-xs font-medium text-[#A7B2C5]">GitHub</dt>
                    <dd className="mt-0.5 text-sm font-medium text-white break-all">
                      <a
                        href={PROFILE.contact.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-[#00D4FF] transition-colors"
                      >
                        github.com/Shrutichaware
                      </a>
                    </dd>
                  </div>
                </div>
              </dl>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3 pt-4 border-t border-slate-400/12">
              <a
                href={`mailto:${PROFILE.contact.email}`}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2 text-xs sm:text-sm font-semibold text-white shadow-[0_0_20px_rgba(37,99,235,0.3)] transition-colors hover:bg-[#1D4ED8] whitespace-nowrap shrink-0"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Email Me</span>
              </a>

              <a
                href={PROFILE.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-slate-400/20 bg-[#111827] px-4 py-2 text-xs sm:text-sm font-semibold text-white transition-colors hover:border-[#00D4FF]/50 whitespace-nowrap shrink-0"
              >
                <Linkedin className="h-4 w-4 text-[#00D4FF]" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>

              <a
                href={PROFILE.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-slate-400/20 bg-[#111827] px-4 py-2 text-xs sm:text-sm font-semibold text-white transition-colors hover:border-[#00D4FF]/50 whitespace-nowrap shrink-0"
              >
                <Github className="h-4 w-4 text-[#00D4FF]" aria-hidden="true" />
                <span>GitHub</span>
              </a>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7 rounded-2xl border border-blue-400/15 bg-[#151F32] p-6 sm:p-8">
            <h3 className="text-xl font-bold text-white">Send a Message</h3>
            <p className="mt-1 text-sm text-[#A7B2C5]">
              Share an opportunity, interview request, or analytical collaboration inquiry.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-semibold text-slate-200">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm((prev) => ({...prev, name: e.target.value}))}
                    placeholder="Your full name"
                    className="mt-1.5 w-full rounded-lg border border-slate-400/20 bg-[#080D1B] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 transition-colors focus:border-[#00D4FF] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-xs font-semibold text-slate-200">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm((prev) => ({...prev, email: e.target.value}))}
                    placeholder="you@company.com"
                    className="mt-1.5 w-full rounded-lg border border-slate-400/20 bg-[#080D1B] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 transition-colors focus:border-[#00D4FF] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-subject" className="block text-xs font-semibold text-slate-200">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  required
                  value={form.subject}
                  onChange={(e) => setForm((prev) => ({...prev, subject: e.target.value}))}
                  placeholder="Data Analyst Opportunity — Pune"
                  className="mt-1.5 w-full rounded-lg border border-slate-400/20 bg-[#080D1B] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 transition-colors focus:border-[#00D4FF] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-xs font-semibold text-slate-200">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  value={form.message}
                  onChange={(e) => setForm((prev) => ({...prev, message: e.target.value}))}
                  placeholder="Write your message here..."
                  className="mt-1.5 w-full resize-y rounded-lg border border-slate-400/20 bg-[#080D1B] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 transition-colors focus:border-[#00D4FF] focus:outline-none"
                />
              </div>

              {status === 'success' && (
                <div
                  role="status"
                  className="flex items-start gap-2.5 rounded-lg border border-emerald-500/35 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-300"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
                  <span>{feedback}</span>
                </div>
              )}

              {status === 'error' && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 rounded-lg border border-rose-500/35 bg-rose-500/10 px-4 py-3 text-sm text-rose-300"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" aria-hidden="true" />
                  <span>{feedback}</span>
                </div>
              )}

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#2563EB] px-6 py-2.5 text-sm font-semibold text-white shadow-[0_0_24px_rgba(37,99,235,0.35)] transition-all duration-200 hover:bg-[#1D4ED8] disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D4FF] cursor-pointer"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>{status === 'submitting' ? 'Sending Message...' : 'Send Message'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
