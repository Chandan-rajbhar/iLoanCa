import React, { useState } from 'react';
import { Paperclip, Phone, Send } from 'lucide-react';
import { config } from '../config';
import { loanOfficers } from '../data/mockData';
import { useAppState } from '../hooks/useAppState';
import { Chip } from '../components/ui/Chip';

const QUICK_REPLIES = [
  '12-mo Bank Statement rates?',
  'DSCR investor guidelines?',
  'Standalone HELOC up to 90%?',
  'Can you beat my locked LE?',
];

export const ChatScreen: React.FC = () => {
  const { chatMessages, sendChatMessage, isAdvisorTyping, openSheet } = useAppState();
  const [draft, setDraft] = useState('');
  const officer = loanOfficers[0];

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft.trim()) return;
    sendChatMessage(draft);
    setDraft('');
  };

  return (
    <div className="flex flex-col h-full min-h-[540px] px-4 pt-3 pb-4 gap-3">
      {/* Contact Header Card */}
      <div className="rounded-2xl border border-border bg-surface p-3 shadow-card flex items-center justify-between gap-2 shrink-0">
        <button
          type="button"
          onClick={() => openSheet({ type: 'loan-officer', officer })}
          className="flex items-center gap-2.5 text-left min-w-0"
        >
          <div className="relative w-10 h-10 rounded-full bg-primary text-onPrimary font-serif font-bold text-xs flex items-center justify-center shrink-0">
            {officer.initials}
            <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-success ring-2 ring-surface" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <span className="text-xs font-bold text-primary truncate">{officer.name}</span>
              <Chip tone="conforming">NMLS #{officer.nmls}</Chip>
            </div>
            <span className="block text-[11px] text-success font-medium">
              Online · {officer.responseTime}
            </span>
          </div>
        </button>

        <a
          href={config.primaryPhoneHref}
          aria-label="Call loan officer"
          className="min-w-[40px] min-h-[40px] rounded-xl bg-tint text-primary flex items-center justify-center hover:bg-primarySoft shrink-0"
        >
          <Phone className="w-4 h-4" />
        </a>
      </div>

      {/* Messages Thread */}
      <div className="flex-1 min-h-[260px] overflow-y-auto space-y-2.5 rounded-2xl border border-border bg-section p-3">
        {chatMessages.map((msg) => {
          const isUser = msg.sender === 'user';
          return (
            <div
              key={msg.id}
              className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
            >
              <span className="text-[10px] font-semibold text-muted mb-0.5 px-1">
                {msg.authorName} · {msg.timestamp}
              </span>
              <div
                className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed shadow-sm ${
                  isUser
                    ? 'bg-primary text-onPrimary rounded-br-sm'
                    : 'bg-surface text-ink border border-border rounded-bl-sm'
                }`}
              >
                {msg.attachmentName && (
                  <span className="block text-[10px] font-bold underline mb-1">
                    Attached: {msg.attachmentName}
                  </span>
                )}
                {msg.text}
              </div>
            </div>
          );
        })}

        {isAdvisorTyping && (
          <div className="flex items-center gap-1.5 text-[11px] text-muted px-2 py-1">
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-bounce" />
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-bounce" />
            <span>{officer.name} is typing...</span>
          </div>
        )}
      </div>

      {/* Quick Reply Chips */}
      <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar shrink-0">
        {QUICK_REPLIES.map((chip) => (
          <button
            key={chip}
            type="button"
            onClick={() => sendChatMessage(chip)}
            className="shrink-0 rounded-full border border-border bg-surface hover:bg-tint px-3 py-1.5 text-[11px] font-semibold text-primary"
          >
            {chip}
          </button>
        ))}
      </div>

      {/* Composer */}
      <form onSubmit={handleSend} className="flex items-center gap-2 shrink-0">
        <label
          className="min-w-[42px] min-h-[42px] rounded-xl border border-border bg-surface hover:bg-tint flex items-center justify-center text-primary cursor-pointer shrink-0"
          title="Attach document"
        >
          <Paperclip className="w-4 h-4" />
          <input
            type="file"
            className="sr-only"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) sendChatMessage(`Shared ${f.name} for review`, f.name);
            }}
          />
        </label>
        <input
          type="text"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Ask Mike Basti about rates or guidelines..."
          aria-label="Message text"
          className="flex-1 h-11 px-3.5 rounded-xl border border-border bg-surface text-sm text-ink focus:outline-none focus:ring-2 focus:ring-primary"
        />
        <button
          type="submit"
          aria-label="Send message"
          className="min-w-[44px] min-h-[44px] rounded-xl bg-accent hover:bg-accentHover text-onAccent flex items-center justify-center shadow-card shrink-0"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
};
