import { motion } from 'framer-motion';
import TarotCard from './TarotCard';
import ShareButtons from './ShareButtons';
import { Sparkles } from 'lucide-react';

function renderMarkdownLite(md) {
  if (!md) return null;
  const blocks = md.split(/\n{2,}/);
  return blocks.map((block, i) => {
    const trimmed = block.trim();
    if (!trimmed) return null;

    if (trimmed.startsWith('### ')) {
      return (
        <h3 key={i} className="text-lg font-serif text-amber-200 mt-4 mb-2">
          {inlineFormat(trimmed.slice(4))}
        </h3>
      );
    }
    if (trimmed.startsWith('## ')) {
      return (
        <h2 key={i} className="text-xl sm:text-2xl font-serif text-fuchsia-200 mt-6 mb-3 flex items-center gap-2">
          {inlineFormat(trimmed.slice(3))}
        </h2>
      );
    }
    if (trimmed.startsWith('# ')) {
      return (
        <h1 key={i} className="text-2xl font-serif text-amber-100 mt-4 mb-3">
          {inlineFormat(trimmed.slice(2))}
        </h1>
      );
    }
    if (trimmed.split('\n').every((l) => l.trim().startsWith('- ') || l.trim().startsWith('* ') || !l.trim())) {
      const items = trimmed
        .split('\n')
        .map((l) => l.replace(/^[-*]\s+/, '').trim())
        .filter(Boolean);
      return (
        <ul key={i} className="list-none space-y-2 my-3 pl-1">
          {items.map((item, j) => (
            <li key={j} className="flex gap-2 text-purple-100/90 leading-relaxed">
              <span className="text-amber-300/80 shrink-0">✧</span>
              <span>{inlineFormat(item)}</span>
            </li>
          ))}
        </ul>
      );
    }

    return (
      <p key={i} className="text-purple-50/90 leading-relaxed my-2">
        {inlineFormat(trimmed)}
      </p>
    );
  });
}

function inlineFormat(text) {
  // **bold**, *italic*, `code`
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)/g);
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={i} className="text-amber-100 font-semibold">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith('*') && part.endsWith('*')) {
      return (
        <em key={i} className="text-fuchsia-200/90">
          {part.slice(1, -1)}
        </em>
      );
    }
    if (part.startsWith('`') && part.endsWith('`')) {
      return (
        <code key={i} className="px-1.5 py-0.5 rounded bg-black/40 text-amber-200/90 text-sm">
          {part.slice(1, -1)}
        </code>
      );
    }
    return part;
  });
}

const providerLabel = {
  grok: '🤖 Grok AI',
  ollama: '🦙 Ollama',
  offline: '📖 Offline',
};

export default function ReadingResult({ reading, onNew, onSupport }) {
  if (!reading) return null;

  return (
    <motion.section
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full max-w-4xl mx-auto space-y-8"
    >
      <div className="text-center space-y-2">
        <p className="text-sm uppercase tracking-[0.25em] text-purple-300/70">
          {reading.spread.emoji} {reading.spread.nameVi}
        </p>
        {reading.question && (
          <h2 className="text-xl sm:text-2xl font-serif text-amber-50 px-4">
            “{reading.question}”
          </h2>
        )}
        <p className="text-xs text-purple-300/50">
          {providerLabel[reading.provider] || reading.provider} ·{' '}
          {new Date(reading.drawnAt).toLocaleString('vi-VN')}
        </p>
      </div>

      <div className="flex flex-wrap justify-center gap-4 sm:gap-6 px-2">
        {reading.cards.map((card, i) => (
          <div key={`${card.id}-${i}`} className="flex flex-col items-center gap-2">
            <TarotCard card={card} index={i} revealed />
            <p className="text-xs text-center text-purple-200/70 max-w-[140px]">
              {card.position.label}
            </p>
          </div>
        ))}
      </div>

      <div className="mx-3 sm:mx-0 rounded-3xl border border-purple-400/20 bg-gradient-to-b from-purple-950/80 to-black/60 backdrop-blur-md p-5 sm:p-8 shadow-[0_0_60px_rgba(88,28,135,0.35)]">
        <div className="flex items-center gap-2 mb-4 text-fuchsia-200">
          <Sparkles size={18} />
          <span className="font-serif text-lg">Diễn giải chi tiết</span>
        </div>
        <div className="prose-mystical text-[15px] sm:text-base">
          {renderMarkdownLite(reading.interpretation)}
        </div>
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 px-3 sm:px-0 pb-8">
        <ShareButtons reading={reading} />
        <div className="flex flex-wrap items-center justify-center gap-2">
          {onSupport && (
            <button
              type="button"
              onClick={onSupport}
              className="px-5 py-2.5 rounded-full bg-amber-500/15 hover:bg-amber-500/25 text-amber-100 text-sm font-medium border border-amber-400/30 transition"
            >
              💜 Ủng hộ / Thanh toán
            </button>
          )}
          <button
            type="button"
            onClick={onNew}
            className="px-5 py-2.5 rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 text-white text-sm font-medium shadow-lg shadow-fuchsia-900/40 border border-white/10 transition"
          >
            🔮 Rút bài mới
          </button>
        </div>
      </div>
    </motion.section>
  );
}
