import {Award, ExternalLink, Pencil, Plus, Trash2, X} from 'lucide-react';
import {type FormEvent, useState} from 'react';
import type {CertificationItem} from '../data/portfolioData';
import {SectionHeader} from './SectionHeader';

interface CertificationsSectionProps {
  certifications: CertificationItem[];
  onAddCertification: (item: Omit<CertificationItem, 'id'>) => void;
  onUpdateCertification: (item: CertificationItem) => void;
  onDeleteCertification: (id: string) => void;
}

export function CertificationsSection({
  certifications,
  onAddCertification,
  onUpdateCertification,
  onDeleteCertification,
}: CertificationsSectionProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [title, setTitle] = useState('');
  const [organization, setOrganization] = useState('');
  const [issueDate, setIssueDate] = useState('');
  const [credentialUrl, setCredentialUrl] = useState('');
  const [error, setError] = useState('');

  const openAddModal = () => {
    setEditingId(null);
    setTitle('');
    setOrganization('');
    setIssueDate('');
    setCredentialUrl('');
    setError('');
    setModalOpen(true);
  };

  const openEditModal = (cert: CertificationItem) => {
    setEditingId(cert.id);
    setTitle(cert.title);
    setOrganization(cert.organization);
    setIssueDate(cert.issueDate);
    setCredentialUrl(cert.credentialUrl);
    setError('');
    setModalOpen(true);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanTitle = title.trim();
    const cleanOrg = organization.trim();
    const cleanDate = issueDate.trim();
    const cleanUrl = credentialUrl.trim();

    if (cleanTitle.length < 2 || cleanOrg.length < 2 || cleanDate.length < 2) {
      setError('Please enter certificate title, issuing organization, and issue date.');
      return;
    }

    if (cleanUrl) {
      try {
        const parsed = new URL(cleanUrl);
        if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
          setError('Certificate URL must start with https:// or http://.');
          return;
        }
      } catch {
        setError('Please enter a valid certificate URL or leave it blank.');
        return;
      }
    }

    if (editingId) {
      onUpdateCertification({
        id: editingId,
        title: cleanTitle,
        organization: cleanOrg,
        issueDate: cleanDate,
        credentialUrl: cleanUrl,
      });
    } else {
      onAddCertification({
        title: cleanTitle,
        organization: cleanOrg,
        issueDate: cleanDate,
        credentialUrl: cleanUrl,
      });
    }
    setModalOpen(false);
  };

  return (
    <section id="certifications" className="border-b border-slate-400/10 bg-[#111827]/45 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          kicker="Credentials"
          title="Certifications"
          subtitle="Verified credentials and professional analytics training certificates."
        />

        <div className="mt-10">
          {certifications.length === 0 ? (
            <div className="mx-auto max-w-2xl rounded-2xl border border-blue-400/15 bg-[#151F32] p-8 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-blue-400/20 bg-[#080D1B] text-[#00D4FF]">
                <Award className="h-6 w-6" aria-hidden="true" />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-white">
                Verified Certifications Ready to Add
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#A7B2C5]">
                Only verified qualifications are displayed here. Add official certificate titles,
                issuing organizations, completion dates, and verification links as credentials are
                earned.
              </p>
              <button
                type="button"
                onClick={openAddModal}
                className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1D4ED8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D4FF] cursor-pointer"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
                <span>Add Verified Certificate</span>
              </button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {certifications.map((cert) => (
                  <article
                    key={cert.id}
                    className="flex flex-col justify-between rounded-2xl border border-blue-400/15 bg-[#151F32] p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#00D4FF]/35"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <p className="text-xs font-semibold tracking-wide text-[#00D4FF]">
                          {cert.organization}
                        </p>
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => openEditModal(cert)}
                            aria-label={`Edit ${cert.title}`}
                            className="rounded p-1.5 text-[#A7B2C5] transition-colors hover:bg-[#080D1B] hover:text-white cursor-pointer"
                          >
                            <Pencil className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => onDeleteCertification(cert.id)}
                            aria-label={`Remove ${cert.title}`}
                            className="rounded p-1.5 text-[#A7B2C5] transition-colors hover:bg-[#080D1B] hover:text-rose-400 cursor-pointer"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>

                      <h3 className="mt-2 text-lg font-bold text-white">{cert.title}</h3>
                      <p className="mt-1.5 font-mono text-xs tabular-nums text-[#A7B2C5]">
                        Issued {cert.issueDate}
                      </p>
                    </div>

                    <div className="mt-5 border-t border-slate-400/12 pt-4">
                      {cert.credentialUrl ? (
                        <a
                          href={cert.credentialUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#00D4FF] transition-colors hover:text-white"
                        >
                          <span>View Certificate</span>
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={() => openEditModal(cert)}
                          className="text-xs font-medium text-[#A7B2C5] hover:text-white cursor-pointer"
                        >
                          Add credential verification link
                        </button>
                      )}
                    </div>
                  </article>
                ))}
              </div>

              <div className="mt-8 text-center">
                <button
                  type="button"
                  onClick={openAddModal}
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-slate-400/20 bg-[#151F32] px-4 py-2 text-xs font-semibold text-white transition-colors hover:border-[#00D4FF]/40 cursor-pointer"
                >
                  <Plus className="h-4 w-4 text-[#00D4FF]" aria-hidden="true" />
                  <span>Add Another Certificate</span>
                </button>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Add / Edit Certification Modal */}
      {modalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#040711]/85 p-4 backdrop-blur-sm"
          onClick={() => setModalOpen(false)}
        >
          <div
            className="w-full max-w-lg rounded-2xl border border-blue-400/20 bg-[#111827] p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-400/12 pb-3">
              <h3 id="cert-modal-title" className="text-lg font-bold text-white">
                {editingId ? 'Edit Verified Certificate' : 'Add Verified Certificate'}
              </h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Close certificate form"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-400/20 bg-[#151F32] text-[#A7B2C5] hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-4 space-y-4">
              <div>
                <label htmlFor="cert-title" className="block text-xs font-semibold text-slate-200">
                  Certificate Title
                </label>
                <input
                  id="cert-title"
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g., Microsoft Certified: Power BI Data Analyst Associate"
                  className="mt-1.5 w-full rounded-lg border border-slate-400/20 bg-[#080D1B] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-[#00D4FF] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="cert-org" className="block text-xs font-semibold text-slate-200">
                  Issuing Organization
                </label>
                <input
                  id="cert-org"
                  type="text"
                  required
                  value={organization}
                  onChange={(e) => setOrganization(e.target.value)}
                  placeholder="e.g., Microsoft / Coursera / Speedup Infotech"
                  className="mt-1.5 w-full rounded-lg border border-slate-400/20 bg-[#080D1B] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-[#00D4FF] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="cert-date" className="block text-xs font-semibold text-slate-200">
                  Completion / Issue Date
                </label>
                <input
                  id="cert-date"
                  type="text"
                  required
                  value={issueDate}
                  onChange={(e) => setIssueDate(e.target.value)}
                  placeholder="e.g., August 2026"
                  className="mt-1.5 w-full rounded-lg border border-slate-400/20 bg-[#080D1B] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-[#00D4FF] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="cert-url" className="block text-xs font-semibold text-slate-200">
                  Credential Verification URL (Optional)
                </label>
                <input
                  id="cert-url"
                  type="url"
                  value={credentialUrl}
                  onChange={(e) => setCredentialUrl(e.target.value)}
                  placeholder="https://..."
                  className="mt-1.5 w-full rounded-lg border border-slate-400/20 bg-[#080D1B] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-[#00D4FF] focus:outline-none"
                />
              </div>

              {error && (
                <p className="text-xs font-medium text-rose-400" role="alert">
                  {error}
                </p>
              )}

              <div className="flex items-center justify-end gap-3 border-t border-slate-400/12 pt-4">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="rounded-lg border border-slate-400/20 px-4 py-2 text-xs font-semibold text-[#A7B2C5] hover:text-white cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-lg bg-[#2563EB] px-5 py-2 text-xs font-semibold text-white hover:bg-[#1D4ED8] cursor-pointer"
                >
                  {editingId ? 'Save Changes' : 'Add Certificate'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
