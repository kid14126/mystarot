import { useState } from 'react';
import { motion } from 'framer-motion';
import { Loader2, Sparkles } from 'lucide-react';

const DEFAULT_SPREADS = [
  { id: 'single', nameVi: 'Một Lá Bài', emoji: '🔮', count: 1 },
  { id: 'three', nameVi: 'Quá Khứ – Hiện Tại – Tương Lai', emoji: '✨', count: 3 },
  { id: 'love', nameVi: 'Trải Bài Tình Cảm', emoji: '💖', count: 3 },
  { id: 'decision', nameVi: 'Hai Lựa Chọn', emoji: '⚖️', count: 3 },
];

export default function QuestionForm({ spreads, loading, onSubmit, onSupport }) {
  const [question, setQuestion] = useState('');
  const [spreadId, setSpreadId] = useState('three');
  const list = spreads?.length ? spreads : DEFAULT_SPREADS;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (loading) return;
    onSubmit({ question: question.trim(), spreadId });
  };

  return (
    <motion.form
      onSubmit={handleSubmit}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full max-w-xl mx-auto space-y-6 px-3"
    >
      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-amber-400/30 bg-amber-500/10 text-amber-200/90 text-xs tracking-widest uppercase">
          <Sparkles size={12} /> Mystical Tarot
        </div>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif text-transparent bg-clip-text bg-gradient-to-r from-amber-100 via-fuchsia-200 to-purple-300 drop-shadow">
          ✨ Mystarot
        </h1>
        <p className="text-purple-200/70 text-sm sm:text-base max-w-md mx-auto leading-relaxed">
          Đặt câu hỏi từ trái tim, rút bài, và nhận diễn giải huyền bí bằng tiếng Việt 🌙
        </p>
      </div>

      <div className="rounded-3xl border border-purple-400/25 bg-black/40 backdrop-blur-xl p-5 sm:p-6 shadow-[0_0_50px_rgba(124,58,237,0.25)] space-y-5">
        <label className="block space-y-2">
          <span className="text-sm text-purple-200/80 flex items-center gap-1.5">
            💭 Câu hỏi của bạn <span className="text-purple-400/50">(tuỳ chọn)</span>
          </span>
          <textarea
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            maxLength={500}
            rows={3}
            placeholder="Ví dụ: Mối quan hệ này đang dẫn tôi đi đâu? Tôi nên tập trung vào điều gì tuần này?"
            className="w-full rounded-2xl bg-indigo-950/50 border border-white/10 focus:border-fuchsia-400/50 focus:ring-2 focus:ring-fuchsia-500/30 outline-none text-purple-50 placeholder:text-purple-300/30 p-3 sm:p-4 text-sm sm:text-base resize-none transition"
          />
          <span className="text-[10px] text-purple-400/40 float-right">{question.length}/500</span>
        </label>

        <div className="space-y-2">
          <span className="text-sm text-purple-200/80">🃏 Kiểu trải bài</span>
          <div className="grid grid-cols-2 gap-2">
            {list.map((s) => {
              const active = spreadId === s.id;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setSpreadId(s.id)}
                  className={`text-left rounded-2xl px-3 py-3 border transition text-sm ${
                    active
                      ? 'border-fuchsia-400/60 bg-fuchsia-600/25 text-amber-50 shadow-inner shadow-fuchsia-500/20'
                      : 'border-white/10 bg-white/5 text-purple-100/80 hover:bg-white/10'
                  }`}
                >
                  <span className="block text-base mb-0.5">
                    {s.emoji} {s.nameVi}
                  </span>
                  <span className="text-[11px] text-purple-300/60">{s.count} lá</span>
                </button>
              );
            })}
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full relative overflow-hidden rounded-2xl py-3.5 sm:py-4 font-medium text-white bg-gradient-to-r from-violet-600 via-fuchsia-600 to-amber-600 hover:brightness-110 disabled:opacity-60 disabled:cursor-not-allowed shadow-[0_0_30px_rgba(192,38,211,0.45)] transition"
        >
          <span className="relative z-10 flex items-center justify-center gap-2 text-base sm:text-lg">
            {loading ? (
              <>
                <Loader2 className="animate-spin" size={20} />
                Đang kết nối vũ trụ…
              </>
            ) : (
              <>🔮 Rút bài ngay</>
            )}
          </span>
        </button>
      </div>

      <p className="text-center text-[11px] text-purple-400/40 px-4">
        Tarot là công cụ phản chiếu nội tâm — không thay thế lời khuyên chuyên môn 🌌
      </p>
      {onSupport && (
        <p className="text-center">
          <button
            type="button"
            onClick={onSupport}
            className="text-xs text-amber-200/70 hover:text-amber-100 underline-offset-2 hover:underline transition"
          >
            💜 Ủng hộ bằng QR / CK ngân hàng / MoMo
          </button>
        </p>
      )}
    </motion.form>
  );
}
