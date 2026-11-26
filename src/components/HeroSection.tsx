import {ArrowRight, BarChart3, Camera, Code2, Database, Download, RotateCcw, Table2} from 'lucide-react';
import {AnimatePresence, motion, useReducedMotion} from 'motion/react';
import {type ChangeEvent, useEffect, useRef, useState} from 'react';
import {PROFILE} from '../data/portfolioData';

interface HeroSectionProps {
  avatarUrl: string;
  hasCustomAvatar: boolean;
  onAvatarChange: (newDataUrl: string) => void;
  onResetAvatar: () => void;
}

export function HeroSection({
  avatarUrl,
  hasCustomAvatar,
  onAvatarChange,
  onResetAvatar,
}: HeroSectionProps) {
  const [titleIndex, setTitleIndex] = useState(0);
  const [imageError, setImageError] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    setImageError(false);
  }, [avatarUrl]);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setTitleIndex((prev) => (prev + 1) % PROFILE.animatedTitles.length);
    }, 3200);
    return () => window.clearInterval(interval);
  }, []);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onAvatarChange(reader.result);
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  return (
    <section id="home" className="relative overflow-hidden border-b border-slate-400/10 py-14 sm:py-20 lg:py-24">
      {/* Subtle atmospheric navy-blue background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-0 h-[420px] w-[420px] rounded-full bg-[#2563EB]/14 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/4 h-[320px] w-[320px] rounded-full bg-[#00D4FF]/8 blur-[110px]"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Intro, Animated Title, Tagline, CTAs */}
          <div className="lg:col-span-7">
            <p className="text-sm font-medium tracking-wide text-[#00D4FF]">Hello, I&apos;m</p>

            <h1 className="mt-2 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
              {PROFILE.name}
            </h1>

            <div className="mt-3 min-h-[2.25rem] flex items-center" aria-live="polite">
              <AnimatePresence mode="wait">
                <motion.p
                  key={PROFILE.animatedTitles[titleIndex]}
                  initial={prefersReducedMotion ? {opacity: 1} : {opacity: 0, y: 8}}
                  animate={{opacity: 1, y: 0}}
                  exit={prefersReducedMotion ? {opacity: 1} : {opacity: 0, y: -8}}
                  transition={{duration: 0.28, ease: [0.16, 1, 0.3, 1]}}
                  className="text-lg font-semibold text-[#A7B2C5] sm:text-xl"
                >
                  <span className="text-[#00D4FF]">{PROFILE.animatedTitles[titleIndex]}</span>
                  <span className="mx-2 text-slate-500" aria-hidden="true">
                    ·
                  </span>
                  <span className="text-sm sm:text-base font-normal text-[#A7B2C5]">
                    Data Analyst | Business Analyst | Power BI Developer
                  </span>
                </motion.p>
              </AnimatePresence>
            </div>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#A7B2C5]">
              {PROFILE.heroIntro}
            </p>

            <p className="mt-4 text-sm font-medium tracking-wide text-slate-200">
              &ldquo;{PROFILE.tagline}&rdquo;
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('projects')?.scrollIntoView({behavior: 'smooth'});
                }}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white shadow-[0_0_24px_rgba(37,99,235,0.4)] transition-all duration-200 hover:bg-[#1D4ED8] hover:shadow-[0_0_28px_rgba(0,212,255,0.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D4FF] whitespace-nowrap shrink-0"
              >
                <span>Explore My Projects</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                download="Shruti_Chaware_Resume.pdf"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-400/25 bg-[#151F32]/80 px-6 py-3 text-sm font-semibold text-white transition-all duration-200 hover:border-[#00D4FF]/50 hover:bg-[#151F32] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D4FF] whitespace-nowrap shrink-0"
              >
                <Download className="h-4 w-4 text-[#00D4FF]" aria-hidden="true" />
                <span>Download Resume</span>
              </a>
            </div>
          </div>

          {/* Right Column: Replaceable Portrait + Floating Analytical Elements */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[360px]">
              {/* Subtle blue & cyan backdrop glow */}
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-3xl bg-gradient-to-tr from-[#2563EB]/25 via-[#00D4FF]/12 to-transparent blur-2xl"
              />

              {/* Main Portrait Card */}
              <div className="group relative overflow-hidden rounded-2xl border border-blue-400/25 bg-[#151F32] shadow-2xl">
                <div className="aspect-[3/4] w-full overflow-hidden bg-[#111827]">
                  {!imageError ? (
                    <img
                      src={avatarUrl}
                      alt="Shruti Chaware — Data Analyst portrait"
                      referrerPolicy="no-referrer"
                      onError={() => setImageError(true)}
                      className={`h-full w-full object-cover object-top transition-transform duration-300 ${
                        hasCustomAvatar
                          ? 'group-hover:scale-[1.02]'
                          : 'scale-[1.08] group-hover:scale-[1.11]'
                      }`}
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#151F32] to-[#080D1B] p-6 text-center">
                      <BarChart3 className="h-12 w-12 text-[#00D4FF]" aria-hidden="true" />
                      <p className="mt-3 text-base font-semibold text-white">{PROFILE.name}</p>
                      <p className="mt-1 text-xs text-[#A7B2C5]">Data Analyst Portrait</p>
                    </div>
                  )}
                </div>

                {/* Replaceable photo overlay control */}
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="sr-only"
                  aria-label="Upload custom profile photograph"
                />
                <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 bg-gradient-to-t from-[#080D1B]/95 via-[#080D1B]/70 to-transparent p-3.5 opacity-95 sm:opacity-0 sm:transition-opacity sm:duration-200 sm:group-hover:opacity-100 sm:group-focus-within:opacity-100">
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="inline-flex items-center gap-1.5 rounded-md border border-slate-400/25 bg-[#151F32]/90 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:border-[#00D4FF]/60 hover:text-[#00D4FF] cursor-pointer"
                  >
                    <Camera className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Replace Photo</span>
                  </button>

                  {hasCustomAvatar && (
                    <button
                      type="button"
                      onClick={onResetAvatar}
                      className="inline-flex items-center gap-1 rounded-md border border-slate-400/20 bg-[#111827]/90 px-2.5 py-1.5 text-xs font-medium text-[#A7B2C5] transition-colors hover:text-white cursor-pointer"
                    >
                      <RotateCcw className="h-3 w-3" aria-hidden="true" />
                      <span>Reset</span>
                    </button>
                  )}
                </div>
              </div>

              {/* Floating Analytical Tool Cards (Clean architectural tiles, zero pills/dots) */}
              <div className="pointer-events-none hidden sm:flex absolute -left-8 top-8 items-center gap-2.5 rounded-lg border border-blue-400/25 bg-[#151F32]/92 px-3 py-2 backdrop-blur-md shadow-lg">
                <Database className="h-4 w-4 text-[#00D4FF]" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold text-white leading-none">SQL</p>
                  <p className="mt-0.5 text-[11px] text-[#A7B2C5] leading-none">MySQL · SQL Server</p>
                </div>
              </div>

              <div className="pointer-events-none hidden sm:flex absolute -right-7 top-16 items-center gap-2.5 rounded-lg border border-blue-400/25 bg-[#151F32]/92 px-3 py-2 backdrop-blur-md shadow-lg">
                <BarChart3 className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold text-white leading-none">Power BI</p>
                  <p className="mt-0.5 text-[11px] text-[#A7B2C5] leading-none">DAX · Power Query</p>
                </div>
              </div>

              <div className="pointer-events-none hidden sm:flex absolute -left-6 bottom-20 items-center gap-2.5 rounded-lg border border-blue-400/25 bg-[#151F32]/92 px-3 py-2 backdrop-blur-md shadow-lg">
                <Code2 className="h-4 w-4 text-[#00D4FF]" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold text-white leading-none">Python</p>
                  <p className="mt-0.5 text-[11px] text-[#A7B2C5] leading-none">Pandas · NumPy</p>
                </div>
              </div>

              <div className="pointer-events-none hidden sm:flex absolute -right-5 bottom-10 items-center gap-2.5 rounded-lg border border-blue-400/25 bg-[#151F32]/92 px-3 py-2 backdrop-blur-md shadow-lg">
                <Table2 className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold text-white leading-none">Excel</p>
                  <p className="mt-0.5 text-[11px] text-[#A7B2C5] leading-none">Pivot · XLOOKUP</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width Career Focus & Location Strip below Hero Split */}
        <div className="mt-12 border-t border-slate-400/12 pt-6">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm text-[#A7B2C5]">
              <span className="font-semibold text-white">Target Roles:</span>
              {PROFILE.careerFocus.map((role, index) => (
                <span key={role} className="inline-flex items-center gap-3">
                  <span>{role}</span>
                  {index < PROFILE.careerFocus.length - 1 && (
                    <span aria-hidden="true" className="text-slate-600">
                      ·
                    </span>
                  )}
                </span>
              ))}
            </div>
            <p className="text-xs sm:text-sm text-[#A7B2C5] whitespace-nowrap shrink-0">
              <span className="font-semibold text-white">Preferred Location:</span> Pune, Maharashtra, India
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
