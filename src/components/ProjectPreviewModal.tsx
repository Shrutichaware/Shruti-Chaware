import {ExternalLink, Github, Settings2, X} from 'lucide-react';
import {type FormEvent, useEffect, useState} from 'react';
import type {ProjectItem} from '../data/portfolioData';

interface ProjectPreviewModalProps {
  project: ProjectItem | null;
  initialTab: 'preview' | 'configure';
  onClose: () => void;
  onSaveLinks: (projectId: ProjectItem['id'], githubUrl: string, liveDemoUrl: string) => void;
}

const HR_DEPARTMENTS = ['All Departments', 'Engineering', 'Sales', 'Operations', 'Finance'] as const;
const ECOM_CATEGORIES = ['All Categories', 'Electronics', 'Fashion', 'Home & Kitchen'] as const;

const HR_SIM_DATA: Record<string, {headcount: string; attrition: string; tenure: string; satisfaction: string; bars: Array<{label: string; value: number}>}> = {
  'All Departments': {
    headcount: 'Sample Dataset · 4 Divisions',
    attrition: 'Workforce Retention View',
    tenure: 'Active Tenure Distribution',
    satisfaction: 'Performance Monitoring',
    bars: [
      {label: 'Engineering', value: 82},
      {label: 'Sales', value: 68},
      {label: 'Operations', value: 54},
      {label: 'Finance', value: 38},
    ],
  },
  Engineering: {
    headcount: 'Engineering Division',
    attrition: 'Attrition Trend Filter',
    tenure: 'Seniority Breakdown',
    satisfaction: 'Quarterly Review View',
    bars: [
      {label: 'Backend', value: 88},
      {label: 'Data & BI', value: 74},
      {label: 'Frontend', value: 65},
      {label: 'QA', value: 49},
    ],
  },
  Sales: {
    headcount: 'Sales Division',
    attrition: 'Attrition Trend Filter',
    tenure: 'Territory Tenure View',
    satisfaction: 'Quota Attainment View',
    bars: [
      {label: 'Enterprise', value: 79},
      {label: 'Mid-Market', value: 72},
      {label: 'Inside Sales', value: 61},
      {label: 'Partner', value: 44},
    ],
  },
  Operations: {
    headcount: 'Operations Division',
    attrition: 'Attrition Trend Filter',
    tenure: 'Shift Coverage View',
    satisfaction: 'SLA Compliance View',
    bars: [
      {label: 'Logistics', value: 84},
      {label: 'Support', value: 66},
      {label: 'Facilities', value: 52},
      {label: 'Procurement', value: 41},
    ],
  },
  Finance: {
    headcount: 'Finance Division',
    attrition: 'Attrition Trend Filter',
    tenure: 'Audit Team Tenure',
    satisfaction: 'Reporting Cycle View',
    bars: [
      {label: 'FP&A', value: 76},
      {label: 'Accounting', value: 70},
      {label: 'Payroll', value: 58},
      {label: 'Treasury', value: 36},
    ],
  },
};

const ECOM_SIM_DATA: Record<string, {segment: string; channel: string; bars: Array<{label: string; value: number}>}> = {
  'All Categories': {
    segment: 'Cross-Category Revenue Mix',
    channel: 'Top Product & Region Breakdown',
    bars: [
      {label: 'Electronics', value: 86},
      {label: 'Fashion', value: 71},
      {label: 'Home & Kitchen', value: 58},
      {label: 'Accessories', value: 43},
    ],
  },
  Electronics: {
    segment: 'Electronics Segment Focus',
    channel: 'Audio, Wearables & Computing',
    bars: [
      {label: 'Audio Gear', value: 90},
      {label: 'Smartwatches', value: 74},
      {label: 'Laptops', value: 68},
      {label: 'Peripherals', value: 51},
    ],
  },
  Fashion: {
    segment: 'Fashion Segment Focus',
    channel: 'Seasonal Apparel & Footwear',
    bars: [
      {label: 'Casual Wear', value: 81},
      {label: 'Footwear', value: 69},
      {label: 'Formal', value: 52},
      {label: 'Bags', value: 44},
    ],
  },
  'Home & Kitchen': {
    segment: 'Home & Kitchen Focus',
    channel: 'Appliances & Home Essentials',
    bars: [
      {label: 'Small Appliances', value: 83},
      {label: 'Cookware', value: 67},
      {label: 'Decor', value: 49},
      {label: 'Storage', value: 39},
    ],
  },
};

