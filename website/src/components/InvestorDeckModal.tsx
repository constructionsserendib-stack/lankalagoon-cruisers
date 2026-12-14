import { Check, CheckCircle2, Copy, Mail, X } from 'lucide-react';
import { FormEvent, useEffect, useState } from 'react';
import { BRAND_NAME, COMPANY_NAME, INQUIRY_EMAIL } from '../data/lagoonData';

interface InvestorDeckModalProps {
  isOpen: boolean;
  initialContext?: string;
  onClose: () => void;
}

type InvestorRole = 'Private Investor' | 'Resort Partner' | 'Tour Operator';
type FleetSizeInterest = '1 Unit Pilot' | '2–3 Unit Lagoon Cluster' | '4–5 Unit Hub Fleet';

function isValidEmailOrPhone(value: string): boolean {
  const trimmed = value.trim();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const phoneRegex = /^[+]?[\d\s()-]{7,20}$/;
  return emailRegex.test(trimmed) || phoneRegex.test(trimmed);
}

export default function InvestorDeckModal({
  isOpen,
  initialContext = '',
  onClose,
}: InvestorDeckModalProps) {
  const [fullName, setFullName] = useState('');
  const [contact, setContact] = useState('');
  const [role, setRole] = useState<InvestorRole>('Private Investor');
  const [fleetInterest, setFleetInterest] = useState<FleetSizeInterest>('1 Unit Pilot');
  const [notes, setNotes] = useState(initialContext);
  const [errorMsg, setErrorMsg] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setNotes(initialContext);
      setErrorMsg('');
      setSubmitted(false);
      setCopied(false);
    }
  }, [isOpen, initialContext]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (fullName.trim().length < 2) {
      setErrorMsg('Please enter your full name.');
      return;
    }
    if (!isValidEmailOrPhone(contact)) {
      setErrorMsg('Please enter a valid email address or WhatsApp phone number.');
      return;
    }
    setErrorMsg('');
    setSubmitted(true);
  };

  const summaryText = `Investor Deck Request — ${BRAND_NAME} (${COMPANY_NAME})\nName: ${fullName.trim()}\nEmail / WhatsApp: ${contact.trim()}\nRole: ${role}\nFleet Size Interest: ${fleetInterest}${
    notes.trim() ? `\nTarget Lagoon / Notes: ${notes.trim()}` : ''
  }`;

  const mailtoHref = `mailto:${INQUIRY_EMAIL}?subject=${encodeURIComponent(
    `Investor Deck Request — ${role} (${fleetInterest})`
  )}&body=${encodeURIComponent(summaryText)}`;

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#111827]/65 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="investor-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-zinc-200 bg-[#FAFAFA] p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-zinc-200 pb-4">
          <div>
            <p className="text-xs font-bold text-[#DC2626]">
              {BRAND_NAME} · {COMPANY_NAME}
            </p>
            <h2
              id="investor-modal-title"
              className="mt-1 font-display text-2xl font-bold text-[#111827] sm:text-3xl"
            >
              Request Investor Deck &amp; Build Dossier
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-zinc-200 bg-white text-[#111827] transition-colors hover:bg-zinc-100"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {!submitted ? (
          <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
            <div>
              <label htmlFor="investor-name" className="block text-xs font-bold text-[#111827]">
                Full Name
              </label>
              <input
                id="investor-name"
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="e.g. Kavinda Perera"
                className="mt-1.5 w-full rounded-lg border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-[#111827] placeholder:text-zinc-400 focus:border-[#DC2626] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="investor-contact" className="block text-xs font-bold text-[#111827]">
                Email Address or WhatsApp Number
              </label>
              <input
                id="investor-contact"
                type="text"
                required
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                placeholder="e.g. name@company.com or +94 77 123 4567"
                className="mt-1.5 w-full rounded-lg border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-[#111827] placeholder:text-zinc-400 focus:border-[#DC2626] focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="investor-role" className="block text-xs font-bold text-[#111827]">
                  Role
                </label>
                <select
                  id="investor-role"
                  value={role}
                  onChange={(e) => setRole(e.target.value as InvestorRole)}
                  className="mt-1.5 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2.5 text-sm text-[#111827] focus:border-[#DC2626] focus:outline-none"
                >
                  <option value="Private Investor">Private Investor</option>
                  <option value="Resort Partner">Resort Partner</option>
                  <option value="Tour Operator">Tour Operator</option>
                </select>
              </div>

              <div>
                <label htmlFor="fleet-interest" className="block text-xs font-bold text-[#111827]">
                  Fleet Size Interest
                </label>
                <select
                  id="fleet-interest"
                  value={fleetInterest}
                  onChange={(e) => setFleetInterest(e.target.value as FleetSizeInterest)}
                  className="mt-1.5 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2.5 text-sm text-[#111827] focus:border-[#DC2626] focus:outline-none"
                >
                  <option value="1 Unit Pilot">1 Unit Pilot</option>
                  <option value="2–3 Unit Lagoon Cluster">2–3 Unit Lagoon Cluster</option>
                  <option value="4–5 Unit Hub Fleet">4–5 Unit Hub Fleet</option>
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="investor-notes" className="block text-xs font-bold text-[#111827]">
                Target Lagoon or Modeling Notes (Optional)
              </label>
              <textarea
                id="investor-notes"
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="e.g. Batticaloa, Trincomalee, Arugam Bay, Jaffna Lagoon, or 5083 fleet schedule"
                className="mt-1.5 w-full rounded-lg border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-[#111827] placeholder:text-zinc-400 focus:border-[#DC2626] focus:outline-none"
              />
            </div>

            {errorMsg && (
              <p role="alert" className="rounded-lg border border-red-300 bg-red-50 px-3.5 py-2 text-xs font-semibold text-red-800">
                {errorMsg}
              </p>
            )}

            <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs text-zinc-600">
                Direct desk:{' '}
                <a
                  href={`mailto:${INQUIRY_EMAIL}`}
                  className="font-semibold text-[#DC2626] underline underline-offset-2"
                >
                  {INQUIRY_EMAIL}
                </a>
              </p>

              <button
                type="submit"
                className="min-h-[44px] w-full cursor-pointer rounded-xl bg-[#DC2626] px-5 py-2.5 text-sm font-semibold text-white shadow-sm whitespace-nowrap shrink-0 transition-colors hover:bg-[#B91C1C] sm:w-auto"
              >
                Submit Deck Request
              </button>
            </div>
          </form>
        ) : (
          <div className="mt-6 space-y-5">
            <div className="rounded-xl border border-red-200 bg-white p-5">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#DC2626]" aria-hidden="true" />
                <div>
                  <h3 className="text-base font-bold text-[#111827]">
                    Investor Deck Request Confirmed
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-zinc-600">
                    Thank you, <span className="font-bold text-[#111827]">{fullName}</span>. Your profile ({role} · {fleetInterest}) is ready for the {COMPANY_NAME} investment &amp; marine fabrication desk.
                  </p>
                </div>
              </div>

              <div className="mt-4 border-t border-zinc-100 pt-4 font-mono-num text-xs text-zinc-600">
                <p>Contact: {contact}</p>
                {notes.trim() && <p className="mt-1">Scope: {notes.trim()}</p>}
              </div>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href={mailtoHref}
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#DC2626] px-4 py-2.5 text-xs font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#B91C1C] sm:flex-1"
              >
                <Mail className="h-4 w-4 text-white" aria-hidden="true" />
                <span>Send Directly via Email</span>
              </a>

              <button
                type="button"
                onClick={handleCopySummary}
                className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-lg border border-zinc-300 bg-white px-4 py-2.5 text-xs font-bold text-[#111827] whitespace-nowrap transition-colors hover:bg-zinc-100 sm:w-auto"
              >
                {copied ? <Check className="h-4 w-4 text-[#DC2626]" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}
                <span>{copied ? 'Copied' : 'Copy Summary'}</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
