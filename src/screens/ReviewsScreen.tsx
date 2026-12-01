import React, { useMemo, useState } from 'react';
import { Award, Star } from 'lucide-react';
import { config } from '../config';
import reviewsData from '../data/reviews.json';
import { useAppState } from '../hooks/useAppState';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Chip } from '../components/ui/Chip';

const PLATFORMS = ['All', 'Google', 'Zillow', 'Yelp'] as const;

export const ReviewsScreen: React.FC = () => {
  const { navigate } = useAppState();
  const [platform, setPlatform] = useState<(typeof PLATFORMS)[number]>('All');

  const filtered = useMemo(
    () =>
      reviewsData.filter((r) => platform === 'All' || r.platform === platform),
    [platform]
  );

  return (
    <div className="px-4 pt-3 pb-6 space-y-4">
      <h1 className="font-serif text-[26px] font-bold text-primary leading-tight">
        Trusted Across{' '}
        <span className="italic font-semibold text-accentBright">California</span>
      </h1>

      {/* Aggregate Rating Card */}
      <Card className="p-4 flex items-center justify-between gap-3 bg-primary text-onPrimary border-primary">
        <div>
          <span className="text-[10px] uppercase tracking-wider font-bold text-onPrimary/75">
            Combined Rating
          </span>
          <div className="flex items-baseline gap-2">
            <span className="font-serif text-3xl font-bold tabular-nums">
              {config.trustStats.googleRating} ★
            </span>
            <span className="text-xs text-onPrimary/85">
              {config.trustStats.reviewCount} Google, Zillow &amp; Yelp
            </span>
          </div>
        </div>
        <Chip tone="veterans">A+ BBB</Chip>
      </Card>

      {/* Filter Pills */}
      <div className="flex gap-2">
        {PLATFORMS.map((p) => (
          <button
            key={p}
            type="button"
            onClick={() => setPlatform(p)}
            className={`min-h-[38px] px-3.5 rounded-full text-xs font-bold ${
              platform === p
                ? 'bg-primary text-onPrimary'
                : 'bg-tint text-muted hover:text-primary'
            }`}
          >
            {p}
          </button>
        ))}
      </div>

      <div className="space-y-3">
        {filtered.map((rev) => (
          <Card key={rev.id} className="p-4 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <div>
                <span className="block text-sm font-bold text-primary">{rev.author}</span>
                <span className="block text-[11px] text-muted">
                  {rev.city} · {rev.loanType}
                </span>
              </div>
              <Chip tone="conforming">{rev.platform}</Chip>
            </div>

            <div className="flex items-center gap-0.5 text-accent">
              {Array.from({ length: rev.rating }).map((_, idx) => (
                <Star key={idx} className="w-3.5 h-3.5 fill-current" />
              ))}
            </div>

            <p className="text-xs text-ink italic leading-relaxed">&ldquo;{rev.quote}&rdquo;</p>

            <div className="flex items-center justify-between pt-2 border-t border-border text-[11px]">
              <span className="font-semibold text-success inline-flex items-center gap-1">
                <Award className="w-3.5 h-3.5" />
                {rev.savingsBadge}
              </span>
              <span className="text-muted">LO: {rev.loanOfficer}</span>
            </div>
          </Card>
        ))}
      </div>

      <Button variant="primary" fullWidth onClick={() => navigate('quote')}>
        Get My Free Rate Quote
      </Button>
    </div>
  );
};