export function ProjectPreviewModal({
  project,
  initialTab,
  onClose,
  onSaveLinks,
}: ProjectPreviewModalProps) {
  const [tab, setTab] = useState<'preview' | 'configure'>(initialTab);
  const [githubInput, setGithubInput] = useState('');
  const [liveInput, setLiveInput] = useState('');
  const [urlError, setUrlError] = useState('');
  const [savedNotice, setSavedNotice] = useState(false);

  const [hrFilter, setHrFilter] = useState<string>('All Departments');
  const [ecomFilter, setEcomFilter] = useState<string>('All Categories');

  useEffect(() => {
    if (!project) return;
    setTab(initialTab);
    setGithubInput(project.githubUrl);
    setLiveInput(project.liveDemoUrl);
    setUrlError('');
    setSavedNotice(false);
  }, [project, initialTab]);

  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [project, onClose]);

  if (!project) return null;

  const isSafeHttpUrl = (raw: string): boolean => {
    if (!raw.trim()) return true;
    try {
      const parsed = new URL(raw.trim());
      return parsed.protocol === 'https:' || parsed.protocol === 'http:';
    } catch {
      return false;
    }
  };

  const handleSave = (e: FormEvent) => {
    e.preventDefault();
    if (!isSafeHttpUrl(githubInput) || !isSafeHttpUrl(liveInput)) {
      setUrlError('Please enter valid http:// or https:// URLs (or leave blank).');
      return;
    }
    setUrlError('');
    onSaveLinks(project.id, githubInput.trim(), liveInput.trim());
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 2500);
  };

  const hrSlice = HR_SIM_DATA[hrFilter] ?? HR_SIM_DATA['All Departments'];
  const ecomSlice = ECOM_SIM_DATA[ecomFilter] ?? ECOM_SIM_DATA['All Categories'];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#040711]/85 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-blue-400/20 bg-[#111827] p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-400/12 pb-4">
          <div>
            <p className="text-xs font-medium text-[#00D4FF]">
              {project.technologies.join(' · ')}
            </p>
            <h3 id="project-modal-title" className="mt-1 text-xl font-bold text-white sm:text-2xl">
              {project.title}
            </h3>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex items-center rounded-lg bg-[#080D1B] p-1 border border-slate-400/12">
              <button
                type="button"
                onClick={() => setTab('preview')}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  tab === 'preview' ? 'bg-[#2563EB] text-white' : 'text-[#A7B2C5] hover:text-white'
                }`}
              >
                Dashboard Preview
              </button>
              <button
                type="button"
                onClick={() => setTab('configure')}
                className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  tab === 'configure' ? 'bg-[#2563EB] text-white' : 'text-[#A7B2C5] hover:text-white'
                }`}
              >
                <Settings2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Configure URLs</span>
              </button>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-400/20 bg-[#151F32] text-[#A7B2C5] transition-colors hover:text-white cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {tab === 'preview' ? (
          <div className="mt-5 space-y-6">
            {/* High-Res Dashboard Visual */}
            {project.previewImage && (
              <div className="overflow-hidden rounded-xl border border-slate-400/15 bg-[#080D1B]">
                <img
                  src={project.previewImage}
                  alt={`${project.title} preview`}
                  referrerPolicy="no-referrer"
                  className="aspect-video w-full object-cover"
                />
              </div>
            )}

            {/* Interactive Power BI Slicer Explorer */}
            <div className="rounded-xl border border-blue-400/15 bg-[#151F32] p-5">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-400/12 pb-3">
                <div>
                  <h4 className="text-sm font-semibold text-white">
                    Interactive Slicer Explorer (Preview)
                  </h4>
                  <p className="text-xs text-[#A7B2C5]">
                    Test interactive Power BI-style dimension filtering across dashboard views.
                  </p>
                </div>

                {project.id === 'hr-analytics' ? (
                  <div className="flex flex-wrap items-center gap-1 rounded-lg bg-[#080D1B] p-1">
                    {HR_DEPARTMENTS.map((dept) => (
                      <button
                        key={dept}
                        type="button"
                        onClick={() => setHrFilter(dept)}
                        className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                          hrFilter === dept
                            ? 'bg-[#2563EB] text-white'
                            : 'text-[#A7B2C5] hover:text-white'
                        }`}
                      >
                        {dept}
                      </button>
                    ))}
                  </div>
                ) : (
                  <div className="flex flex-wrap items-center gap-1 rounded-lg bg-[#080D1B] p-1">
                    {ECOM_CATEGORIES.map((cat) => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setEcomFilter(cat)}
                        className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                          ecomFilter === cat
                            ? 'bg-[#2563EB] text-white'
                            : 'text-[#A7B2C5] hover:text-white'
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="space-y-3">
                  <p className="text-xs font-medium text-[#00D4FF]">
                    {project.id === 'hr-analytics' ? hrSlice.headcount : ecomSlice.segment}
                  </p>
                  <p className="text-xs text-[#A7B2C5]">
                    {project.id === 'hr-analytics'
                      ? `${hrSlice.attrition} · ${hrSlice.tenure} · ${hrSlice.satisfaction}`
                      : ecomSlice.channel}
                  </p>
                  <ul className="space-y-1.5 text-sm text-slate-200">
                    {project.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2">
                        <span className="mt-2 h-1 w-1 rounded-full bg-[#00D4FF] shrink-0" aria-hidden="true" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Clean comparative bar chart visualization */}
                <div className="space-y-3 rounded-lg bg-[#080D1B]/70 p-4 border border-slate-400/10">
                  <p className="text-xs font-medium text-[#A7B2C5]">
                    Relative Distribution Index (Illustrative Layout)
                  </p>
                  {(project.id === 'hr-analytics' ? hrSlice.bars : ecomSlice.bars).map((bar) => (
                    <div key={bar.label} className="space-y-1">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-slate-200">{bar.label}</span>
                        <span className="font-mono tabular-nums text-[#00D4FF]">{bar.value}</span>
                      </div>
                      <div className="h-2 w-full overflow-hidden rounded-full bg-[#151F32]">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-[#2563EB] to-[#00D4FF] transition-all duration-300"
                          style={{width: `${bar.value}%`}}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* External Link Footer */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-400/12 pt-4">
              <p className="text-xs text-[#A7B2C5]">
                {project.githubUrl || project.liveDemoUrl
                  ? 'Configured project links are active below.'
                  : 'GitHub and Live Demo URLs can be configured in the Configure URLs tab.'}
              </p>
              <div className="flex items-center gap-3">
                {project.githubUrl ? (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-slate-400/25 bg-[#151F32] px-4 py-2 text-xs font-semibold text-white transition-colors hover:border-[#00D4FF]/50"
                  >
                    <Github className="h-4 w-4" aria-hidden="true" />
                    <span>Open GitHub</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => setTab('configure')}
                    className="inline-flex items-center gap-2 rounded-lg border border-slate-400/25 bg-[#151F32] px-4 py-2 text-xs font-semibold text-[#A7B2C5] transition-colors hover:text-white cursor-pointer"
                  >
                    <Github className="h-4 w-4" aria-hidden="true" />
                    <span>Add GitHub URL</span>
                  </button>
                )}

                {project.liveDemoUrl && (
                  <a
                    href={project.liveDemoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1D4ED8]"
                  >
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    <span>Open Live Demo</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSave} className="mt-5 space-y-5">
            <p className="text-sm text-[#A7B2C5]">
              Add your repository and live Power BI / web demo links for{' '}
              <span className="font-semibold text-white">{project.title}</span>. Changes are saved
              in your browser so recruiters and previews link directly to your actual work.
            </p>

            <div className="space-y-4">
              <div>
                <label htmlFor="cfg-github-url" className="block text-xs font-semibold text-slate-200">
                  GitHub Repository URL
                </label>
                <input
                  id="cfg-github-url"
                  type="url"
                  value={githubInput}
                  onChange={(e) => setGithubInput(e.target.value)}
                  placeholder="https://github.com/Shrutichaware/hr-analytics-dashboard"
                  className="mt-1.5 w-full rounded-lg border border-slate-400/20 bg-[#080D1B] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-[#00D4FF] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="cfg-live-url" className="block text-xs font-semibold text-slate-200">
                  Live Demo / Power BI Publish URL
                </label>
                <input
                  id="cfg-live-url"
                  type="url"
                  value={liveInput}
                  onChange={(e) => setLiveInput(e.target.value)}
                  placeholder="https://app.powerbi.com/view?r=..."
                  className="mt-1.5 w-full rounded-lg border border-slate-400/20 bg-[#080D1B] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-[#00D4FF] focus:outline-none"
                />
              </div>
            </div>

            {urlError && (
              <p className="text-xs font-medium text-rose-400" role="alert">
                {urlError}
              </p>
            )}

            {savedNotice && (
              <p className="text-xs font-medium text-emerald-400" role="status">
                Project links updated successfully.
              </p>
            )}

            <div className="flex items-center justify-end gap-3 border-t border-slate-400/12 pt-4">
              <button
                type="button"
                onClick={() => setTab('preview')}
                className="rounded-lg border border-slate-400/20 px-4 py-2 text-xs font-semibold text-[#A7B2C5] hover:text-white cursor-pointer"
              >
                Back to Preview
              </button>
              <button
                type="submit"
                className="rounded-lg bg-[#2563EB] px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1D4ED8] cursor-pointer"
              >
                Save Links
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
