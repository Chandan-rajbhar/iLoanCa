import React from 'react';
import { ArrowRight, Plus, X } from 'lucide-react';
import programsData from '../data/programs.json';
import { useAppState } from '../hooks/useAppState';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';

export const ProgramCompareScreen: React.FC = () => {
  const { comparePrograms, toggleCompareProgram, navigate } = useAppState();

  const selected = comparePrograms
    .map((id) => programsData.find((p) => p.id === id))
    .filter((p): p is (typeof programsData)[number] => Boolean(p));

  return (
    <div className="px-4 pt-3 pb-6 space-y-4">
      <h1 className="font-serif text-2xl font-bold text-primary">
        Compare Up to 3 Programs
      </h1>

      {selected.length === 0 ? (
        <Card className="p-6 text-center space-y-3">
          <p className="text-sm font-bold text-primary">No programs selected yet</p>
          <p className="text-xs text-muted">
            Tap the compare icon on any program card to place up to 3 options side-by-side.
          </p>
          <Button variant="primary" onClick={() => navigate('programs')}>
            Browse 24 Programs
          </Button>
        </Card>
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-border bg-surface shadow-card">
          <table className="w-full text-left border-collapse min-w-[340px]">
            <thead>
              <tr className="bg-primary text-onPrimary text-[11px] uppercase tracking-wider">
                <th className="p-3 font-bold w-24">Metric</th>
                {selected.map((p) => (
                  <th key={p.id} className="p-3 font-bold">
                    <div className="flex items-start justify-between gap-1">
                      <span className="leading-tight">{p.shortName}</span>
                      <button
                        type="button"
                        onClick={() => toggleCompareProgram(p.id)}
                        aria-label={`Remove ${p.shortName} from comparison`}
                        className="p-0.5 rounded hover:bg-onPrimary/15 shrink-0"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="text-xs divide-y divide-border">
              <tr className="bg-surface">
                <td className="p-3 font-semibold text-muted">Min Credit</td>
                {selected.map((p) => (
                  <td key={p.id} className="p-3 font-bold text-primary">
                    {p.minCredit > 0 ? `${p.minCredit} FICO` : 'No U.S. FICO'}
                  </td>
                ))}
              </tr>
              <tr className="bg-section">
                <td className="p-3 font-semibold text-muted">Min Down / LTV</td>
                {selected.map((p) => (
                  <td key={p.id} className="p-3 font-bold text-accentBright">
                    {p.minDownLabel}
                  </td>
                ))}
              </tr>
              <tr className="bg-surface">
                <td className="p-3 font-semibold text-muted">Max Loan</td>
                {selected.map((p) => (
                  <td key={p.id} className="p-3 text-ink font-medium">
                    {p.maxLoanLabel}
                  </td>
                ))}
              </tr>
              <tr className="bg-section">
                <td className="p-3 font-semibold text-muted">Sample Range</td>
                {selected.map((p) => (
                  <td key={p.id} className="p-3 font-bold text-primary tabular-nums">
                    {p.rateRange}
                  </td>
                ))}
              </tr>
              <tr className="bg-surface">
                <td className="p-3 font-semibold text-muted">Best For</td>
                {selected.map((p) => (
                  <td key={p.id} className="p-3 text-muted">
                    {p.bestFor}
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      )}

      {selected.length < 3 && (
        <Button variant="outline" fullWidth onClick={() => navigate('programs')}>
          <Plus className="w-4 h-4" />
          <span>Add Another Program ({selected.length}/3)</span>
        </Button>
      )}

      <Button variant="primary" fullWidth onClick={() => navigate('quote')}>
        <span>Get Custom Rate Quote</span>
        <ArrowRight className="w-4 h-4" />
      </Button>
    </div>
  );
};
