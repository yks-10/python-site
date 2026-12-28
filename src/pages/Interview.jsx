import { QUESTIONS } from '../data/questions';
import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Footer from '../components/Layout/Footer';
import { useSEO } from '../hooks/useSEO';

const CATEGORIES = [
  { id: 'all', label: 'All', color: '#9ca3af' },
  { id: 'basics', label: 'Basics', color: '#22c55e' },
  { id: 'oop', label: 'OOP', color: '#3b82f6' },
  { id: 'data-structures', label: 'Data Structures', color: '#facc15' },
  { id: 'advanced', label: 'Advanced', color: '#a855f7' },
  { id: 'concurrency', label: 'Concurrency', color: '#f97316' },
  { id: 'practical', label: 'Practical', color: '#06b6d4' },
];

const DIFFICULTY = {
  easy: { label: 'Easy', color: '#22c55e', bg: 'rgba(34,197,94,0.1)', border: 'rgba(34,197,94,0.3)' },
  medium: { label: 'Medium', color: '#facc15', bg: 'rgba(250,204,21,0.1)', border: 'rgba(250,204,21,0.3)' },
  hard: { label: 'Hard', color: '#ef4444', bg: 'rgba(239,68,68,0.1)', border: 'rgba(239,68,68,0.3)' },
};

function CodeBlock({ code }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code.trim());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="rounded-lg overflow-hidden mt-3" style={{ background: '#0d1117', border: '1px solid #2a3040' }}>
      <div className="flex items-center justify-between px-3 py-1.5" style={{ background: '#161b27', borderBottom: '1px solid #2a3040' }}>
        <div className="flex gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-[#ef4444] opacity-60" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#facc15] opacity-60" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#22c55e] opacity-60" />
        </div>
        <button
          onClick={handleCopy}
          className="font-mono text-xs px-2 py-0.5 rounded transition-all"
          style={{
            background: copied ? 'rgba(34,197,94,0.1)' : 'rgba(42,48,64,0.6)',
            color: copied ? '#22c55e' : '#6b7280',
            border: `1px solid ${copied ? 'rgba(34,197,94,0.3)' : '#2a3040'}`,
          }}
        >
          {copied ? '✓ Copied' : 'Copy'}
        </button>
      </div>
      <pre className="p-4 overflow-x-auto font-mono text-xs leading-relaxed" style={{ color: '#e8eaf0' }}>
        {code.trim()}
      </pre>
    </div>
  );
}

