import {
  ArrowUp,
  BarChart3,
  Briefcase,
  Check,
  Code2,
  Database,
  ExternalLink,
  FileSpreadsheet,
  Github,
  GraduationCap,
  LineChart,
  Linkedin,
  PieChart,
  Search,
  Settings2,
  Table2,
  TrendingUp,
  Wrench,
} from 'lucide-react';
import {motion, useReducedMotion} from 'motion/react';
import {type ReactNode, useEffect, useState} from 'react';
import {CertificationsSection} from './components/CertificationsSection';
import {ContactSection} from './components/ContactSection';
import {HeroSection} from './components/HeroSection';
import {NAV_ITEMS, Navbar} from './components/Navbar';
import {ProjectPreviewModal} from './components/ProjectPreviewModal';
import {SectionHeader} from './components/SectionHeader';
import {
  type CertificationItem,
  EDUCATION,
  EXPERIENCE,
  INITIAL_CERTIFICATIONS,
  INITIAL_PROJECTS,
  PROFILE,
  type ProjectItem,
  SERVICES,
  SKILL_CATEGORIES,
  type ServiceItem,
  type SkillCategory,
} from './data/portfolioData';

const STORAGE_KEYS = {
  avatar: 'shruti_portfolio_avatar',
  projects: 'shruti_portfolio_project_links',
  certs: 'shruti_portfolio_certifications',
};

function getSkillIcon(iconKey: SkillCategory['iconKey']) {
  switch (iconKey) {
    case 'code':
      return <Code2 className="h-5 w-5 text-[#00D4FF]" aria-hidden="true" />;
    case 'chart':
      return <BarChart3 className="h-5 w-5 text-[#00D4FF]" aria-hidden="true" />;
    case 'table':
      return <Table2 className="h-5 w-5 text-[#00D4FF]" aria-hidden="true" />;
    case 'database':
      return <Database className="h-5 w-5 text-[#00D4FF]" aria-hidden="true" />;
    case 'search':
      return <Search className="h-5 w-5 text-[#00D4FF]" aria-hidden="true" />;
    case 'wrench':
      return <Wrench className="h-5 w-5 text-[#00D4FF]" aria-hidden="true" />;
  }
}

function getServiceIcon(iconKey: ServiceItem['iconKey']) {
  switch (iconKey) {
    case 'analytics':
      return <LineChart className="h-5 w-5 text-[#00D4FF]" aria-hidden="true" />;
    case 'business':
      return <TrendingUp className="h-5 w-5 text-[#00D4FF]" aria-hidden="true" />;
    case 'mis':
      return <FileSpreadsheet className="h-5 w-5 text-[#00D4FF]" aria-hidden="true" />;
    case 'powerbi':
      return <PieChart className="h-5 w-5 text-[#00D4FF]" aria-hidden="true" />;
    case 'sql':
      return <Database className="h-5 w-5 text-[#00D4FF]" aria-hidden="true" />;
  }
}

