import React from 'react';
import { Bell, Palette, RotateCcw } from 'lucide-react';
import { AppTheme, useAppState } from '../hooks/useAppState';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';

const THEME_SWATCHES: {
  id: AppTheme;
  label: string;
  desc: string;
  bgClass: string;
  primaryClass: string;
  accentClass: string;
}[] = [
  {
    id: 'pacific',
    label: 'Pacific Hearth (Default)',
    desc: 'Save Financial Navy #203080 & Poppy Orange #F08030',
    bgClass: 'bg-[#FFFFFF]',
    primaryClass: 'bg-[#203080]',
    accentClass: 'bg-[#F08030]',
  },
  {
    id: 'coral',
    label: 'Coral',
    desc: 'Warm cream #FFF5EA, rose #EF5A78 & gold #F2C14E',
    bgClass: 'bg-[#FFF5EA]',
    primaryClass: 'bg-[#EF5A78]',
    accentClass: 'bg-[#F2C14E]',
  },
  {
    id: 'lime',
    label: 'Lime',
    desc: 'Slate #F1F2F8, forest #1E2420 & lime #C6F135',
    bgClass: 'bg-[#F1F2F8]',
    primaryClass: 'bg-[#1E2420]',
    accentClass: 'bg-[#C6F135]',
  },
  {
    id: 'mint',
    label: 'Mint',
    desc: 'Seafoam #ECF7F5, pine #0F4C4A & mint #5EEAD4',
    bgClass: 'bg-[#ECF7F5]',
    primaryClass: 'bg-[#0F4C4A]',
    accentClass: 'bg-[#5EEAD4]',
  },
  {
    id: 'lavender',
    label: 'Lavender',
    desc: 'Soft iris #F3F0FF, plum #35256B & pink #F9A8D4',
    bgClass: 'bg-[#F3F0FF]',
    primaryClass: 'bg-[#35256B]',
    accentClass: 'bg-[#F9A8D4]',
  },
];

export const SettingsScreen: React.FC = () => {
  const {
    theme,
    setTheme,
    rateAlertEnabled,
    setRateAlertEnabled,
    pushNotificationsEnabled,
    setPushNotificationsEnabled,
    resetDemoData,
    showToast,
  } = useAppState();

  return (
    <div className="px-4 pt-3 pb-6 space-y-5">
      <h1 className="font-serif text-[26px] font-bold text-primary leading-tight">
        Settings &amp;{' '}
        <span className="italic font-semibold text-accentBright">App Theme</span>
      </h1>

      {/* App Theme Swatch Picker */}
      <Card className="p-4 space-y-3">
        <div className="flex items-center gap-2 text-primary">
          <Palette className="w-4 h-4 text-accentBright" />
          <h2 className="text-sm font-bold">App Theme</h2>
        </div>

        <div className="space-y-2" role="radiogroup" aria-label="App theme">
          {THEME_SWATCHES.map((sw) => {
            const active = theme === sw.id;
            return (
              <button
                key={sw.id}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => {
                  setTheme(sw.id);
                  showToast(`Theme switched to ${sw.label}`, 'info');
                }}
                className={`w-full p-3 rounded-xl border text-left flex items-center justify-between gap-3 transition-colors ${
                  active
                    ? 'border-primary bg-primarySoft'
                    : 'border-border bg-surface hover:bg-tint'
                }`}
              >
                <div className="min-w-0">
                  <span className="block text-xs font-bold text-primary">{sw.label}</span>
                  <span className="block text-[10px] text-muted truncate">{sw.desc}</span>
                </div>
                <div className="flex items-center gap-1 shrink-0" aria-hidden="true">
                  <span className={`w-4 h-4 rounded-full border border-border ${sw.bgClass}`} />
                  <span className={`w-4 h-4 rounded-full ${sw.primaryClass}`} />
                  <span className={`w-4 h-4 rounded-full ${sw.accentClass}`} />
                </div>
              </button>
            );
          })}
        </div>
      </Card>

      {/* Notification Toggles */}
      <Card className="p-4 space-y-3">
        <div className="flex items-center gap-2 text-primary">
          <Bell className="w-4 h-4 text-primary" />
          <h2 className="text-sm font-bold">Alerts &amp; Notifications</h2>
        </div>

        <label className="flex items-center justify-between gap-3 py-1 cursor-pointer">
          <div>
            <span className="block text-xs font-bold text-ink">Document &amp; Loan Status</span>
            <span className="block text-[11px] text-muted">
              Underwriting milestones and pre-approval updates
            </span>
          </div>
          <input
            type="checkbox"
            checked={pushNotificationsEnabled}
            onChange={(e) => setPushNotificationsEnabled(e.target.checked)}
            className="h-4 w-4 accent-primary"
          />
        </label>

        <label className="flex items-center justify-between gap-3 py-1 cursor-pointer border-t border-border pt-2.5">
          <div>
            <span className="block text-xs font-bold text-ink">Daily Wholesale Rate Alerts</span>
            <span className="block text-[11px] text-muted">
              Notify when 30-Yr benchmark drops 0.125%+
            </span>
          </div>
          <input
            type="checkbox"
            checked={rateAlertEnabled}
            onChange={(e) => setRateAlertEnabled(e.target.checked)}
            className="h-4 w-4 accent-primary"
          />
        </label>
      </Card>

      <Button variant="outline" fullWidth onClick={resetDemoData}>
        <RotateCcw className="w-4 h-4" />
        <span>Reset Demo Data</span>
      </Button>
    </div>
  );
};
