import React, { useState } from 'react';
import {
  Award,
  BookOpen,
  Bookmark,
  Calculator,
  Calendar,
  ChevronRight,
  FileCheck2,
  Headphones,
  Info,
  LogOut,
  MapPin,
  MessageSquare,
  Phone,
  Settings,
  ShieldCheck,
  Star,
  Trash2,
  TrendingUp,
} from 'lucide-react';
import { config } from '../config';
import { loanOfficers } from '../data/mockData';
import programsData from '../data/programs.json';
import { RouteId, useAppState } from '../hooks/useAppState';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Chip } from '../components/ui/Chip';

interface MenuRow {
  id: RouteId;
  label: string;
  sublabel?: string;
  icon: React.ComponentType<{ className?: string }>;
}

const RESOURCE_ROWS: MenuRow[] = [
  { id: 'quote', label: 'Get My Custom Rate Quote', sublabel: '60-sec · No SSN', icon: TrendingUp },
  { id: 'program-matcher', label: 'Help Me Choose Matcher', sublabel: 'Ranked fit by income', icon: FileCheck2 },
  { id: 'loan-limits', label: 'CA Loan Limits (58 Counties)', sublabel: '2027 FHFA caps', icon: MapPin },
  { id: 'rates', label: "Today's Wholesale Rates", sublabel: 'Daily benchmark', icon: TrendingUp },
  { id: 'offers', label: '$500 Guarantee & 1% Credit', sublabel: 'Borrower savings', icon: Award },
  { id: 'learn', label: 'Learning Center & Glossary', sublabel: 'Guides & 44+ terms', icon: BookOpen },
  { id: 'reviews', label: '430+ Verified Reviews', sublabel: '4.9★ Google · A+ BBB', icon: Star },
];

const PREF_ROWS: MenuRow[] = [
  { id: 'settings', label: 'Settings & App Theme', sublabel: 'Notifications & colors', icon: Settings },
  { id: 'about', label: 'About, NMLS & Legal', sublabel: `NMLS #${config.nmlsCompany} · DRE #${config.dreCompany}`, icon: Info },
];

