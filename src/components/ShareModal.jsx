import React, { useState, useEffect } from 'react';
import {
  X,
  Send,
  Copy,
  Check,
  CheckCircle2,
  Mail,
} from 'lucide-react';

function formatCurrency(value) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(value);
}

export default function ShareModal({
  isOpen,
  onClose,
  client,
  selectedPlan,
  billingCycle,
}) {
  const [copied, setCopied] = useState(false);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setSent(false);
      setCopied(false);
    }
  }, [isOpen, client.id]);

  if (!isOpen) return null;

  const isAnnual = billingCycle === 'annual';
  const planRate = selectedPlan.monthlyPerEmployee * (isAnnual ? 12 : 1);
  const totalRate = planRate * client.employees;
  const periodLabel = isAnnual ? 'year' : 'month';

  const subject = `${client.name} — 2027 Group Health Renewal Summary & Recommendation`;

  const emailPlainText = `Hi ${client.hrContact.name.split(' ')[0]},

I have completed our broker review of ${client.name}'s ${client.renewalDate} group health renewal with ${client.carrier} (${client.employees} enrolled employees).

Key Changes from the Policy Summary:
${client.aiSummary.map((item) => `• [${item.badge}] ${item.title} — ${item.description}`).join('\n')}

Recommended Plan: ${selectedPlan.name} (${selectedPlan.subtitle})
• Rate per employee: ${formatCurrency(planRate)} / ${periodLabel}
• Estimated total company spend: ${formatCurrency(totalRate)} / ${periodLabel}
• Annual deductible: ${selectedPlan.deductible} (Ind / Fam)
• Out-of-pocket max: ${selectedPlan.oopMax} (Ind / Fam)

Please let me know if you're ready to approve this option or would like to review side-by-side scenarios before the renewal deadline.

Best regards,
Your BenefitsFlow Broker Team`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(`Subject: ${subject}\n\n${emailPlainText}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored in restricted environments
    }
  };

  const handleSend = () => {
    setSent(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="share-modal-title"
    >
      <div className="w-full max-w-2xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl">
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-100 text-slate-700">
              <Mail className="h-4 w-4" />
            </div>
            <div>
              <h2
                id="share-modal-title"
                className="text-base font-semibold text-slate-900"
              >
                {sent ? 'Summary Sent to HR' : 'Preview Email Summary for HR'}
              </h2>
              <p className="text-xs text-slate-500">
                {sent
                  ? `Delivered to ${client.hrContact.email}`
                  : `Review and approve before sending to ${client.name}`}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-600"
            aria-label="Close modal"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {sent ? (
          <div className="flex flex-col items-center px-6 py-12 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 ring-1 ring-inset ring-emerald-600/20">
              <CheckCircle2 className="h-6 w-6" />
            </div>
            <h3 className="mt-4 text-lg font-semibold text-slate-900">
              Renewal summary approved &amp; sent
            </h3>
            <p className="mt-1.5 max-w-md text-sm text-slate-600">
              {client.hrContact.name} ({client.hrContact.title}) has received the email summary recommending the{' '}
              <span className="font-medium text-slate-900">{selectedPlan.name}</span> plan for {client.name}.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-6 rounded-lg bg-slate-900 px-5 py-2 text-sm font-medium text-white transition hover:bg-slate-800"
            >
              Back to Workspace
            </button>
          </div>
        ) : (
          <>
            {/* Email Metadata */}
            <div className="space-y-2 border-b border-slate-100 bg-slate-50/70 px-6 py-3.5 text-xs">
              <div className="flex items-center gap-3">
                <span className="w-16 font-medium text-slate-500">To</span>
                <span className="rounded-md bg-white px-2.5 py-1 font-medium text-slate-800 ring-1 ring-inset ring-slate-200">
                  {client.hrContact.name} &lt;{client.hrContact.email}&gt;
                </span>
              </div>
              <div className="flex items-center gap-3">
                <span className="w-16 font-medium text-slate-500">Subject</span>
                <span className="font-medium text-slate-900">{subject}</span>
              </div>
            </div>

            {/* Email Body Preview */}
            <div className="max-h-[55vh] overflow-y-auto px-6 py-5 text-sm leading-relaxed text-slate-700">
              <p>Hi {client.hrContact.name.split(' ')[0]},</p>
              <p className="mt-3">
                I have completed our broker review of{' '}
                <strong className="font-semibold text-slate-900">
                  {client.name}&apos;s
                </strong>{' '}
                {client.renewalDate} group health renewal with {client.carrier} (
                {client.employees} enrolled employees).
              </p>

              <div className="mt-4">
                <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Key Changes Extracted from Policy PDF
                </div>
                <ul className="mt-2 space-y-2">
                  {client.aiSummary.map((item) => (
                    <li
                      key={item.id}
                      className="rounded-lg border border-slate-100 bg-slate-50/60 px-3.5 py-2.5 text-xs leading-relaxed"
                    >
                      <span className="font-semibold text-slate-900">
                        {item.badge}:
                      </span>{' '}
                      <span className="text-slate-700">{item.title}.</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-4 rounded-xl border border-indigo-100 bg-indigo-50/50 p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-indigo-700">
                      Recommended Plan
                    </div>
                    <div className="text-base font-semibold text-slate-900">
                      {selectedPlan.name} · {selectedPlan.subtitle}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-base font-semibold text-slate-900">
                      {formatCurrency(planRate)} / {periodLabel}
                    </div>
                    <div className="text-xs text-slate-600">
                      {formatCurrency(totalRate)} total company / {periodLabel}
                    </div>
                  </div>
                </div>
                <div className="mt-3 grid grid-cols-2 gap-3 border-t border-indigo-100 pt-3 text-xs">
                  <div>
                    <span className="text-slate-500">Deductible: </span>
                    <span className="font-medium text-slate-900">
                      {selectedPlan.deductible}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-500">OOP Max: </span>
                    <span className="font-medium text-slate-900">
                      {selectedPlan.oopMax}
                    </span>
                  </div>
                </div>
              </div>

              <p className="mt-4 text-slate-600">
                Please let me know if you&apos;re ready to approve this option or
                would like to schedule a quick 15-minute call before the renewal
                deadline.
              </p>
              <p className="mt-3 text-slate-600">
                Best regards,
                <br />
                <span className="font-medium text-slate-900">
                  BenefitsFlow Broker Team
                </span>
              </p>
            </div>

            {/* Modal Footer */}
            <div className="flex items-center justify-between border-t border-slate-100 bg-slate-50/70 px-6 py-3.5">
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 transition hover:bg-slate-50"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-600" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    Copy Text
                  </>
                )}
              </button>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-lg px-3.5 py-2 text-xs font-medium text-slate-600 transition hover:bg-slate-200/60"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleSend}
                  className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-xs font-medium text-white shadow-xs transition hover:bg-slate-800"
                >
                  <Send className="h-3.5 w-3.5" />
                  Send to HR
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
