import React, { useState } from 'react';
import { Calendar, Users, Shield, Send } from 'lucide-react';
import { CLIENTS } from './data/mockData';
import TopBar from './components/TopBar';
import AiSummaryCard from './components/AiSummaryCard';
import PlanComparisonTable from './components/PlanComparisonTable';
import ShareModal from './components/ShareModal';

function formatCurrency(value) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(value);
}

export default function App() {
  const [selectedClientId, setSelectedClientId] = useState(CLIENTS[0].id);
  const [billingCycle, setBillingCycle] = useState('monthly');
  const [selectedPlanByClient, setSelectedPlanByClient] = useState({
    acme: 'standard',
    northstar: 'standard',
  });
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);

  const client =
    CLIENTS.find((c) => c.id === selectedClientId) || CLIENTS[0];
  const selectedPlanId = selectedPlanByClient[client.id] || 'standard';
  const selectedPlan =
    client.plans.find((p) => p.id === selectedPlanId) || client.plans[1];

  const handleSelectPlan = (planId) => {
    setSelectedPlanByClient((prev) => ({
      ...prev,
      [client.id]: planId,
    }));
  };

  const projectedMonthly = selectedPlan.monthlyPerEmployee * client.employees;
  const deltaPercent = (
    ((projectedMonthly - client.currentMonthlyTotal) /
      client.currentMonthlyTotal) *
    100
  ).toFixed(1);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <TopBar
        clients={CLIENTS}
        selectedClient={client}
        onSelectClient={setSelectedClientId}
        onOpenShare={() => setIsShareModalOpen(true)}
      />

      <main className="mx-auto max-w-6xl space-y-6 px-4 py-8 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
              <span>{client.industry}</span>
              <span>·</span>
              <span>{client.carrier}</span>
            </div>
            <h1 className="mt-1 text-2xl font-semibold tracking-tight text-slate-900">
              {client.name} — 2027 Renewal Review
            </h1>
          </div>

          {/* Quick KPI Chips */}
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs shadow-2xs">
              <Users className="h-3.5 w-3.5 text-slate-400" />
              <span className="font-semibold text-slate-900">
                {client.employees}
              </span>
              <span className="text-slate-500">employees</span>
            </div>

            <div className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs shadow-2xs">
              <Calendar className="h-3.5 w-3.5 text-slate-400" />
              <span className="font-semibold text-slate-900">
                {client.renewalDate}
              </span>
              <span className="text-slate-500">
                ({client.daysRemaining}d left)
              </span>
            </div>

            <div className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs shadow-2xs">
              <Shield className="h-3.5 w-3.5 text-indigo-500" />
              <span className="font-semibold text-slate-900">
                {formatCurrency(projectedMonthly)}/mo
              </span>
              <span
                className={`font-medium ${
                  Number(deltaPercent) > 0
                    ? 'text-amber-700'
                    : 'text-emerald-700'
                }`}
              >
                {Number(deltaPercent) > 0 ? '+' : ''}
                {deltaPercent}% vs current
              </span>
            </div>
          </div>
        </div>

        {/* AI Policy Summary Card */}
        <AiSummaryCard client={client} />

        {/* Plan Comparison Table */}
        <PlanComparisonTable
          client={client}
          billingCycle={billingCycle}
          onBillingCycleChange={setBillingCycle}
          selectedPlanId={selectedPlanId}
          onSelectPlan={handleSelectPlan}
        />

        {/* Bottom Action Strip */}
        <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-slate-200 bg-white px-6 py-4 sm:flex-row sm:items-center">
          <div>
            <div className="text-sm font-semibold text-slate-900">
              Ready to share with {client.hrContact.name}?
            </div>
            <div className="text-xs text-slate-500">
              Includes the 3 AI-extracted policy changes and your recommended{' '}
              <span className="font-medium text-slate-700">
                {selectedPlan.name}
              </span>{' '}
              plan ({billingCycle} pricing).
            </div>
          </div>
          <button
            type="button"
            onClick={() => setIsShareModalOpen(true)}
            className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white shadow-xs transition hover:bg-slate-800"
          >
            <Send className="h-3.5 w-3.5" />
            Approve &amp; Share with HR
          </button>
        </div>
      </main>

      <ShareModal
        isOpen={isShareModalOpen}
        onClose={() => setIsShareModalOpen(false)}
        client={client}
        selectedPlan={selectedPlan}
        billingCycle={billingCycle}
      />
    </div>
  );
}