export const AccountScreen: React.FC = () => {
  const {
    profile,
    updateProfile,
    savedScenarios,
    removeScenario,
    savedPrograms,
    toggleSavedProgram,
    submittedLeads,
    navigate,
    openSheet,
    showToast,
  } = useAppState();

  const [contactInput, setContactInput] = useState(profile.email);
  const [otpSent, setOtpSent] = useState(false);
  const [otpCode, setOtpCode] = useState('');
  const [editMode, setEditMode] = useState(false);
  const [nameDraft, setNameDraft] = useState(profile.name);
  const [phoneDraft, setPhoneDraft] = useState(profile.phone);

  const savedProgList = programsData.filter((p) => savedPrograms.includes(p.id));

  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactInput.trim()) {
      showToast('Enter an email or mobile number', 'warning');
      return;
    }
    setOtpSent(true);
    showToast('Demo 6-digit OTP sent! Enter 123456 to sign in.', 'info');
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (otpCode.trim().length !== 6) {
      showToast('Enter a 6-digit code (demo: 123456)', 'warning');
      return;
    }
    updateProfile({
      signedIn: true,
      email: contactInput.includes('@') ? contactInput : profile.email,
      phone: !contactInput.includes('@') ? contactInput : profile.phone,
    });
    setOtpSent(false);
    setOtpCode('');
    showToast('Signed in to Save Financial!', 'success');
  };

  return (
    <div className="px-4 pt-3 pb-6 space-y-5">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold text-primary">Account &amp; More</h1>
        <Chip tone="conforming">NMLS #{config.nmlsCompany}</Chip>
      </div>

      {/* Auth / Profile Card */}
      {!profile.signedIn ? (
        <Card className="p-4 space-y-3">
          <div className="flex items-center gap-2 text-primary">
            <ShieldCheck className="w-4 h-4 text-accentBright" />
            <h2 className="text-sm font-bold">Sign In With 6-Digit OTP</h2>
          </div>

          {!otpSent ? (
            <form onSubmit={handleSendOtp} className="space-y-2.5">
              <input
                type="text"
                value={contactInput}
                onChange={(e) => setContactInput(e.target.value)}
                placeholder="Email or mobile phone"
                aria-label="Email or phone for OTP sign-in"
                className="w-full h-11 px-3 rounded-lg border border-border bg-tint text-sm text-ink"
              />
              <Button type="submit" variant="primary" fullWidth>
                Send 6-Digit Code
              </Button>
            </form>
          ) : (
            <form onSubmit={handleVerifyOtp} className="space-y-2.5">
              <p className="text-xs text-muted">
                Enter the 6-digit code sent to <strong>{contactInput}</strong> (demo code:{' '}
                <code>123456</code>).
              </p>
              <input
                type="text"
                inputMode="numeric"
                maxLength={6}
                value={otpCode}
                onChange={(e) => setOtpCode(e.target.value.replace(/\D/g, ''))}
                placeholder="123456"
                aria-label="6-digit OTP code"
                className="w-full h-11 px-3 rounded-lg border border-border bg-tint text-center font-bold tracking-[0.35em] text-primary"
              />
              <div className="grid grid-cols-2 gap-2">
                <Button type="button" variant="outline" onClick={() => setOtpSent(false)}>
                  Change
                </Button>
                <Button type="submit" variant="primary">
                  Verify &amp; Sign In
                </Button>
              </div>
            </form>
          )}
        </Card>
      ) : (
        <Card className="p-4 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-full bg-primary text-onPrimary font-bold flex items-center justify-center">
                {profile.name.slice(0, 2).toUpperCase()}
              </div>
              <div>
                <h2 className="text-sm font-bold text-primary">{profile.name}</h2>
                <span className="text-xs text-muted">{profile.email}</span>
              </div>
            </div>
            <Chip tone="success">Verified</Chip>
          </div>

          {editMode ? (
            <div className="space-y-2 pt-2 border-t border-border">
              <input
                type="text"
                value={nameDraft}
                onChange={(e) => setNameDraft(e.target.value)}
                className="w-full h-10 px-3 rounded-lg border border-border bg-tint text-xs font-semibold"
              />
              <input
                type="tel"
                value={phoneDraft}
                onChange={(e) => setPhoneDraft(e.target.value)}
                className="w-full h-10 px-3 rounded-lg border border-border bg-tint text-xs font-semibold"
              />
              <Button
                variant="primary"
                size="sm"
                fullWidth
                onClick={() => {
                  updateProfile({ name: nameDraft, phone: phoneDraft });
                  setEditMode(false);
                  showToast('Profile saved', 'success');
                }}
              >
                Save Profile
              </Button>
            </div>
          ) : (
            <div className="flex gap-2 pt-1">
              <Button variant="outline" size="sm" onClick={() => setEditMode(true)}>
                Edit Profile
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  updateProfile({ signedIn: false });
                  showToast('Signed out', 'info');
                }}
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Sign Out</span>
              </Button>
            </div>
          )}
        </Card>
      )}

      {/* Contact & Loan Officers Section (Moved from Bottom Bar / Sidebar) */}
      <section className="space-y-2">
        <h2 className="text-[11px] font-bold uppercase tracking-wider text-muted px-1">
          Contact &amp; Loan Officers
        </h2>
        <Card className="p-3.5 space-y-3">
          <button
            type="button"
            onClick={() => navigate('contact')}
            className="w-full flex items-center justify-between gap-3 text-left min-h-[44px]"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 rounded-xl bg-primary text-onPrimary flex items-center justify-center shrink-0">
                <Headphones className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <span className="block text-sm font-bold text-primary">
                  Loan Officers &amp; CA Offices
                </span>
                <span className="block text-[11px] text-muted truncate">
                  {loanOfficers.map((lo) => lo.name).join(' · ')} · Newport Beach &amp; MDR
                </span>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-muted shrink-0" />
          </button>

          <div className="grid grid-cols-3 gap-2 pt-2 border-t border-border">
            <a
              href={config.primaryPhoneHref}
              className="min-h-[40px] rounded-lg bg-tint hover:bg-primarySoft text-primary text-xs font-bold flex items-center justify-center gap-1.5"
            >
              <Phone className="w-3.5 h-3.5 text-accentBright" />
              <span>Call</span>
            </a>
            <button
              type="button"
              onClick={() => navigate('chat')}
              className="min-h-[40px] rounded-lg bg-successSoft text-success text-xs font-bold flex items-center justify-center gap-1.5"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>Chat</span>
            </button>
            <button
              type="button"
              onClick={() => openSheet({ type: 'consult-booking' })}
              className="min-h-[40px] rounded-lg bg-accentSoft text-warning text-xs font-bold flex items-center justify-center gap-1.5"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Book</span>
            </button>
          </div>
        </Card>
      </section>

      {/* Important Sections Moved from Sidebar */}
      <section className="space-y-2">
        <h2 className="text-[11px] font-bold uppercase tracking-wider text-muted px-1">
          Mortgage Tools &amp; Resources
        </h2>
        <Card className="divide-y divide-border overflow-hidden">
          {RESOURCE_ROWS.map((row) => {
            const Icon = row.icon;
            return (
              <button
                key={row.id}
                type="button"
                onClick={() => navigate(row.id)}
                className="w-full min-h-[52px] px-3.5 py-2.5 flex items-center justify-between gap-3 text-left hover:bg-tint active:bg-primarySoft transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-8 h-8 rounded-lg bg-tint text-primary flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <span className="block text-xs font-bold text-ink truncate">{row.label}</span>
                    {row.sublabel && (
                      <span className="block text-[10px] text-muted truncate">{row.sublabel}</span>
                    )}
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-muted shrink-0" />
              </button>
            );
          })}
        </Card>
      </section>

      {/* Submitted Quotes */}
      {submittedLeads.length > 0 && (
        <section className="space-y-2">
          <h2 className="text-[11px] font-bold uppercase tracking-wider text-muted px-1">
            Recent Rate Requests ({submittedLeads.length})
          </h2>
          {submittedLeads.map((lead) => (
            <Card key={lead.response.referenceId} className="p-3.5 space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-primary">
                  #{lead.response.referenceId} · {lead.payload.goal.toUpperCase()}
                </span>
                <Chip tone="success">Active</Chip>
              </div>
              <p className="text-[11px] text-muted">
                {lead.payload.cityOrZip} · Assigned to {lead.response.assignedOfficerName}
              </p>
            </Card>
          ))}
        </section>
      )}

      {/* Saved Calculator Scenarios */}
      <section className="space-y-2">
        <div className="flex items-center justify-between px-1">
          <h2 className="text-[11px] font-bold uppercase tracking-wider text-muted">
            Saved Scenarios ({savedScenarios.length})
          </h2>
          <button
            type="button"
            onClick={() => navigate('calculator')}
            className="text-xs font-bold text-accentBright"
          >
            + New
          </button>
        </div>
        {savedScenarios.length === 0 ? (
          <Card className="p-4 text-center text-xs text-muted">
            No saved scenarios yet. Save any calculation from the Calculator tab.
          </Card>
        ) : (
          savedScenarios.map((scn) => (
            <Card key={scn.id} className="p-3.5 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-9 h-9 rounded-lg bg-tint text-primary flex items-center justify-center shrink-0">
                  <Calculator className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <span className="block text-xs font-bold text-primary truncate">
                    {scn.title}
                  </span>
                  <span className="block text-[11px] text-muted truncate">{scn.summary}</span>
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <span className="text-xs font-bold text-accentBright tabular-nums">
                  {scn.monthlyEstimate}
                </span>
                <button
                  type="button"
                  onClick={() => removeScenario(scn.id)}
                  aria-label="Delete saved scenario"
                  className="p-1.5 rounded-lg text-muted hover:text-danger"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </Card>
          ))
        )}
      </section>

      {/* Saved Programs */}
      {savedProgList.length > 0 && (
        <section className="space-y-2">
          <h2 className="text-[11px] font-bold uppercase tracking-wider text-muted px-1">
            Saved Programs ({savedProgList.length})
          </h2>
          {savedProgList.map((prog) => (
            <Card key={prog.id} className="p-3.5 flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => navigate('program-detail', { programId: prog.id })}
                className="text-left min-w-0 flex-1"
              >
                <span className="block text-xs font-bold text-primary truncate">{prog.name}</span>
                <span className="block text-[11px] text-muted">{prog.minDownLabel}</span>
              </button>
              <button
                type="button"
                onClick={() => toggleSavedProgram(prog.id)}
                aria-label={`Unsave ${prog.name}`}
                className="p-2 rounded-lg text-accentBright"
              >
                <Bookmark className="w-4 h-4 fill-current" />
              </button>
            </Card>
          ))}
        </section>
      )}

      {/* Settings & Compliance */}
      <section className="space-y-2">
        <h2 className="text-[11px] font-bold uppercase tracking-wider text-muted px-1">
          App Settings &amp; Legal
        </h2>
        <Card className="divide-y divide-border overflow-hidden">
          {PREF_ROWS.map((row) => {
            const Icon = row.icon;
            return (
              <button
                key={row.id}
                type="button"
                onClick={() => navigate(row.id)}
                className="w-full min-h-[52px] px-3.5 py-2.5 flex items-center justify-between gap-3 text-left hover:bg-tint active:bg-primarySoft transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-8 h-8 rounded-lg bg-tint text-primary flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <span className="block text-xs font-bold text-ink truncate">{row.label}</span>
                    {row.sublabel && (
                      <span className="block text-[10px] text-muted truncate">{row.sublabel}</span>
                    )}
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-muted shrink-0" />
              </button>
            );
          })}
        </Card>
      </section>
    </div>
  );
};
