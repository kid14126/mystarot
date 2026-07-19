import { useState } from 'react';
import { motion } from 'framer-motion';

const SUIT_GRADIENT = {
  wands: 'from-orange-900/80 via-amber-950 to-red-950',
  cups: 'from-blue-900/80 via-indigo-950 to-cyan-950',
  swords: 'from-slate-700/80 via-slate-900 to-indigo-950',
  pentacles: 'from-emerald-900/80 via-green-950 to-amber-950',
  major: 'from-violet-900/90 via-purple-950 to-fuchsia-950',
};

export default function TarotCard({
  card,
  index = 0,
  revealed = false,
  onFlip,
  compact = false,
}) {
  const [localFlip, setLocalFlip] = useState(false);
  const isFlipped = revealed || localFlip;

  const gradientKey = card.arcana === 'major' ? 'major' : card.suit || 'major';
  const gradient = SUIT_GRADIENT[gradientKey] || SUIT_GRADIENT.major;

  const handleClick = () => {
    if (!isFlipped) {
      setLocalFlip(true);
      onFlip?.(card);
    }
  };

  const size = compact
    ? 'w-[100px] h-[160px] sm:w-[120px] sm:h-[190px]'
    : 'w-[140px] h-[220px] sm:w-[170px] sm:h-[270px] md:w-[190px] md:h-[300px]';

  return (
    <div className={`perspective-1000 ${size} cursor-pointer select-none`} onClick={handleClick}>
      <motion.div
        className="relative w-full h-full preserve-3d"
        initial={false}
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.75, delay: revealed ? index * 0.18 : 0, type: 'spring', stiffness: 80, damping: 14 }}
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* Back */}
        <div
          className="absolute inset-0 rounded-2xl backface-hidden border border-purple-400/30 shadow-[0_0_30px_rgba(168,85,247,0.35)] overflow-hidden"
          style={{ backfaceVisibility: 'hidden' }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-950 via-purple-950 to-black" />
          <div className="absolute inset-2 rounded-xl border border-amber-400/40" />
          <div className="absolute inset-4 rounded-lg border border-purple-300/20 flex flex-col items-center justify-center gap-2">
            <div className="text-4xl sm:text-5xl animate-pulse-slow">🌙</div>
            <div className="text-[10px] sm:text-xs tracking-[0.3em] text-amber-200/70 uppercase font-serif">
              Mystarot
            </div>
            <div className="mt-1 w-12 h-12 rounded-full border border-fuchsia-400/30 flex items-center justify-center">
              <span className="text-lg">✦</span>
            </div>
          </div>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(251,191,36,0.12),transparent_50%),radial-gradient(circle_at_70%_80%,rgba(168,85,247,0.2),transparent_45%)]" />
        </div>

        {/* Front */}
        <div
          className={`absolute inset-0 rounded-2xl backface-hidden border border-amber-300/40 shadow-[0_0_40px_rgba(251,191,36,0.25)] overflow-hidden bg-gradient-to-br ${gradient}`}
          style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(255,255,255,0.12),transparent_55%)]" />
          <div className="absolute inset-1.5 rounded-xl border border-white/10 flex flex-col p-2 sm:p-3">
            <div className="flex items-start justify-between text-[9px] sm:text-[10px] text-amber-100/70 uppercase tracking-wider">
              <span>{card.position?.label || '✦'}</span>
              <span>{card.reversed ? '↺ Ngược' : '↑ Xuôi'}</span>
            </div>

            <div
              className={`flex-1 flex flex-col items-center justify-center text-center gap-1 sm:gap-2 ${
                card.reversed ? 'rotate-180' : ''
              }`}
            >
              <span className="text-3xl sm:text-5xl drop-shadow-lg filter">{card.emoji}</span>
              <h3 className="font-serif text-sm sm:text-base md:text-lg text-amber-50 leading-tight px-1">
                {card.nameVi}
              </h3>
              <p className="text-[9px] sm:text-[11px] text-purple-100/60 font-light tracking-wide">
                {card.name}
              </p>
            </div>

            <div className="mt-auto">
              <div className="flex flex-wrap justify-center gap-1">
                {(card.keywords || []).slice(0, 3).map((k) => (
                  <span
                    key={k}
                    className="text-[8px] sm:text-[9px] px-1.5 py-0.5 rounded-full bg-black/30 text-amber-100/80 border border-white/10"
                  >
                    {k}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {card.reversed && (
            <div className="absolute top-2 left-1/2 -translate-x-1/2 text-[9px] bg-rose-900/70 text-rose-100 px-2 py-0.5 rounded-full border border-rose-400/30">
              Reversed
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
}
