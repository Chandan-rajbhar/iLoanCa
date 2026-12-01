import React from 'react';
import {
  Calendar,
  ExternalLink,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
} from 'lucide-react';
import { config } from '../config';
import { loanOfficers } from '../data/mockData';
import { useAppState } from '../hooks/useAppState';
import { getOfficeOpenStatus } from '../lib/services';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Chip } from '../components/ui/Chip';

export const ContactScreen: React.FC = () => {
  const { openSheet, navigate } = useAppState();
  const officeStatus = getOfficeOpenStatus();

  return (
    <div className="px-4 pt-3 pb-6 space-y-5">
      <h1 className="font-serif text-[26px] font-bold text-primary leading-tight">
        Speak Directly With a{' '}
        <span className="italic font-semibold text-accentBright">Licensed Broker</span>
      </h1>

      {/* Quick Direct Actions */}
      <div className="grid grid-cols-3 gap-2">
        <a
          href={config.primaryPhoneHref}
          className="min-h-[46px] rounded-xl bg-primary text-onPrimary text-xs font-bold flex items-center justify-center gap-1.5 shadow-card"
        >
          <Phone className="w-4 h-4 text-accentBright" />
          <span>Call</span>
        </a>
        <a
          href={config.primarySmsHref}
          className="min-h-[46px] rounded-xl bg-accent text-onAccent text-xs font-bold flex items-center justify-center gap-1.5 shadow-card"
        >
          <MessageSquare className="w-4 h-4" />
          <span>Text</span>
        </a>
        <button
          type="button"
          onClick={() => openSheet({ type: 'consult-booking' })}
          className="min-h-[46px] rounded-xl border border-primary bg-surface text-primary text-xs font-bold flex items-center justify-center gap-1.5 hover:bg-primarySoft"
        >
          <Calendar className="w-4 h-4" />
          <span>Consult</span>
        </button>
      </div>

      {/* Loan Officers */}
      <section className="space-y-3">
        <h2 className="font-serif text-xl font-bold text-primary">Your Loan Officers</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {loanOfficers.map((lo) => (
            <Card key={lo.id} accentStrip="conforming" className="p-4 space-y-3">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-12 h-12 rounded-full bg-primary text-onPrimary font-serif font-bold text-base flex items-center justify-center shrink-0">
                    {lo.initials}
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-sm font-bold text-primary truncate">{lo.name}</h3>
                    <p className="text-[11px] text-muted truncate">{lo.title}</p>
                    <Chip tone="conforming" className="mt-1">
                      NMLS #{lo.nmls}
                    </Chip>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => openSheet({ type: 'loan-officer', officer: lo })}
                  className="text-xs font-bold text-accentBright hover:underline shrink-0 min-h-[36px] px-1"
                >
                  Bio
                </button>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {lo.specialties.map((s) => (
                  <span
                    key={s}
                    className="rounded-full bg-tint border border-border px-2.5 py-0.5 text-[10px] font-semibold text-ink"
                  >
                    {s}
                  </span>
                ))}
              </div>

              <div className="grid grid-cols-3 gap-1.5 pt-1">
                <a
                  href={lo.phoneHref}
                  className="min-h-[40px] rounded-lg bg-tint hover:bg-primarySoft text-primary text-xs font-bold flex items-center justify-center gap-1"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>Call</span>
                </a>
                <a
                  href={`mailto:${lo.email}`}
                  className="min-h-[40px] rounded-lg bg-tint hover:bg-primarySoft text-primary text-xs font-bold flex items-center justify-center gap-1"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>Email</span>
                </a>
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => openSheet({ type: 'consult-booking', officer: lo })}
                >
                  Book
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* In-App Chat Card */}
      <Card tinted className="p-4 flex items-center justify-between gap-3">
        <div className="min-w-0">
          <span className="block text-sm font-bold text-primary">In-App Live Broker Chat</span>
          <span className="block text-xs text-muted">
            Ask a quick guideline or rate question directly in the app.
          </span>
        </div>
        <Button variant="success" size="sm" onClick={() => navigate('chat')}>
          Open Chat
        </Button>
      </Card>

      {/* California Offices with Live Pacific Time Open/Closed Status */}
      <section className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h2 className="font-serif text-xl font-bold text-primary">California Offices</h2>
          <Chip tone={officeStatus.isOpen ? 'success' : 'neutral'}>
            {officeStatus.label}
          </Chip>
        </div>

        <p className="text-[11px] text-muted">
          Local time: {officeStatus.pacificTimeLabel} · Mon–Fri 9–5, Sat 10–2, Sun Closed
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {config.offices.map((office) => (
            <Card key={office.id} className="p-4 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-sm font-bold text-primary">{office.name}</h3>
                <Chip tone="conforming">{office.badge}</Chip>
              </div>
              <div className="text-xs text-ink space-y-0.5">
                <p>{office.addressLine1}</p>
                <p>{office.addressLine2}</p>
              </div>
              <div className="text-[11px] text-muted space-y-0.5 pt-1 border-t border-border">
                <p>Mon–Fri: {office.hours.monFri}</p>
                <p>Sat: {office.hours.sat} · Sun: {office.hours.sun}</p>
              </div>
              <div className="grid grid-cols-2 gap-2 pt-1">
                <a
                  href={office.phoneHref}
                  className="min-h-[40px] rounded-lg border border-border bg-tint text-primary text-xs font-bold flex items-center justify-center gap-1.5"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>{office.phoneDisplay}</span>
                </a>
                <a
                  href={office.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[40px] rounded-lg border border-primary bg-surface text-primary text-xs font-bold flex items-center justify-center gap-1.5 hover:bg-primarySoft"
                >
                  <MapPin className="w-3.5 h-3.5 text-accentBright" />
                  <span>Open in Maps</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
};