function QuestionCard({ q, index }) {
  const [open, setOpen] = useState(false);
  const diff = DIFFICULTY[q.difficulty];
  const cat = CATEGORIES.find(c => c.id === q.category);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.04 }}
      className="rounded-xl overflow-hidden border transition-colors duration-150"
      style={{ background: '#1a1f2e', borderColor: open ? '#3a4155' : '#2a3040' }}
    >
      <button
        onClick={() => setOpen(v => !v)}
        className="w-full text-left px-5 py-4 flex items-start gap-3"
      >
        <span
          className="font-mono text-xs font-bold w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5"
          style={{ background: 'rgba(59,130,246,0.1)', color: '#60a5fa', border: '1px solid rgba(59,130,246,0.2)' }}
        >
          {q.id}
        </span>
        <div className="flex-1 min-w-0">
          <p className="font-mono text-sm text-[#e8eaf0] leading-snug">{q.question}</p>
          <div className="flex items-center gap-2 mt-2 flex-wrap">
            <span
              className="font-mono text-xs px-2 py-0.5 rounded-full"
              style={{ background: diff.bg, color: diff.color, border: `1px solid ${diff.border}` }}
            >
              {diff.label}
            </span>
            <span
              className="font-mono text-xs px-2 py-0.5 rounded-full"
              style={{ background: `${cat?.color}15`, color: cat?.color, border: `1px solid ${cat?.color}40` }}
            >
              {cat?.label}
            </span>
          </div>
        </div>
        <motion.span
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          className="text-[#6b7280] flex-shrink-0 mt-1"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M6 9l6 6 6-6" />
          </svg>
        </motion.span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            style={{ overflow: 'hidden' }}
          >
            <div className="px-5 pb-5 border-t border-[#2a3040] pt-4">
              <pre
                className="font-mono text-xs leading-relaxed whitespace-pre-wrap"
                style={{ color: '#9ca3af' }}
              >
                {q.answer}
              </pre>
              {q.code && <CodeBlock code={q.code} />}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function Interview() {
  useSEO({
    title: 'Python Interview Questions — Basics to Advanced',
    description: 'Top Python interview questions and answers for freshers and experienced developers. Covers OOP, data structures, generators, async, GIL, metaclasses, and more.',
    path: '/interview',
    keywords: [
      'Python interview questions', 'Python interview questions and answers',
      'Python coding interview', 'Python interview prep',
      'Python OOP interview', 'Python advanced interview questions',
    ],
  });

  const [activeCategory, setActiveCategory] = useState('all');
  const [activeDifficulty, setActiveDifficulty] = useState('all');
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    return QUESTIONS.filter(q => {
      if (activeCategory !== 'all' && q.category !== activeCategory) return false;
      if (activeDifficulty !== 'all' && q.difficulty !== activeDifficulty) return false;
      if (search) {
        const s = search.toLowerCase();
        return q.question.toLowerCase().includes(s) || q.answer.toLowerCase().includes(s);
      }
      return true;
    });
  }, [activeCategory, activeDifficulty, search]);

  const counts = useMemo(() => {
    const c = { easy: 0, medium: 0, hard: 0 };
    filtered.forEach(q => c[q.difficulty]++);
    return c;
  }, [filtered]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="min-h-screen pt-14"
      style={{ background: '#0f1117' }}
    >
      {/* Hero */}
      <div
        className="border-b border-[#2a3040] py-12"
        style={{ background: 'linear-gradient(180deg, #161b27 0%, #0f1117 100%)' }}
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 font-mono text-xs px-3 py-1.5 rounded-full mb-4"
            style={{ background: 'rgba(168,85,247,0.1)', border: '1px solid rgba(168,85,247,0.3)', color: '#c084fc' }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#a855f7] animate-pulse" />
            {QUESTIONS.length} Questions · Freshers to Senior
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="font-mono font-bold text-3xl sm:text-4xl text-[#e8eaf0] mb-3"
          >
            Python Interview Questions
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-mono text-sm text-[#6b7280] max-w-xl mx-auto"
          >
            Curated questions covering basics, OOP, data structures, advanced topics, concurrency, and real-world practices. Click any question to reveal the answer.
          </motion.p>

          {/* Stat pills */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.15 }}
            className="flex items-center justify-center gap-3 mt-6 flex-wrap"
          >
            {Object.entries(DIFFICULTY).map(([key, d]) => (
              <div
                key={key}
                className="font-mono text-xs px-3 py-1 rounded-full"
                style={{ background: d.bg, color: d.color, border: `1px solid ${d.border}` }}
              >
                {QUESTIONS.filter(q => q.difficulty === key).length} {d.label}
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Filters */}
      <div className="sticky top-14 z-20 border-b border-[#2a3040]" style={{ background: 'rgba(15,17,23,0.95)', backdropFilter: 'blur(12px)' }}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-3 flex flex-col sm:flex-row gap-3">
          {/* Search */}
          <div className="relative flex-1">
            <svg className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6b7280]" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8" /><path d="M21 21l-4.35-4.35" />
            </svg>
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search questions..."
              className="w-full font-mono text-sm pl-8 pr-3 py-2 rounded-lg outline-none transition-colors"
              style={{ background: '#1a1f2e', color: '#e8eaf0', border: '1px solid #2a3040' }}
            />
          </div>

          {/* Difficulty filter */}
          <div className="flex flex-wrap gap-1.5">
            <button
              onClick={() => setActiveDifficulty('all')}
              className="font-mono text-xs px-3 py-2 rounded-lg transition-all min-h-[36px]"
              style={{
                background: activeDifficulty === 'all' ? 'rgba(59,130,246,0.15)' : '#1a1f2e',
                color: activeDifficulty === 'all' ? '#60a5fa' : '#6b7280',
                border: `1px solid ${activeDifficulty === 'all' ? 'rgba(59,130,246,0.4)' : '#2a3040'}`,
              }}
            >
              All
            </button>
            {Object.entries(DIFFICULTY).map(([key, d]) => (
              <button
                key={key}
                onClick={() => setActiveDifficulty(key)}
                className="font-mono text-xs px-3 py-2 rounded-lg transition-all min-h-[36px]"
                style={{
                  background: activeDifficulty === key ? d.bg : '#1a1f2e',
                  color: activeDifficulty === key ? d.color : '#6b7280',
                  border: `1px solid ${activeDifficulty === key ? d.border : '#2a3040'}`,
                }}
              >
                {d.label}
              </button>
            ))}
          </div>
        </div>

        {/* Category tabs — right fade hints at horizontal scroll on mobile */}
        <div className="relative max-w-4xl mx-auto">
          <div className="px-4 sm:px-6 pb-3 flex gap-1.5 overflow-x-auto scrollbar-hide" style={{ WebkitOverflowScrolling: 'touch' }}>
          {CATEGORIES.map(cat => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className="font-mono text-xs px-3 py-2 rounded-lg whitespace-nowrap transition-all min-h-[36px]"
              style={{
                background: activeCategory === cat.id ? `${cat.color}18` : '#1a1f2e',
                color: activeCategory === cat.id ? cat.color : '#6b7280',
                border: `1px solid ${activeCategory === cat.id ? `${cat.color}50` : '#2a3040'}`,
              }}
            >
              {cat.label}
              {cat.id !== 'all' && (
                <span className="ml-1.5 opacity-60">
                  {QUESTIONS.filter(q => q.category === cat.id).length}
                </span>
              )}
            </button>
          ))}
          </div>
          {/* Scroll-right fade affordance */}
          <div
            className="pointer-events-none absolute right-0 top-0 bottom-0 w-8 sm:hidden"
            style={{ background: 'linear-gradient(to right, transparent, rgba(15,17,23,0.95))' }}
          />
        </div>
      </div>

      {/* Questions list */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
        {filtered.length === 0 ? (
          <div className="text-center py-20">
            <div className="font-mono text-4xl mb-3">🔍</div>
            <p className="font-mono text-sm text-[#6b7280]">No questions match your filters.</p>
            <button
              onClick={() => { setSearch(''); setActiveCategory('all'); setActiveDifficulty('all'); }}
              className="mt-4 font-mono text-xs text-[#3b82f6] hover:underline"
            >
              Clear filters
            </button>
          </div>
        ) : (
          <>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <p className="font-mono text-xs text-[#6b7280]">
                {filtered.length} question{filtered.length !== 1 ? 's' : ''}
                {search && ` matching "${search}"`}
              </p>
              <div className="flex flex-wrap gap-2">
                {counts.easy > 0 && <span className="font-mono text-xs text-[#22c55e]">{counts.easy} easy</span>}
                {counts.medium > 0 && <span className="font-mono text-xs text-[#facc15]">{counts.medium} medium</span>}
                {counts.hard > 0 && <span className="font-mono text-xs text-[#ef4444]">{counts.hard} hard</span>}
              </div>
            </div>
            <div className="space-y-3">
              {filtered.map((q, i) => (
                <QuestionCard key={q.id} q={q} index={i} />
              ))}
            </div>
          </>
        )}
      </div>

      <Footer />
    </motion.div>
  );
}
