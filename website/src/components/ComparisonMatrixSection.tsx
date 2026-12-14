import { Check, Minus } from 'lucide-react';
import { useState } from 'react';
import { COMPARISON_CRITERIA } from '../data/lagoonData';

type FilterMode = 'all' | 'financial' | 'operational';

export default function ComparisonMatrixSection() {
  const [filter, setFilter] = useState<FilterMode>('all');

  const visibleRows =
    filter === 'all'
      ? COMPARISON_CRITERIA
      : COMPARISON_CRITERIA.filter((row) => row.category === filter);

  return (
    <section id="land-vs-water" className="border-b border-zinc-200 bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold tracking-wider text-[#DC2626] uppercase">
              06 · Water vs. Land Comparison
            </p>
            <h2 className="mt-2 max-w-2xl text-balance font-display text-3xl font-bold tracking-tight text-[#111827] sm:text-4xl">
              Towable Floating Cruiser vs. Land-Based Hut / Resort
            </h2>
          </div>

          <div className="flex w-full flex-wrap items-center gap-1 rounded-xl border border-zinc-200 bg-[#FAFAFA] p-1 sm:inline-flex sm:w-auto">
            {(
              [
                { id: 'all', label: 'All 7 Metrics' },
                { id: 'financial', label: 'CapEx & Liquidity' },
                { id: 'operational', label: 'Eco, Hull & Mobility' },
              ] as const
            ).map((btn) => (
              <button
                key={btn.id}
                type="button"
                onClick={() => setFilter(btn.id)}
                className={`min-h-[40px] flex-1 cursor-pointer rounded-lg px-3 py-2 text-center text-xs font-semibold transition-colors duration-150 sm:flex-initial sm:px-3.5 sm:whitespace-nowrap sm:shrink-0 ${
                  filter === btn.id
                    ? 'bg-[#DC2626] text-white shadow-xs'
                    : 'text-zinc-600 hover:text-[#111827]'
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>
        </div>

        {/* Comparison Table */}
        <div className="mt-8 overflow-hidden rounded-2xl border border-zinc-200 bg-[#FAFAFA] shadow-xs">
          <div className="hidden grid-cols-12 bg-[#111827] px-6 py-4 text-xs font-semibold tracking-wide text-white md:grid">
            <div className="col-span-3">Investor Criterion</div>
            <div className="col-span-5 text-[#FCA5A5]">10-Pax Towable Lagoon Cruiser (5083 Alloy)</div>
            <div className="col-span-4 text-zinc-300">Conventional Land Hut / Shore Resort</div>
          </div>

          <div className="divide-y divide-zinc-200/80">
            {visibleRows.map((row) => (
              <div
                key={row.id}
                className="grid grid-cols-1 gap-4 px-5 py-5 transition-colors hover:bg-white md:grid-cols-12 md:items-start md:gap-6 md:px-6"
              >
                <div className="md:col-span-3">
                  <p className="text-sm font-bold text-[#111827]">{row.criterion}</p>
                  <p className="mt-0.5 text-xs font-semibold text-[#DC2626]">{row.advantageTag}</p>
                </div>

                <div className="flex items-start gap-2.5 md:col-span-5">
                  <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-red-50 text-[#DC2626]">
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <div>
                    <span className="mb-1 block text-xs font-bold text-[#DC2626] md:hidden">
                      Towable Lagoon Cruiser
                    </span>
                    <p className="text-sm leading-relaxed font-medium text-[#111827]">
                      {row.floatingUnit}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 md:col-span-4">
                  <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-zinc-200 text-zinc-600">
                    <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <div>
                    <span className="mb-1 block text-xs font-bold text-zinc-600 md:hidden">
                      Land-Based Resort
                    </span>
                    <p className="text-sm leading-relaxed text-zinc-600">{row.landResort}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
