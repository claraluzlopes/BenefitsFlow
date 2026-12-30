import React, { useState, useRef, useEffect } from 'react';
import {
  Building2,
  ChevronDown,
  Check,
  Send,
  ShieldCheck,
} from 'lucide-react';

export default function TopBar({ clients, selectedClient, onSelectClient, onOpenShare }) {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Brand + Company Selector */}
        <div className="flex items-center gap-4 sm:gap-6">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-900 text-white shadow-sm">
              <ShieldCheck className="h-4.5 w-4.5" />
            </div>
            <div className="flex items-center gap-2">
              <span className="text-base font-semibold tracking-tight text-slate-900">
                BenefitsFlow
              </span>
              <span className="hidden rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600 sm:inline-block">
                Broker Workspace
              </span>
            </div>
          </div>

          <div className="h-5 w-px bg-slate-200" />

          {/* Company Selector */}
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setOpen((prev) => !prev)}
              className="flex items-center gap-2.5 rounded-lg border border-slate-200 bg-slate-50/70 px-3 py-1.5 text-left transition hover:border-slate-300 hover:bg-slate-100/70 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              aria-expanded={open}
              aria-haspopup="listbox"
            >
              <Building2 className="h-4 w-4 text-slate-500" />
              <div className="leading-tight">
                <div className="text-sm font-medium text-slate-900">
                  {selectedClient.name}
                </div>
                <div className="hidden text-[11px] text-slate-500 sm:block">
                  {selectedClient.employees} employees · Renews {selectedClient.renewalDate}
                </div>
              </div>
              <ChevronDown
                className={`ml-1 h-4 w-4 text-slate-400 transition-transform ${
                  open ? 'rotate-180' : ''
                }`}
              />
            </button>

            {open && (
              <div
                role="listbox"
                className="absolute left-0 mt-2 w-72 rounded-xl border border-slate-200 bg-white p-1.5 shadow-lg shadow-slate-200/60"
              >
                <div className="px-2.5 py-1.5 text-[11px] font-medium uppercase tracking-wider text-slate-400">
                  Select Client Account
                </div>
                {clients.map((client) => {
                  const isSelected = client.id === selectedClient.id;
                  return (
                    <button
                      key={client.id}
                      type="button"
                      role="option"
                      aria-selected={isSelected}
                      onClick={() => {
                        onSelectClient(client.id);
                        setOpen(false);
                      }}
                      className={`flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left transition ${
                        isSelected
                          ? 'bg-indigo-50/70 text-slate-900'
                          : 'text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <div>
                        <div className="text-sm font-medium">{client.name}</div>
                        <div className="text-xs text-slate-500">
                          {client.employees} employees · {client.carrier}
                        </div>
                      </div>
                      {isSelected && (
                        <Check className="h-4 w-4 text-indigo-600" />
                      )}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Action Button */}
        <button
          type="button"
          onClick={onOpenShare}
          className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-3.5 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-900/20 sm:px-4"
        >
          <Send className="h-3.5 w-3.5" />
          <span>Approve &amp; Share with HR</span>
        </button>
      </div>
    </header>
  );
}
