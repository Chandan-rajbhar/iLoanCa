import React, { useEffect, useState } from 'react';
import { ArrowRight, Bell, CheckCircle2, RefreshCw } from 'lucide-react';
import { WholesaleRate } from '../data/mockData';
import { useAppState } from '../hooks/useAppState';
import { ratesService } from '../lib/services';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Chip } from '../components/ui/Chip';

export const RatesScreen: React.FC = () => {
  const { navigate, rateAlertEnabled, setRateAlertEnabled, showToast } = useAppState();
  const [rates, setRates] = useState<WholesaleRate[]>([]);
  const [updatedLabel, setUpdatedLabel] = useState('Loading wholesale desk...');
  const [alertEmail, setAlertEmail] = useState('');
  const [loading, setLoading] = useState(true);

  const loadRates = async () => {
    setLoading(true);
    const snap = await ratesService.getTodaysRates();
    setRates(snap.rates);
    setUpdatedLabel(snap.lastUpdatedLabel);
    setLoading(false);
  };

  useEffect(() => {
    void loadRates();
  }, []);

  const handleEnableAlerts = async (e: React.FormEvent) => {
    e.preventDefault();
    if ('Notification' in window && Notification.permission === 'default') {
      try {
        await Notification.requestPermission();
      } catch {
        // Ignore in unsupported environments
      }
    }
    setRateAlertEnabled(true);
    showToast('Daily wholesale rate alerts enabled!', 'success');
  };

  return (
    <div className="px-4 pt-3 pb-6 space-y-4">
      <div className="space-y-1">
        <h1 className="font-serif text-[26px] font-bold text-primary leading-tight">
          Today&apos;s{' '}
          <span className="italic font-semibold text-accentBright">Sample Rates</span>
        </h1>
        <div className="flex items-center justify-between gap-2 text-[11px] text-muted">
          <span>{updatedLabel}</span>
          <button
            type="button"
            onClick={() => void loadRates()}
            className="inline-flex items-center gap-1 font-bold text-primary hover:underline"
          >
            <RefreshCw className={`w-3 h-3 ${loading ? 'animate-spin' : ''}`} />
            <span>Refresh</span>
          </button>
        </div>
      </div>

      {/* Prominent "Sample rates, not an offer" banner */}
      <div className="rounded-xl border border-warning/30 bg-warningSoft px-3.5 py-2.5 text-xs text-ink font-semibold">
        Sample rates, not an offer. Get your personal rate tailored to your credit, LTV, and
        California county.
      </div>

      {/* Rates List */}
      <div className="space-y-2.5">
        {rates.map((r) => (
          <Card key={r.id} className="p-3.5 flex items-center justify-between gap-3">
            <div className="min-w-0 space-y-1">
              <div className="flex items-center gap-1.5 flex-wrap">
                <h2 className="text-sm font-bold text-primary">{r.program}</h2>
                <Chip tone="conforming">{r.badge}</Chip>
              </div>
              <p className="text-[11px] text-muted">{r.assumption}</p>
            </div>
            <div className="text-right shrink-0">
              <span className="block font-serif text-xl font-bold text-accentBright tabular-nums">
                {r.rate.toFixed(3)}%
              </span>
              <span className="block text-[10px] font-semibold text-muted tabular-nums">
                {r.apr.toFixed(3)}% APR · {r.points}
              </span>
            </div>
          </Card>
        ))}
      </div>

      <Button variant="primary" fullWidth onClick={() => navigate('quote')}>
        <span>Get My Personal Rate</span>
        <ArrowRight className="w-4 h-4" />
      </Button>

      {/* Rate Alert Signup */}
      <Card tinted className="p-4 space-y-3">
        <div className="flex items-center gap-2 text-primary">
          <Bell className="w-4 h-4 text-accentBright" />
          <h2 className="text-sm font-bold">Wholesale Rate Drop Alerts</h2>
        </div>

        {rateAlertEnabled ? (
          <div className="flex items-center gap-2 text-xs font-bold text-success">
            <CheckCircle2 className="w-4 h-4" />
            <span>Subscribed to morning wholesale rate alerts.</span>
          </div>
        ) : (
          <form onSubmit={handleEnableAlerts} className="flex gap-2">
            <input
              type="email"
              value={alertEmail}
              onChange={(e) => setAlertEmail(e.target.value)}
              placeholder="Email for rate alerts"
              aria-label="Email for rate drop alerts"
              className="flex-1 h-11 px-3 rounded-lg border border-border bg-surface text-xs text-ink"
            />
            <Button type="submit" variant="secondary" size="sm">
              Alert Me
            </Button>
          </form>
        )}
      </Card>
    </div>
  );
};
