import React from 'react';
import {
  Sparkles,
  FileText,
  TrendingUp,
  ArrowUpRight,
  AlertCircle,
} from 'lucide-react';

const BADGE_STYLES = {
  cost: {
    pill: 'bg-amber-50 text-amber-800 ring-amber-600/20',
    iconBg: 'bg-amber-50 text-amber-700',
    Icon: TrendingUp,
  },
  upgrade: {
    pill: 'bg-emerald-50 text-emerald-800 ring-emerald-600/20',
    iconBg: 'bg-emerald-50 text-emerald-700',
    Icon: ArrowUpRight,
  },
  action: {
    pill: 'bg-indigo-50 text-indigo-800 ring-indigo-600/20',
    iconBg: 'bg-indigo-50 text-indigo-700',
    Icon: AlertCircle,
  },
};

export default function AiSummaryCard({ client }) {
  return (
    <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
      {/* Card Header */}
      <div className="flex flex-col justify-between gap-3 border-b border-slate-100 px-6 py-4 sm:flex-row sm:items-center">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600 ring-1 ring-inset ring-indigo-600/15">
            <Sparkles className="h-4 w-4" />
          </div>
          <div>
            <h2 className="text-sm font-semibold text-slate-900">
              AI Policy Summary
            </h2>
            <p className="text-xs text-slate-500">
              3 key changes extracted from renewal documents · {client.extractedAt}
            </p>
          </div>
        </div>

        <div className="inline-flex items-center gap-2 self-start rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-600 sm:self-auto">
          <FileText className="h-3.5 w-3.5 text-slate-400" />
          <span className="truncate max-w-[220px]">{client.sourcePdf}</span>
          <span className="text-slate-400">({client.pdfPages}p)</span>
        </div>
      </div>

      {/* 3 Extracted Items */}
      <div className="grid divide-y divide-slate-100 md:grid-cols-3 md:divide-x md:divide-y-0">
        {client.aiSummary.map((item) => {
          const style = BADGE_STYLES[item.variant] || BADGE_STYLES.action;
          const Icon = style.Icon;
          return (
            <div key={item.id} className="flex flex-col p-6">
              <div className="mb-3 flex items-center justify-between gap-2">
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset ${style.pill}`}
                >
                  <Icon className="h-3 w-3" />
                  {item.badge}
                </span>
              </div>

              <h3 className="text-sm font-semibold leading-snug text-slate-900">
                {item.title}
              </h3>

              <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                {item.description}
              </p>

              <div className="mt-4 pt-3 border-t border-slate-100 text-[11px] font-medium text-slate-400">
                Source: {item.source}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