function RevealBlock({children, className = ''}: {children: ReactNode; className?: string}) {
  const prefersReducedMotion = useReducedMotion();
  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }
  return (
    <motion.div
      initial={{opacity: 0, y: 18}}
      whileInView={{opacity: 1, y: 0}}
      viewport={{once: true, amount: 0.12}}
      transition={{duration: 0.4, ease: [0.16, 1, 0.3, 1]}}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [customAvatar, setCustomAvatar] = useState<string | null>(() => {
    try {
      return window.localStorage.getItem(STORAGE_KEYS.avatar);
    } catch {
      return null;
    }
  });

  const [projects, setProjects] = useState<ProjectItem[]>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEYS.projects);
      if (!saved) return INITIAL_PROJECTS;
      const parsed = JSON.parse(saved) as Record<string, {githubUrl?: string; liveDemoUrl?: string}>;
      return INITIAL_PROJECTS.map((proj) => ({
        ...proj,
        githubUrl: typeof parsed?.[proj.id]?.githubUrl === 'string' ? parsed[proj.id].githubUrl! : proj.githubUrl,
        liveDemoUrl:
          typeof parsed?.[proj.id]?.liveDemoUrl === 'string' ? parsed[proj.id].liveDemoUrl! : proj.liveDemoUrl,
      }));
    } catch {
      return INITIAL_PROJECTS;
    }
  });

  const [certifications, setCertifications] = useState<CertificationItem[]>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEYS.certs);
      if (!saved) return INITIAL_CERTIFICATIONS;
      const parsed = JSON.parse(saved);
      return Array.isArray(parsed) ? parsed : INITIAL_CERTIFICATIONS;
    } catch {
      return INITIAL_CERTIFICATIONS;
    }
  });

  const [modalProject, setModalProject] = useState<ProjectItem | null>(null);
  const [modalInitialTab, setModalInitialTab] = useState<'preview' | 'configure'>('preview');
  const [brokenProjectImages, setBrokenProjectImages] = useState<Record<string, boolean>>({});
  const [showBackToTop, setShowBackToTop] = useState(false);

  // Scroll-spy & back-to-top visibility
  useEffect(() => {
    const sectionIds = [...NAV_ITEMS.map((i) => i.id), 'certifications'];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          const id = visible[0].target.id;
          setActiveSection(id === 'certifications' ? 'education' : id);
        }
      },
      {rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.25, 0.5]},
    );

    elements.forEach((el) => observer.observe(el));

    const onScroll = () => {
      setShowBackToTop(window.scrollY > 480);
    };
    window.addEventListener('scroll', onScroll, {passive: true});

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const handleAvatarChange = (newDataUrl: string) => {
    setCustomAvatar(newDataUrl);
    try {
      window.localStorage.setItem(STORAGE_KEYS.avatar, newDataUrl);
    } catch {
      // Ignore storage quota errors cleanly
    }
  };

  const handleResetAvatar = () => {
    setCustomAvatar(null);
    try {
      window.localStorage.removeItem(STORAGE_KEYS.avatar);
    } catch {
      // Ignore
    }
  };

  const handleSaveProjectLinks = (
    projectId: ProjectItem['id'],
    githubUrl: string,
    liveDemoUrl: string,
  ) => {
    setProjects((prev) => {
      const updated = prev.map((p) =>
        p.id === projectId ? {...p, githubUrl, liveDemoUrl} : p,
      );
      try {
        const linkMap: Record<string, {githubUrl: string; liveDemoUrl: string}> = {};
        updated.forEach((item) => {
          linkMap[item.id] = {githubUrl: item.githubUrl, liveDemoUrl: item.liveDemoUrl};
        });
        window.localStorage.setItem(STORAGE_KEYS.projects, JSON.stringify(linkMap));
      } catch {
        // Ignore
      }
      setModalProject(updated.find((p) => p.id === projectId) ?? null);
      return updated;
    });
  };

  const persistCerts = (next: CertificationItem[]) => {
    setCertifications(next);
    try {
      window.localStorage.setItem(STORAGE_KEYS.certs, JSON.stringify(next));
    } catch {
      // Ignore
    }
  };

  const handleAddCert = (item: Omit<CertificationItem, 'id'>) => {
    const id = `cert-${Date.now()}`;
    persistCerts([...certifications, {id, ...item}]);
  };

  const handleUpdateCert = (item: CertificationItem) => {
    persistCerts(certifications.map((c) => (c.id === item.id ? item : c)));
  };

  const handleDeleteCert = (id: string) => {
    persistCerts(certifications.filter((c) => c.id !== id));
  };

  const openProjectModal = (project: ProjectItem, tab: 'preview' | 'configure') => {
    setModalInitialTab(tab);
    setModalProject(project);
  };

  const currentYear = new Date().getFullYear();

  return (
    <div className="min-h-screen bg-[#080D1B] text-white">
      <Navbar activeSection={activeSection} />

      <main>
        {/* 1. Hero Section */}
        <HeroSection
          avatarUrl={customAvatar || PROFILE.defaultAvatar}
          hasCustomAvatar={Boolean(customAvatar)}
          onAvatarChange={handleAvatarChange}
          onResetAvatar={handleResetAvatar}
        />

        {/* 2. About Me Section */}
        <section id="about" className="border-b border-slate-400/10 bg-[#111827]/40 py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <SectionHeader kicker="Introduction" title="About Me" />

            <RevealBlock className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7 rounded-2xl border border-blue-400/15 bg-[#151F32] p-6 sm:p-8">
                <h3 className="text-lg font-bold text-white">
                  Transforming Data Into Clear Business Decisions
                </h3>
                <div className="mt-4 space-y-4 text-base leading-relaxed text-[#A7B2C5]">
                  {PROFILE.aboutParagraphs.map((para) => (
                    <p key={para.slice(0, 32)}>{para}</p>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5 rounded-2xl border border-blue-400/15 bg-[#151F32] p-6 sm:p-8">
                <h3 className="text-lg font-bold text-white">Profile Overview</h3>
                <dl className="mt-5 divide-y divide-slate-400/12">
                  {PROFILE.highlights.map((row) => (
                    <div key={row.label} className="py-3.5 first:pt-0 last:pb-0">
                      <dt className="text-xs font-medium text-[#00D4FF]">{row.label}</dt>
                      <dd className="mt-1 text-sm font-medium text-white">{row.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </RevealBlock>
          </div>
        </section>

        {/* 3. Technical Skills Section */}
        <section id="skills" className="border-b border-slate-400/10 py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <SectionHeader
              kicker="Technical Expertise"
              title="Technical Skills"
              subtitle="Core languages, BI tools, database systems, and analytical workflows."
            />

            <RevealBlock className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {SKILL_CATEGORIES.map((category) => (
                <article
                  key={category.id}
                  className="rounded-2xl border border-blue-400/15 bg-[#151F32] p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#00D4FF]/35"
                >
                  <div className="flex items-center gap-3 border-b border-slate-400/12 pb-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-blue-400/20 bg-[#080D1B]">
                      {getSkillIcon(category.iconKey)}
                    </div>
                    <h3 className="text-base font-bold text-white">{category.title}</h3>
                  </div>

                  <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {category.skills.map((skill) => (
                      <li
                        key={skill}
                        className="flex items-center gap-2 text-sm text-[#A7B2C5]"
                      >
                        <Check className="h-3.5 w-3.5 shrink-0 text-[#00D4FF]" aria-hidden="true" />
                        <span>{skill}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </RevealBlock>
          </div>
        </section>

        {/* 4. Professional Experience Section */}
        <section id="experience" className="border-b border-slate-400/10 bg-[#111827]/40 py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <SectionHeader
              kicker="Training & Experience"
              title="Professional Experience"
              subtitle="Practical hands-on training in data cleaning, SQL querying, Python EDA, Excel reporting, and Power BI development."
            />

            <RevealBlock className="mx-auto mt-12 max-w-4xl">
              <div className="relative pl-8 sm:pl-10">
                {/* Vertical Timeline Line */}
                <div
                  aria-hidden="true"
                  className="absolute bottom-2 left-3 top-2 w-px bg-gradient-to-b from-[#00D4FF] via-[#2563EB]/60 to-transparent"
                />

                {/* Timeline Node */}
                <div
                  aria-hidden="true"
                  className="absolute left-0 top-1 flex h-6 w-6 items-center justify-center rounded-full border border-[#00D4FF]/60 bg-[#080D1B] text-[#00D4FF]"
                >
                  <Briefcase className="h-3 w-3" />
                </div>

                <article className="rounded-2xl border border-blue-400/15 bg-[#151F32] p-6 sm:p-8">
                  <div className="flex flex-col gap-2 border-b border-slate-400/12 pb-5 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <h3 className="text-xl font-bold text-white">{EXPERIENCE.role}</h3>
                      <p className="mt-1 text-sm font-semibold text-[#00D4FF]">
                        {EXPERIENCE.company}
                      </p>
                    </div>
                    <p className="font-mono text-xs font-medium tabular-nums text-[#A7B2C5]">
                      {EXPERIENCE.duration}
                    </p>
                  </div>

                  <ul className="mt-5 space-y-3 text-sm leading-relaxed text-[#A7B2C5]">
                    {EXPERIENCE.responsibilities.map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2563EB]"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </div>
            </RevealBlock>
          </div>
        </section>

        {/* 5. Projects Section (Strictly the 2 Specified Projects) */}
        <section id="projects" className="border-b border-slate-400/10 py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <SectionHeader
              kicker="Analytical Work"
              title="Projects"
              subtitle="Interactive business intelligence dashboards turning structured datasets into actionable executive views."
            />

            <RevealBlock className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
              {projects.map((project) => (
                <article
                  key={project.id}
                  className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-blue-400/15 bg-[#151F32] transition-all duration-200 hover:-translate-y-1 hover:border-[#00D4FF]/40 hover:shadow-[0_12px_36px_rgba(37,99,235,0.16)]"
                >
                  <div>
                    {/* Dashboard Preview Image */}
                    {project.previewImage && (
                      <button
                        type="button"
                        onClick={() => openProjectModal(project, 'preview')}
                        className="relative block w-full overflow-hidden border-b border-slate-400/12 bg-[#080D1B] text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D4FF]"
                        aria-label={`Open interactive preview for ${project.title}`}
                      >
                        {!brokenProjectImages[project.id] ? (
                          <img
                            src={project.previewImage}
                            alt={`${project.title} preview`}
                            referrerPolicy="no-referrer"
                            onError={() =>
                              setBrokenProjectImages((prev) => ({...prev, [project.id]: true}))
                            }
                            className="aspect-video w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                          />
                        ) : (
                          <div className="flex aspect-video w-full flex-col items-center justify-center bg-gradient-to-br from-[#151F32] to-[#080D1B] p-6">
                            <BarChart3 className="h-10 w-10 text-[#00D4FF]" aria-hidden="true" />
                            <p className="mt-2 text-sm font-semibold text-white">{project.title}</p>
                          </div>
                        )}
                        <span className="absolute right-3 bottom-3 rounded-md border border-blue-400/30 bg-[#080D1B]/90 px-2.5 py-1 text-xs font-medium text-[#00D4FF] backdrop-blur-sm">
                          Interactive Preview
                        </span>
                      </button>
                    )}

                    <div className="p-6 sm:p-7">
                      {/* Clean unboxed technology metadata */}
                      <p className="text-xs font-semibold tracking-wide text-[#00D4FF]">
                        {project.technologies.join(' · ')}
                      </p>

                      <h3 className="mt-2 text-xl font-bold text-white sm:text-2xl">
                        {project.title}
                      </h3>

                      <p className="mt-3 text-sm leading-relaxed text-[#A7B2C5]">
                        {project.description}
                      </p>

                      <div className="mt-5 border-t border-slate-400/12 pt-4">
                        <p className="text-xs font-semibold text-white">Key Features</p>
                        <ul className="mt-2.5 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                          {project.features.map((feature) => (
                            <li
                              key={feature}
                              className="flex items-start gap-2 text-xs sm:text-sm text-[#A7B2C5]"
                            >
                              <Check
                                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#00D4FF]"
                                aria-hidden="true"
                              />
                              <span>{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-400/12 bg-[#111827]/55 px-6 py-4 sm:px-7">
                    <div className="flex flex-wrap items-center gap-3">
                      {project.githubUrl ? (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-slate-400/25 bg-[#151F32] px-4 py-2 text-xs font-semibold text-white transition-colors hover:border-[#00D4FF]/50 whitespace-nowrap shrink-0"
                        >
                          <Github className="h-4 w-4" aria-hidden="true" />
                          <span>GitHub</span>
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={() => openProjectModal(project, 'configure')}
                          className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-slate-400/25 bg-[#151F32] px-4 py-2 text-xs font-semibold text-white transition-colors hover:border-[#00D4FF]/50 whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <Github className="h-4 w-4" aria-hidden="true" />
                          <span>GitHub</span>
                        </button>
                      )}

                      {project.liveDemoUrl ? (
                        <a
                          href={project.liveDemoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2 text-xs font-semibold text-white shadow-[0_0_16px_rgba(37,99,235,0.3)] transition-colors hover:bg-[#1D4ED8] whitespace-nowrap shrink-0"
                        >
                          <ExternalLink className="h-4 w-4" aria-hidden="true" />
                          <span>Live Demo</span>
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={() => openProjectModal(project, 'preview')}
                          className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2 text-xs font-semibold text-white shadow-[0_0_16px_rgba(37,99,235,0.3)] transition-colors hover:bg-[#1D4ED8] whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <ExternalLink className="h-4 w-4" aria-hidden="true" />
                          <span>Live Demo</span>
                        </button>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => openProjectModal(project, 'configure')}
                      aria-label={`Configure URLs for ${project.title}`}
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg px-2.5 py-2 text-xs font-medium text-[#A7B2C5] transition-colors hover:text-white cursor-pointer"
                    >
                      <Settings2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Edit Links</span>
                    </button>
                  </div>
                </article>
              ))}
            </RevealBlock>
          </div>
        </section>

        {/* 6. Services Section */}
        <section id="services" className="border-b border-slate-400/10 bg-[#111827]/40 py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <SectionHeader
              kicker="Capabilities"
              title="What I Can Do"
              subtitle="End-to-end analytical capabilities from raw SQL extraction and Python data preparation to MIS and Power BI reporting."
            />

            <RevealBlock className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {SERVICES.map((service) => (
                <article
                  key={service.id}
                  className="rounded-2xl border border-blue-400/15 bg-[#151F32] p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#00D4FF]/35"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-blue-400/20 bg-[#080D1B]">
                    {getServiceIcon(service.iconKey)}
                  </div>

                  <h3 className="mt-4 text-lg font-bold text-white">{service.title}</h3>

                  <ul className="mt-4 space-y-2 text-sm text-[#A7B2C5]">
                    {service.points.map((point) => (
                      <li key={point} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#00D4FF]"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </RevealBlock>
          </div>
        </section>

        {/* 7. Education Section */}
        <section id="education" className="border-b border-slate-400/10 py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <SectionHeader kicker="Academic Background" title="Education" />

            <RevealBlock className="mx-auto mt-12 max-w-4xl space-y-6">
              {EDUCATION.map((edu) => (
                <article
                  key={edu.id}
                  className="flex flex-col justify-between gap-4 rounded-2xl border border-blue-400/15 bg-[#151F32] p-6 sm:flex-row sm:items-center sm:p-7"
                >
                  <div className="flex items-start gap-4">
                    <div className="hidden sm:flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-blue-400/20 bg-[#080D1B] text-[#00D4FF]">
                      <GraduationCap className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-mono text-xs font-medium tabular-nums text-[#00D4FF]">
                        {edu.duration}
                      </p>
                      <h3 className="mt-1 text-lg font-bold text-white">{edu.degree}</h3>
                      <p className="mt-1 text-sm text-[#A7B2C5]">{edu.institution}</p>
                    </div>
                  </div>

                  <div className="shrink-0 sm:text-right border-t border-slate-400/12 pt-3 sm:border-t-0 sm:pt-0">
                    <p className="font-mono text-lg font-bold tabular-nums text-[#00D4FF]">
                      {edu.scoreValue}
                    </p>
                    <p className="text-xs font-medium text-[#A7B2C5]">{edu.scoreLabel}</p>
                  </div>
                </article>
              ))}
            </RevealBlock>
          </div>
        </section>

        {/* 8. Certifications Section */}
        <CertificationsSection
          certifications={certifications}
          onAddCertification={handleAddCert}
          onUpdateCertification={handleUpdateCert}
          onDeleteCertification={handleDeleteCert}
        />

        {/* 9. Contact Section */}
        <ContactSection />
      </main>

      {/* Footer */}
      <footer className="bg-[#060A15] py-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-8 border-b border-slate-400/12 pb-8 md:flex-row md:items-center">
            <div>
              <p className="font-[family-name:var(--font-display)] text-lg font-bold text-white">
                {PROFILE.name}
              </p>
              <p className="mt-1 text-sm text-[#A7B2C5]">{PROFILE.shortRole}</p>
            </div>

            <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-6 gap-y-2">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById(item.id)?.scrollIntoView({behavior: 'smooth'});
                  }}
                  className="text-sm text-[#A7B2C5] transition-colors hover:text-white whitespace-nowrap"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-3">
              <a
                href={PROFILE.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Shruti Chaware LinkedIn"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-400/20 bg-[#151F32] text-[#A7B2C5] transition-colors hover:border-[#00D4FF]/50 hover:text-white"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href={PROFILE.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Shruti Chaware GitHub"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-400/20 bg-[#151F32] text-[#A7B2C5] transition-colors hover:border-[#00D4FF]/50 hover:text-white"
              >
                <Github className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="mt-6 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <div className="space-y-1">
              <p className="text-xs text-[#A7B2C5]">
                Designed with passion for data, analytics, and continuous learning.
              </p>
              <p className="font-mono text-xs tabular-nums text-slate-400">
                © {currentYear} {PROFILE.name}. All rights reserved.
              </p>
            </div>

            <button
              type="button"
              onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-400/20 bg-[#151F32] px-3.5 py-2 text-xs font-medium text-[#A7B2C5] transition-colors hover:border-[#00D4FF]/40 hover:text-white cursor-pointer"
            >
              <ArrowUp className="h-3.5 w-3.5 text-[#00D4FF]" aria-hidden="true" />
              <span>Back to Top</span>
            </button>
          </div>
        </div>
      </footer>

      {/* Floating Back-to-Top Control on deep scroll */}
      {showBackToTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}
          aria-label="Scroll back to top"
          className="fixed bottom-6 right-6 z-30 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#00D4FF]/35 bg-[#151F32]/95 text-[#00D4FF] shadow-xl backdrop-blur-md transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#2563EB] hover:text-white cursor-pointer"
        >
          <ArrowUp className="h-4 w-4" />
        </button>
      )}

      {/* Interactive Project Preview & Link Configuration Modal */}
      <ProjectPreviewModal
        project={modalProject}
        initialTab={modalInitialTab}
        onClose={() => setModalProject(null)}
        onSaveLinks={handleSaveProjectLinks}
      />
    </div>
  );
}
