import { useState } from 'react';
import { Share2, Link2, MessageCircle, Check } from 'lucide-react';

function buildShareText(reading) {
  if (!reading) return '';
  const cards = (reading.cards || [])
    .map(
      (c) =>
        `• ${c.position.label}: ${c.emoji} ${c.nameVi}${c.reversed ? ' (Ngược)' : ''}`,
    )
    .join('\n');

  return `🔮 Mystarot — Trải bài ${reading.spread?.nameVi || ''}
${reading.question ? `❓ ${reading.question}\n` : ''}
${cards}

✨ Khám phá tarot tại Mystarot`;
}

export default function ShareButtons({ reading }) {
  const [copied, setCopied] = useState(false);

  if (!reading) return null;

  const text = buildShareText(reading);
  const url = typeof window !== 'undefined' ? window.location.href : '';

  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({ title: 'Mystarot Reading', text, url });
        return;
      } catch {
        /* user cancelled */
      }
    }
    await handleCopy();
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(`${text}\n${url}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* ignore */
    }
  };

  const fbUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}&quote=${encodeURIComponent(text)}`;
  const twitterUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`;

  return (
    <div className="flex flex-wrap items-center gap-2">
      <button
        type="button"
        onClick={handleNativeShare}
        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full text-sm bg-fuchsia-600/80 hover:bg-fuchsia-500 text-white border border-fuchsia-300/30 shadow-lg shadow-fuchsia-900/40 transition"
      >
        <Share2 size={16} />
        Chia sẻ
      </button>

      <button
        type="button"
        onClick={handleCopy}
        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full text-sm bg-white/5 hover:bg-white/10 text-purple-100 border border-white/15 transition"
      >
        {copied ? <Check size={16} className="text-emerald-400" /> : <Link2 size={16} />}
        {copied ? 'Đã copy!' : 'Copy'}
      </button>

      <a
        href={twitterUrl}
        target="_blank"
        rel="noreferrer"
        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full text-sm bg-sky-900/50 hover:bg-sky-800/60 text-sky-100 border border-sky-400/20 transition"
      >
        𝕏 Post
      </a>

      <a
        href={fbUrl}
        target="_blank"
        rel="noreferrer"
        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full text-sm bg-blue-900/50 hover:bg-blue-800/60 text-blue-100 border border-blue-400/20 transition"
      >
        <MessageCircle size={16} />
        Facebook
      </a>
    </div>
  );
}
