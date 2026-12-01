import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Bookmark,
  Check,
  GitCompare,
  Search,
  Sparkles,
} from 'lucide-react';
import programsData from '../data/programs.json';
import { useAppState } from '../hooks/useAppState';
import { Button } from '../components/ui/Button';
import { Card, CategoryAccent } from '../components/ui/Card';
import { Chip } from '../components/ui/Chip';

const TAB_GROUPS = [
  'All',
  'Purchase',
  'Refinance & Equity',
  'Self-Employed',
  'Investor & Specialty',
] as const;

export const ProgramsScreen: React.FC = () => {
  const {
    navigate,
    savedPrograms,
    toggleSavedProgram,
    comparePrograms,
    toggleCompareProgram,
  } = useAppState();

  const [activeTab, setActiveTab] = useState<(typeof TAB_GROUPS)[number]>('All');
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return programsData.filter((p) => {
      const matchesTab =
        activeTab === 'All' || p.tabGroup === activeTab || p.tags.includes(activeTab);
      const matchesQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        p.bestFor.toLowerCase().includes(q);
      return matchesTab && matchesQuery;
    });
  }, [activeTab, search]);

  return (
    <div className="px-4 pt-3 pb-6 space-y-4">
      {/* Header */}
      <div className="space-y-2">
        <h1 className="font-serif text-[26px] font-bold text-primary leading-tight">
          California Loan Programs &amp;{' '}
          <span className="italic font-semibold text-accentBright">Wholesale Guidelines</span>
        </h1>

        {/* Quick Stats Bar (matching Stitch reference) */}
        <div className="grid grid-cols-3 gap-2 rounded-xl bg-tint p-2 border border-border">
          <div className="text-center p-1">
            <span className="block text-[10px] font-medium text-muted">Programs</span>
            <span className="text-base font-bold text-primary tabular-nums">
              {programsData.length}
            </span>
          </div>
          <div className="text-center p-1 rounded-lg bg-surface shadow-card">
            <span className="block text-[10px] font-medium text-accentBright">High-Cost Cap</span>
            <span className="text-base font-bold text-ink tabular-nums">$1.28M</span>
          </div>
          <div className="text-center p-1">
            <span className="block text-[10px] font-medium text-muted">Min Down</span>
            <span className="text-base font-bold text-primary">0% VA</span>
          </div>
        </div>
      </div>

      {/* Matcher & Compare Action Row */}
      <div className="grid grid-cols-2 gap-2">
        <Button variant="primary" size="sm" onClick={() => navigate('program-matcher')}>
          <Sparkles className="w-4 h-4" />
          <span>Help Me Choose</span>
        </Button>
        <Button variant="outline" size="sm" onClick={() => navigate('program-compare')}>
          <GitCompare className="w-4 h-4" />
          <span>Compare ({comparePrograms.length}/3)</span>
        </Button>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="w-4 h-4 text-muted absolute left-3 top-3.5" />
        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search DSCR, Bank Statement, HELOC, VA, Jumbo..."
          aria-label="Search loan programs"
          className="w-full h-11 pl-9 pr-3 rounded-xl border border-border bg-surface text-sm text-ink focus:outline-none focus:ring-2 focus:ring-primary"
        />
      </div>

      {/* Category Tabs */}
      <div
        role="tablist"
        aria-label="Loan program categories"
        className="flex items-center gap-2 overflow-x-auto no-scrollbar py-0.5"
      >
        {TAB_GROUPS.map((tab) => {
          const active = activeTab === tab;
          return (
            <button
              key={tab}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveTab(tab)}
              className={`shrink-0 min-h-[38px] px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                active
                  ? 'bg-primary text-onPrimary shadow-sm'
                  : 'bg-tint text-muted hover:text-primary'
              }`}
            >
              {tab}
            </button>
          );
        })}
      </div>

      {/* Program Cards Grid */}
      {filtered.length === 0 ? (
        <Card className="p-6 text-center space-y-3">
          <p className="text-sm font-bold text-primary">No matching programs found</p>
          <p className="text-xs text-muted">
            Try clearing your search or run our 30-second Program Matcher.
          </p>
          <Button
            variant="primary"
            size="sm"
            onClick={() => {
              setSearch('');
              setActiveTab('All');
            }}
          >
            Reset Filters
          </Button>
        </Card>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {filtered.map((prog) => {
            const accent = prog.categoryAccent as CategoryAccent;
            const isSaved = savedPrograms.includes(prog.id);
            const isCompared = comparePrograms.includes(prog.id);

            return (
              <Card key={prog.id} accentStrip={accent} className="flex flex-col justify-between">
                <div className="p-4 space-y-2.5">
                  <div className="flex items-start justify-between gap-2">
                    <Chip tone={accent}>{prog.code}</Chip>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => toggleCompareProgram(prog.id)}
                        aria-label={isCompared ? 'Remove from compare' : 'Add to compare'}
                        className={`min-w-[34px] min-h-[34px] rounded-lg border flex items-center justify-center text-xs font-bold transition-colors ${
                          isCompared
                            ? 'bg-primary text-onPrimary border-primary'
                            : 'bg-section text-muted border-border hover:text-primary'
                        }`}
                      >
                        {isCompared ? <Check className="w-3.5 h-3.5" /> : <GitCompare className="w-3.5 h-3.5" />}
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleSavedProgram(prog.id)}
                        aria-label={isSaved ? 'Unsave program' : 'Save program'}
                        className={`min-w-[34px] min-h-[34px] rounded-lg border flex items-center justify-center transition-colors ${
                          isSaved
                            ? 'bg-accentSoft text-warning border-accent'
                            : 'bg-section text-muted border-border hover:text-primary'
                        }`}
                      >
                        <Bookmark className={`w-3.5 h-3.5 ${isSaved ? 'fill-current' : ''}`} />
                      </button>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => navigate('program-detail', { programId: prog.id })}
                    className="text-left w-full group"
                  >
                    <h2 className="font-sans text-base font-bold text-primary group-hover:text-accentBright transition-colors">
                      {prog.name}
                    </h2>
                  </button>

                  <div className="grid grid-cols-2 gap-2 rounded-xl bg-tint p-2.5 text-xs">
                    <div>
                      <span className="block text-[10px] font-semibold text-muted">Min Credit</span>
                      <span className="font-bold text-ink">
                        {prog.minCredit > 0 ? `${prog.minCredit} FICO` : 'No US FICO'}
                      </span>
                    </div>
                    <div>
                      <span className="block text-[10px] font-semibold text-muted">Min Down / LTV</span>
                      <span className="font-bold text-accentBright">{prog.minDownLabel}</span>
                    </div>
                    <div className="col-span-2 pt-1 border-t border-border/70">
                      <span className="block text-[10px] font-semibold text-muted">Loan Size</span>
                      <span className="font-bold text-primary">{prog.maxLoanLabel}</span>
                    </div>
                  </div>
                </div>

                <div className="px-4 pb-3.5 pt-0 flex items-center justify-end">
                  <button
                    type="button"
                    onClick={() => navigate('program-detail', { programId: prog.id })}
                    aria-label={`View ${prog.shortName} details`}
                    className="min-w-[36px] min-h-[36px] px-3 rounded-lg bg-tint hover:bg-primary hover:text-onPrimary text-primary text-xs font-bold inline-flex items-center gap-1.5 transition-colors shrink-0"
                  >
                    <span>Details</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
};
