import React from 'react';
import { Check, Sparkles } from 'lucide-react';

function formatCurrency(value) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(value);
}

export default function PlanComparisonTable({
  client,
  billingCycle,
  onBillingCycleChange,
  selectedPlanId,
  onSelectPlan,
}) {
  const isAnnual = billingCycle === 'annual';
  const multiplier = isAnnual ? 12 : 1;
  const suffix = isAnnual ? '/ yr' : '/ mo';

  return (
    <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
      {/* Header + Billing Toggle */}
      <div className="flex flex-col justify-between gap-4 border-b border-slate-100 px-6 py-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-base font-semibold text-slate-900">
            Group Health Plan Comparison
          </h2>
          <p className="text-xs text-slate-500">
            {client.carrier} options for {client.employees} enrolled employees. Select a plan to recommend in your HR summary.
          </p>
        </div>

        {/* Monthly / Annual Toggle */}
        <div
          className="inline-flex self-start rounded-lg bg-slate-100 p-1 sm:self-auto"
          role="group"
          aria-label="Billing cycle toggle"
        >
          <button
            type="button"
            onClick={() => onBillingCycleChange('monthly')}
            className={`rounded-md px-3.5 py-1.5 text-xs font-medium transition ${
              !isAnnual
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Monthly
          </button>
          <button
            type="button"
            onClick={() => onBillingCycleChange('annual')}
            className={`rounded-md px-3.5 py-1.5 text-xs font-medium transition ${
              isAnnual
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Annual
          </button>
        </div>
      </div>

      {/* Responsive Table */}
      <div className="overflow-x-auto">
        <table className="w-full min-w-[680px] border-collapse text-left">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50/70">
              <th className="w-[22%] px-6 py-4 align-bottom text-xs font-semibold uppercase tracking-wider text-slate-500">
                Plan Feature
              </th>
              {client.plans.map((plan) => {
                const isSelected = plan.id === selectedPlanId;
                return (
                  <th
                    key={plan.id}
                    className={`w-[26%] px-6 py-4 align-top transition ${
                      isSelected ? 'bg-indigo-50/50' : ''
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-base font-semibold text-slate-900">
                        {plan.name}
                      </span>
                      {plan.recommended && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-indigo-600 px-2 py-0.5 text-[10px] font-medium text-white">
                          <Sparkles className="h-2.5 w-2.5" />
                          Best Value
                        </span>
                      )}
                    </div>
                    <p className="mt-0.5 text-xs font-normal text-slate-500">
                      {plan.subtitle}
                    </p>
                  </th>
                );
              })}
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100 text-sm">
            {/* Cost per Employee */}
            <tr>
              <td className="px-6 py-5 font-medium text-slate-700">
                <div>Cost per Employee</div>
                <div className="text-xs font-normal text-slate-400">
                  {isAnnual ? 'Annualized rate' : 'Monthly premium'}
                </div>
              </td>
              {client.plans.map((plan) => {
                const isSelected = plan.id === selectedPlanId;
                const cost = plan.monthlyPerEmployee * multiplier;
                const totalCompany = cost * client.employees;
                return (
                  <td
                    key={plan.id}
                    className={`px-6 py-5 transition ${
                      isSelected ? 'bg-indigo-50/30' : ''
                    }`}
                  >
                    <div className="flex items-baseline gap-1">
                      <span className="text-2xl font-semibold tracking-tight text-slate-900">
                        {formatCurrency(cost)}
                      </span>
                      <span className="text-xs font-medium text-slate-500">
                        {suffix}
                      </span>
                    </div>
                    <div className="mt-1 text-xs text-slate-500">
                      {formatCurrency(totalCompany)} total company {suffix}
                    </div>
                  </td>
                );
              })}
            </tr>

            {/* Annual Deductible */}
            <tr>
              <td className="px-6 py-4 font-medium text-slate-700">
                <div>Annual Deductible</div>
                <div className="text-xs font-normal text-slate-400">
                  Individual / Family
                </div>
              </td>
              {client.plans.map((plan) => {
                const isSelected = plan.id === selectedPlanId;
                return (
                  <td
                    key={plan.id}
                    className={`px-6 py-4 font-medium text-slate-900 transition ${
                      isSelected ? 'bg-indigo-50/30' : ''
                    }`}
                  >
                    {plan.deductible}
                  </td>
                );
              })}
            </tr>

            {/* Out-of-Pocket Max */}
            <tr>
              <td className="px-6 py-4 font-medium text-slate-700">
                <div>Out-of-Pocket Max</div>
                <div className="text-xs font-normal text-slate-400">
                  Individual / Family
                </div>
              </td>
              {client.plans.map((plan) => {
                const isSelected = plan.id === selectedPlanId;
                return (
                  <td
                    key={plan.id}
                    className={`px-6 py-4 font-medium text-slate-900 transition ${
                      isSelected ? 'bg-indigo-50/30' : ''
                    }`}
                  >
                    {plan.oopMax}
                  </td>
                );
              })}
            </tr>

            {/* Primary Care Copay */}
            <tr>
              <td className="px-6 py-4 font-medium text-slate-700">
                Primary Care Visit
              </td>
              {client.plans.map((plan) => {
                const isSelected = plan.id === selectedPlanId;
                return (
                  <td
                    key={plan.id}
                    className={`px-6 py-4 text-slate-700 transition ${
                      isSelected ? 'bg-indigo-50/30' : ''
                    }`}
                  >
                    {plan.pcpCopay}
                  </td>
                );
              })}
            </tr>

            {/* Rx Tiers */}
            <tr>
              <td className="px-6 py-4 font-medium text-slate-700">
                <div>Prescription Drugs</div>
                <div className="text-xs font-normal text-slate-400">
                  Generic / Preferred / Non-Pref
                </div>
              </td>
              {client.plans.map((plan) => {
                const isSelected = plan.id === selectedPlanId;
                return (
                  <td
                    key={plan.id}
                    className={`px-6 py-4 text-slate-700 transition ${
                      isSelected ? 'bg-indigo-50/30' : ''
                    }`}
                  >
                    {plan.rxTier}
                  </td>
                );
              })}
            </tr>

            {/* Coverage Highlights */}
            <tr>
              <td className="px-6 py-5 align-top font-medium text-slate-700">
                Coverage Highlights
              </td>
              {client.plans.map((plan) => {
                const isSelected = plan.id === selectedPlanId;
                return (
                  <td
                    key={plan.id}
                    className={`px-6 py-5 align-top transition ${
                      isSelected ? 'bg-indigo-50/30' : ''
                    }`}
                  >
                    <ul className="space-y-2.5">
                      {plan.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="flex items-start gap-2 text-xs leading-relaxed text-slate-600"
                        >
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </td>
                );
              })}
            </tr>

            {/* Selection Footer Row */}
            <tr className="bg-slate-50/50">
              <td className="px-6 py-4 text-xs font-medium text-slate-500">
                HR Recommendation
              </td>
              {client.plans.map((plan) => {
                const isSelected = plan.id === selectedPlanId;
                return (
                  <td
                    key={plan.id}
                    className={`px-6 py-4 transition ${
                      isSelected ? 'bg-indigo-50/40' : ''
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => onSelectPlan(plan.id)}
                      className={`inline-flex w-full items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-xs font-medium transition ${
                        isSelected
                          ? 'bg-indigo-600 text-white shadow-xs hover:bg-indigo-700'
                          : 'border border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50'
                      }`}
                    >
                      {isSelected ? (
                        <>
                          <Check className="h-3.5 w-3.5" />
                          Selected for HR Summary
                        </>
                      ) : (
                        `Select ${plan.name}`
                      )}
                    </button>
                  </td>
                );
              })}
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  );
}
