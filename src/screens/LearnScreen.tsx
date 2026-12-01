import React, { useMemo, useState } from 'react';
import { ArrowRight, BookOpen, ChevronDown, PlayCircle, Search } from 'lucide-react';
import { faqItems, glossaryTerms, guideArticles, videoLibrary } from '../data/learning';
import { useAppState } from '../hooks/useAppState';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Chip } from '../components/ui/Chip';

type LearnTab = 'Guides' | 'Insights' | 'Glossary' | 'FAQ' | 'Videos';
const LEARN_TABS: LearnTab[] = ['Guides', 'Insights', 'Glossary', 'FAQ', 'Videos'];

export const LearnScreen: React.FC = () => {
  const { routeParams, navigate } = useAppState();
  const [activeTab, setActiveTab] = useState<LearnTab>(routeParams.learnTab ?? 'Guides');
  const [selectedArticleId, setSelectedArticleId] = useState<string | null>(null);
  const [query, setQuery] = useState('');
  const [selectedLetter, setSelectedLetter] = useState<string>('ALL');
  const [openFaqId, setOpenFaqId] = useState<string | null>(faqItems[0].id);

  const selectedArticle = guideArticles.find((a) => a.id === selectedArticleId) ?? null;

  const filteredArticles = useMemo(() => {
    const q = query.trim().toLowerCase();
    return guideArticles.filter(
      (a) =>
        a.category === (activeTab === 'Insights' ? 'Insights' : 'Guides') &&
        (!q || a.title.toLowerCase().includes(q) || a.summary.toLowerCase().includes(q))
    );
  }, [activeTab, query]);

  const letters = useMemo(() => {
    const set = new Set(glossaryTerms.map((t) => t.term[0].toUpperCase()));
    return ['ALL', ...Array.from(set).sort()];
  }, []);

  const filteredGlossary = useMemo(() => {
    const q = query.trim().toLowerCase();
    return glossaryTerms.filter((t) => {
      const matchLetter =
        selectedLetter === 'ALL' || t.term[0].toUpperCase() === selectedLetter;
      const matchQ =
        !q || t.term.toLowerCase().includes(q) || t.definition.toLowerCase().includes(q);
      return matchLetter && matchQ;
    });
  }, [query, selectedLetter]);

  const filteredFaqs = useMemo(() => {
    const q = query.trim().toLowerCase();
    return faqItems.filter(
      (f) => !q || f.question.toLowerCase().includes(q) || f.answer.toLowerCase().includes(q)
    );
  }, [query]);

  if (selectedArticle) {
    return (
      <div className="px-4 pt-3 pb-6 space-y-4">
        <button
          type="button"
          onClick={() => setSelectedArticleId(null)}
          className="text-xs font-bold text-primary hover:underline min-h-[36px]"
        >
          ← Back to {selectedArticle.category}
        </button>

        <Card className="p-4 sm:p-5 space-y-4">
          <div className="flex items-center justify-between">
            <Chip tone="conforming">{selectedArticle.category}</Chip>
            <span className="text-[11px] font-semibold text-muted">
              {selectedArticle.readTime}
            </span>
          </div>

          <h1 className="font-serif text-2xl font-bold text-primary leading-tight">
            {selectedArticle.title}
          </h1>
          <p className="text-xs text-muted leading-relaxed">{selectedArticle.summary}</p>

          <div className="space-y-4 pt-2 border-t border-border">
            {selectedArticle.sections.map((sec) => (
              <div key={sec.heading} className="space-y-1">
                <h2 className="text-sm font-bold text-primary">{sec.heading}</h2>
                <p className="text-xs text-ink leading-relaxed">{sec.body}</p>
              </div>
            ))}
          </div>

          <Button
            variant="primary"
            fullWidth
            onClick={() => navigate(selectedArticle.ctaRoute)}
          >
            <span>{selectedArticle.ctaLabel}</span>
            <ArrowRight className="w-4 h-4" />
          </Button>
        </Card>
      </div>
    );
  }

  return (
    <div className="px-4 pt-3 pb-6 space-y-4">
      <h1 className="font-serif text-[26px] font-bold text-primary leading-tight">
        California{' '}
        <span className="italic font-semibold text-accentBright">Learning Center</span>
      </h1>

      {/* Tabs */}
      <div role="tablist" className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5">
        {LEARN_TABS.map((tab) => (
          <button
            key={tab}
            type="button"
            role="tab"
            aria-selected={activeTab === tab}
            onClick={() => {
              setActiveTab(tab);
              setQuery('');
            }}
            className={`shrink-0 min-h-[38px] px-3.5 py-1.5 rounded-full text-xs font-semibold ${
              activeTab === tab
                ? 'bg-primary text-onPrimary'
                : 'bg-tint text-muted hover:text-primary'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Search */}
      {activeTab !== 'Videos' && (
        <div className="relative">
          <Search className="w-4 h-4 text-muted absolute left-3 top-3.5" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={`Search ${activeTab.toLowerCase()}...`}
            aria-label={`Search ${activeTab}`}
            className="w-full h-11 pl-9 pr-3 rounded-xl border border-border bg-surface text-sm text-ink focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>
      )}

      {/* Guides & Insights */}
      {(activeTab === 'Guides' || activeTab === 'Insights') && (
        <div className="space-y-3">
          {filteredArticles.map((art) => (
            <Card
              key={art.id}
              onClick={() => setSelectedArticleId(art.id)}
              className="p-4 space-y-2"
            >
              <div className="flex items-center justify-between">
                <Chip tone="conforming">{art.category}</Chip>
                <span className="text-[11px] font-medium text-muted">{art.readTime}</span>
              </div>
              <h2 className="text-base font-bold text-primary">{art.title}</h2>
              <p className="text-xs text-muted leading-relaxed">{art.summary}</p>
              <span className="inline-flex items-center gap-1 text-xs font-bold text-accentBright">
                <BookOpen className="w-3.5 h-3.5" />
                <span>Read article</span>
              </span>
            </Card>
          ))}
        </div>
      )}

      {/* A-Z Glossary (42+ terms) */}
      {activeTab === 'Glossary' && (
        <div className="space-y-3">
          <div className="sticky top-0 z-10 bg-bg py-1 flex items-center gap-1 overflow-x-auto no-scrollbar">
            {letters.map((l) => (
              <button
                key={l}
                type="button"
                onClick={() => setSelectedLetter(l)}
                className={`shrink-0 min-w-[30px] h-8 px-2 rounded-lg text-[11px] font-bold ${
                  selectedLetter === l
                    ? 'bg-accent text-onAccent'
                    : 'bg-tint text-primary hover:bg-primarySoft'
                }`}
              >
                {l}
              </button>
            ))}
          </div>

          <p className="text-[11px] text-muted font-semibold">
            Showing {filteredGlossary.length} of {glossaryTerms.length} mortgage terms
          </p>

          <div className="space-y-2">
            {filteredGlossary.map((item) => (
              <Card key={item.term} className="p-3.5 space-y-1">
                <h2 className="text-xs font-bold text-primary">{item.term}</h2>
                <p className="text-xs text-muted leading-relaxed">{item.definition}</p>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* FAQ Accordion */}
      {activeTab === 'FAQ' && (
        <Card className="divide-y divide-border px-4">
          {filteredFaqs.map((faq) => {
            const open = openFaqId === faq.id;
            return (
              <div key={faq.id} className="py-3">
                <button
                  type="button"
                  aria-expanded={open}
                  onClick={() => setOpenFaqId(open ? null : faq.id)}
                  className="w-full flex items-center justify-between gap-2 text-left text-xs font-bold text-primary min-h-[36px]"
                >
                  <span>{faq.question}</span>
                  <ChevronDown
                    className={`w-4 h-4 shrink-0 transition-transform ${
                      open ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {open && (
                  <p className="text-xs text-muted leading-relaxed pt-2">{faq.answer}</p>
                )}
              </div>
            );
          })}
        </Card>
      )}

      {/* Videos */}
      {activeTab === 'Videos' && (
        <div className="space-y-3">
          {videoLibrary.map((vid) => (
            <Card key={vid.id} className="p-4 flex items-start gap-3">
              <div className="w-16 h-16 rounded-xl bg-primary text-onPrimary flex flex-col items-center justify-center shrink-0">
                <PlayCircle className="w-6 h-6 text-accentBright" />
                <span className="text-[10px] font-bold mt-0.5 tabular-nums">{vid.duration}</span>
              </div>
              <div className="space-y-1 min-w-0">
                <Chip tone="government">{vid.topic}</Chip>
                <h2 className="text-sm font-bold text-primary leading-snug">{vid.title}</h2>
                <p className="text-[11px] text-muted">{vid.summary}</p>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};
