import React, { useMemo, useState } from 'react';
import { ArrowRight, CheckCircle2, MapPin, Search } from 'lucide-react';
import countiesData from '../data/counties.json';
import { useAppState } from '../hooks/useAppState';
import { formatCurrency } from '../lib/services';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Chip } from '../components/ui/Chip';

export const LoanLimitsScreen: React.FC = () => {
  const { navigate } = useAppState();
  const [search, setSearch] = useState('');
  const [selectedCountyName, setSelectedCountyName] = useState('Orange');
  const [testLoanAmount, setTestLoanAmount] = useState(1_150_000);

  const selectedCounty =
    countiesData.counties.find((c) => c.name === selectedCountyName) ??
    countiesData.counties[0];

  const isConforming = testLoanAmount <= selectedCounty.limit;

  const filteredCounties = useMemo(() => {
    const q = search.trim().toLowerCase();
    return countiesData.counties.filter(
      (c) => !q || c.name.toLowerCase().includes(q) || c.tier.toLowerCase().includes(q)
    );
  }, [search]);

  return (
    <div className="px-4 pt-3 pb-6 space-y-4">
      <h1 className="font-serif text-[26px] font-bold text-primary leading-tight">
        2027 California{' '}
        <span className="italic font-semibold text-accentBright">Conforming Limits</span>
      </h1>

      {/* Instant Conforming vs Jumbo Checker */}
      <Card accentStrip={isConforming ? 'conforming' : 'jumbo'} className="p-4 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div>
            <span className="text-[11px] font-semibold text-muted block">Selected County</span>
            <h2 className="font-serif text-xl font-bold text-primary">
              {selectedCounty.name} County
            </h2>
          </div>
          <Chip tone={isConforming ? 'success' : 'jumbo'}>
            {isConforming ? 'Conforming' : 'Jumbo'}
          </Chip>
        </div>

        <div className="grid grid-cols-2 gap-2.5 rounded-xl bg-tint p-3 text-xs">
          <div>
            <span className="block text-[10px] font-semibold text-muted">2027 County Cap</span>
            <span className="font-bold text-primary text-sm tabular-nums">
              {formatCurrency(selectedCounty.limit)}
            </span>
          </div>
          <div>
            <span className="block text-[10px] font-semibold text-muted">County Tier</span>
            <span className="font-bold text-accentBright">{selectedCounty.tier}</span>
          </div>
        </div>

        <div>
          <label
            htmlFor="limit-loan-input"
            className="block text-xs font-bold text-primary mb-1"
          >
            Test Your Target Loan Amount ($)
          </label>
          <input
            id="limit-loan-input"
            type="number"
            step={10000}
            value={testLoanAmount}
            onChange={(e) => setTestLoanAmount(Math.max(0, Number(e.target.value) || 0))}
            className="w-full h-11 px-3 rounded-lg border border-border bg-tint text-sm font-bold text-primary tabular-nums focus:outline-none focus:ring-2 focus:ring-primary"
          />
          <p className="text-[11px] mt-1.5 flex items-center gap-1 font-semibold text-ink">
            <CheckCircle2 className="w-3.5 h-3.5 text-success shrink-0" />
            <span>
              {isConforming
                ? `${formatCurrency(testLoanAmount)} qualifies for Conforming wholesale rates in ${selectedCounty.name}.`
                : `${formatCurrency(testLoanAmount)} exceeds the cap by ${formatCurrency(
                    testLoanAmount - selectedCounty.limit
                  )} — Jumbo or 80/10/10 Piggyback HELOC applies.`}
            </span>
          </p>
        </div>

        <Button
          variant="primary"
          fullWidth
          onClick={() =>
            navigate('quote', {
              quoteCity: `${selectedCounty.name} County, CA`,
              homeValue: Math.round(testLoanAmount / 0.8),
            })
          }
        >
          <span>Quote {selectedCounty.name} County</span>
          <ArrowRight className="w-4 h-4" />
        </Button>
      </Card>

      {/* Search All 58 Counties */}
      <section className="space-y-2.5">
        <div className="relative">
          <Search className="w-4 h-4 text-muted absolute left-3 top-3.5" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Filter all 58 California counties..."
            aria-label="Search California counties"
            className="w-full h-11 pl-9 pr-3 rounded-xl border border-border bg-surface text-sm text-ink focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        <div className="max-h-72 overflow-y-auto rounded-2xl border border-border bg-surface divide-y divide-border">
          {filteredCounties.map((c) => {
            const selected = c.name === selectedCountyName;
            return (
              <button
                key={c.name}
                type="button"
                onClick={() => setSelectedCountyName(c.name)}
                className={`w-full px-3.5 py-2.5 flex items-center justify-between text-left text-xs transition-colors ${
                  selected ? 'bg-primarySoft font-bold' : 'hover:bg-tint'
                }`}
              >
                <div>
                  <span className="text-primary font-semibold block">{c.name} County</span>
                  <span className="text-[10px] text-muted">{c.tier}</span>
                </div>
                <span className="font-bold text-primary tabular-nums">
                  {formatCurrency(c.limit)}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Local California City Pages */}
      <section className="space-y-2.5">
        <h2 className="font-serif text-lg font-bold text-primary">
          Major California Markets
        </h2>
        <div className="grid grid-cols-2 gap-2">
          {countiesData.cities.map((item) => (
            <Card
              key={item.city}
              onClick={() => navigate('quote', { quoteCity: `${item.city}, CA ${item.zip}` })}
              className="p-3 space-y-1"
            >
              <div className="flex items-center gap-1.5 text-primary font-bold text-xs">
                <MapPin className="w-3.5 h-3.5 text-accentBright shrink-0" />
                <span className="truncate">{item.city}</span>
              </div>
              <p className="text-[10px] text-muted leading-snug">{item.medianNote}</p>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
};
