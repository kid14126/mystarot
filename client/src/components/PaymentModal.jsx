import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Copy, Check, Smartphone, ExternalLink, Zap } from 'lucide-react';
import {
  PAYMENT_CONFIG,
  BANK_APPS,
  buildVietQrUrl,
  buildVietQrDeepLink,
  buildVietQrSchemeLink,
  buildMomoQrUrl,
  buildMomoDeepLink,
  openPaymentLink,
  formatVnd,
} from '../lib/paymentConfig';

const TABS = [
  { id: 'open', label: 'Mở app NH', emoji: '⚡' },
  { id: 'qr', label: 'Quét QR', emoji: '📱' },
  { id: 'bank', label: 'STK thủ công', emoji: '🏦' },
  { id: 'momo', label: 'MoMo', emoji: '💜' },
];

async function copyText(text) {
  await navigator.clipboard.writeText(String(text));
}

function CopyField({ label, value, mono = true }) {
  const [ok, setOk] = useState(false);
  if (!value) return null;
  const onCopy = async () => {
    try {
      await copyText(value);
      setOk(true);
      setTimeout(() => setOk(false), 1600);
    } catch {
      /* ignore */
    }
  };
  return (
    <div className="flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-black/30 px-3 py-2.5">
      <div className="min-w-0">
        <p className="text-[10px] uppercase tracking-wider text-purple-300/50">{label}</p>
        <p className={`text-sm text-amber-50 truncate ${mono ? 'font-mono tracking-wide' : ''}`}>
          {value}
        </p>
      </div>
      <button
        type="button"
        onClick={onCopy}
        className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs border border-white/10 bg-white/5 hover:bg-white/10 text-purple-100 transition"
      >
        {ok ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
        {ok ? 'Đã copy' : 'Copy'}
      </button>
    </div>
  );
}

export default function PaymentModal({ open, onClose }) {
  const [tab, setTab] = useState('open');
  const [pkgId, setPkgId] = useState(PAYMENT_CONFIG.packages[1]?.id || 'bless');
  const [customAmount, setCustomAmount] = useState('');

  const selected = PAYMENT_CONFIG.packages.find((p) => p.id === pkgId);
  const amount = useMemo(() => {
    if (pkgId === 'custom') {
      const n = Number(String(customAmount).replace(/\D/g, ''));
      return Number.isFinite(n) && n > 0 ? n : 0;
    }
    return selected?.amount || 0;
  }, [pkgId, customAmount, selected]);

  const content = PAYMENT_CONFIG.transferContent;

  const deepLink = useMemo(
    () => buildVietQrDeepLink({ amount, content }),
    [amount, content],
  );
  const schemeLink = useMemo(
    () => buildVietQrSchemeLink({ amount, content }),
    [amount, content],
  );
  const vietQrImage = useMemo(
    () => buildVietQrUrl({ amount, content }),
    [amount, content],
  );
  const staticQr = PAYMENT_CONFIG.bank.qrImageUrl;
  const momoQrUrl = useMemo(() => buildMomoQrUrl(), []);
  const momoLink = useMemo(() => buildMomoDeepLink({ amount }), [amount]);

  const handleOpenBank = (appId) => {
    if (appId === 'momo') {
      openPaymentLink(momoLink);
      return;
    }
    const url = buildVietQrDeepLink({ amount, content, app: appId });
    openPaymentLink(url);
  };

  const handleOpenAnyBank = () => {
    // Thử scheme native trước, HTTPS fallback
    const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
    if (isMobile) {
      // Mở scheme; nếu không có handler, user vẫn dùng HTTPS
      window.location.href = schemeLink;
      setTimeout(() => {
        window.location.href = deepLink;
      }, 600);
    } else {
      openPaymentLink(deepLink);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Thanh toán"
            className="fixed z-50 inset-x-3 sm:inset-x-auto sm:left-1/2 sm:-translate-x-1/2 top-[6vh] sm:top-[8vh] sm:w-full sm:max-w-lg max-h-[88dvh] overflow-y-auto rounded-3xl border border-amber-400/20 bg-gradient-to-b from-indigo-950 via-[#12081f] to-black shadow-[0_0_80px_rgba(168,85,247,0.35)]"
            initial={{ opacity: 0, y: 28, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 280, damping: 28 }}
          >
            <div className="sticky top-0 z-10 flex items-start justify-between gap-3 p-4 sm:p-5 border-b border-white/10 bg-[#12081f]/95 backdrop-blur">
              <div>
                <h2 className="font-serif text-xl sm:text-2xl text-amber-50">
                  {PAYMENT_CONFIG.title}
                </h2>
                <p className="text-xs sm:text-sm text-purple-300/70 mt-1">
                  {PAYMENT_CONFIG.subtitle}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="p-2 rounded-full hover:bg-white/10 text-purple-200"
                aria-label="Đóng"
              >
                <X size={18} />
              </button>
            </div>

            <div className="p-4 sm:p-5 space-y-5">
              {/* Packages */}
              <div className="space-y-2">
                <p className="text-xs uppercase tracking-wider text-purple-300/50">
                  Chọn số tiền
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {PAYMENT_CONFIG.packages.map((p) => {
                    const active = pkgId === p.id;
                    return (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => setPkgId(p.id)}
                        className={`text-left rounded-2xl px-3 py-3 border transition ${
                          active
                            ? 'border-amber-400/50 bg-amber-500/15 text-amber-50 shadow-inner shadow-amber-500/10'
                            : 'border-white/10 bg-white/5 text-purple-100/85 hover:bg-white/10'
                        }`}
                      >
                        <span className="text-base">
                          {p.emoji} {p.label}
                        </span>
                        <span className="block text-xs text-purple-300/60 mt-0.5">
                          {p.id === 'custom' ? 'Nhập số tiền' : formatVnd(p.amount)}
                        </span>
                      </button>
                    );
                  })}
                </div>
                {pkgId === 'custom' && (
                  <input
                    type="text"
                    inputMode="numeric"
                    placeholder="Nhập số tiền (VND)"
                    value={customAmount}
                    onChange={(e) => setCustomAmount(e.target.value)}
                    className="w-full mt-1 rounded-xl bg-indigo-950/50 border border-white/10 focus:border-fuchsia-400/50 focus:ring-2 focus:ring-fuchsia-500/30 outline-none text-purple-50 placeholder:text-purple-300/30 px-3 py-2.5 text-sm"
                  />
                )}
                {amount > 0 && (
                  <p className="text-center text-sm text-fuchsia-200/90 pt-1">
                    Tổng: <strong className="text-amber-100">{formatVnd(amount)}</strong>
                  </p>
                )}
              </div>

              {/* Tabs */}
              <div className="flex gap-1 p-1 rounded-2xl bg-black/40 border border-white/10 overflow-x-auto">
                {TABS.map((t) => {
                  const active = tab === t.id;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setTab(t.id)}
                      className={`flex-1 min-w-[4.5rem] flex items-center justify-center gap-1 rounded-xl py-2 text-[11px] sm:text-xs transition whitespace-nowrap ${
                        active
                          ? 'bg-fuchsia-600/40 text-amber-50 border border-fuchsia-400/30'
                          : 'text-purple-200/70 hover:bg-white/5'
                      }`}
                    >
                      <span className="hidden sm:inline">{t.emoji}</span>
                      {t.label}
                    </button>
                  );
                })}
              </div>

              {/* Tab: Mở app ngân hàng (deep link) */}
              {tab === 'open' && (
                <div className="space-y-4">
                  <p className="text-sm text-purple-200/85 text-center leading-relaxed">
                    Bấm nút bên dưới — điện thoại sẽ mở{' '}
                    <strong className="text-amber-100">app ngân hàng</strong> với sẵn
                    STK, số tiền và nội dung chuyển khoản.
                  </p>

                  <button
                    type="button"
                    onClick={handleOpenAnyBank}
                    className="w-full flex items-center justify-center gap-2 rounded-2xl py-4 font-medium text-white bg-gradient-to-r from-emerald-600 via-teal-500 to-cyan-500 hover:brightness-110 shadow-[0_0_28px_rgba(16,185,129,0.4)] border border-white/15 transition text-base"
                  >
                    <Zap size={20} />
                    Mở app ngân hàng ngay
                  </button>

                  <a
                    href={deepLink}
                    className="block w-full text-center text-xs text-emerald-300/80 hover:text-emerald-200 underline-offset-2 hover:underline"
                  >
                    Hoặc dùng link: dl.vietqr.io →
                  </a>

                  <div className="space-y-2">
                    <p className="text-xs uppercase tracking-wider text-purple-300/50 text-center">
                      Chọn app cụ thể
                    </p>
                    <div className="grid grid-cols-3 gap-2">
                      {BANK_APPS.map((app) => (
                        <button
                          key={app.id}
                          type="button"
                          onClick={() => handleOpenBank(app.id)}
                          className="rounded-2xl border border-white/10 bg-white/5 hover:bg-white/10 hover:border-fuchsia-400/40 px-2 py-3 text-center transition"
                        >
                          <span className="text-lg block">{app.emoji}</span>
                          <span className="text-[11px] text-purple-100/90 leading-tight">
                            {app.name}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-black/30 p-3 space-y-2 text-xs text-purple-200/70">
                    <p className="flex items-start gap-2">
                      <Smartphone size={14} className="mt-0.5 shrink-0 text-amber-300/80" />
                      <span>
                        Hoạt động tốt nhất trên <strong className="text-amber-100/90">điện thoại</strong> đã
                        cài app banking. Máy tính sẽ mở trang VietQR / hướng dẫn.
                      </span>
                    </p>
                    <p>
                      Thụ hưởng:{' '}
                      <span className="text-amber-100/90 font-mono">
                        {PAYMENT_CONFIG.bank.accountNumber}
                      </span>{' '}
                      · {PAYMENT_CONFIG.bank.accountName} · {PAYMENT_CONFIG.bank.bankName}
                    </p>
                  </div>
                </div>
              )}

              {/* Tab: QR */}
              {tab === 'qr' && (
                <div className="space-y-3 text-center">
                  <p className="text-sm text-purple-200/80">
                    Quét QR bằng app ngân hàng (đã gắn số tiền + nội dung nếu có)
                  </p>
                  <div className="mx-auto w-full max-w-[280px] p-3 rounded-2xl bg-white shadow-lg shadow-purple-900/40">
                    <img
                      src={vietQrImage}
                      alt="VietQR chuyển khoản MB Bank"
                      className="w-full h-auto max-h-[320px] object-contain mx-auto"
                    />
                  </div>
                  {staticQr && (
                    <details className="text-left text-xs text-purple-300/60">
                      <summary className="cursor-pointer hover:text-purple-200 text-center">
                        Xem QR ảnh gốc MB Bank
                      </summary>
                      <div className="mx-auto w-full max-w-[220px] p-2 mt-2 rounded-xl bg-white">
                        <img src={staticQr} alt="QR MB Bank gốc" className="w-full h-auto" />
                      </div>
                    </details>
                  )}
                  <p className="text-xs text-purple-300/60">
                    {PAYMENT_CONFIG.bank.bankName}
                    <br />
                    STK{' '}
                    <span className="font-mono text-amber-100/90">
                      {PAYMENT_CONFIG.bank.accountNumber}
                    </span>
                    <br />
                    {PAYMENT_CONFIG.bank.accountName}
                  </p>
                  <button
                    type="button"
                    onClick={handleOpenAnyBank}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm bg-emerald-600/80 hover:bg-emerald-500 text-white border border-emerald-300/30 transition"
                  >
                    <Zap size={14} />
                    Không quét được? Mở app NH
                  </button>
                </div>
              )}

              {/* Tab: STK thủ công */}
              {tab === 'bank' && (
                <div className="space-y-3">
                  <p className="text-sm text-purple-200/80 text-center">
                    🏦 Copy thông tin rồi chuyển khoản thủ công
                  </p>
                  <button
                    type="button"
                    onClick={handleOpenAnyBank}
                    className="w-full flex items-center justify-center gap-2 rounded-2xl py-3 text-sm font-medium text-white bg-gradient-to-r from-emerald-600 to-teal-500 hover:brightness-110 border border-white/10"
                  >
                    <Zap size={16} />
                    Mở app ngân hàng (tự điền)
                  </button>
                  <CopyField label="Ngân hàng" value={PAYMENT_CONFIG.bank.bankName} mono={false} />
                  <CopyField label="Số tài khoản" value={PAYMENT_CONFIG.bank.accountNumber} />
                  <CopyField
                    label="Chủ tài khoản"
                    value={PAYMENT_CONFIG.bank.accountName}
                    mono={false}
                  />
                  {amount > 0 && <CopyField label="Số tiền" value={String(amount)} />}
                  <CopyField label="Nội dung CK" value={content} mono={false} />
                  <a
                    href={deepLink}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-center gap-1.5 text-xs text-fuchsia-300/90 hover:text-fuchsia-200"
                  >
                    <ExternalLink size={12} /> Sao chép / mở deep link VietQR
                  </a>
                </div>
              )}

              {/* Tab: MoMo */}
              {tab === 'momo' && (
                <div className="space-y-3">
                  <p className="text-sm text-purple-200/80 text-center">
                    💜 Thanh toán qua ví MoMo
                  </p>
                  <button
                    type="button"
                    onClick={() => openPaymentLink(momoLink)}
                    className="w-full flex items-center justify-center gap-2 rounded-2xl py-3.5 font-medium text-white bg-gradient-to-r from-pink-600 to-fuchsia-600 hover:brightness-110 shadow-[0_0_24px_rgba(219,39,119,0.35)] border border-white/10"
                  >
                    <Smartphone size={18} />
                    Mở app MoMo
                  </button>
                  <div className="mx-auto w-full max-w-[280px] p-3 rounded-2xl bg-white shadow-lg shadow-pink-900/30">
                    <img
                      src={momoQrUrl}
                      alt="QR MoMo"
                      className="w-full h-auto max-h-[320px] object-contain mx-auto"
                    />
                  </div>
                  <CopyField label="Số MoMo" value={PAYMENT_CONFIG.momo.phone} />
                  <CopyField
                    label="Tên ví"
                    value={PAYMENT_CONFIG.momo.accountName}
                    mono={false}
                  />
                  {amount > 0 && <CopyField label="Số tiền gợi ý" value={String(amount)} />}
                  <CopyField label="Lời nhắn" value={content} mono={false} />
                  <p className="text-[11px] text-purple-400/50 leading-relaxed px-1 text-center">
                    {PAYMENT_CONFIG.momo.phone
                      ? 'Bấm “Mở app MoMo” hoặc quét QR. Có thể thêm VITE_MOMO_PHONE trong .env để link nhận tiền chính xác hơn.'
                      : 'Quét QR MoMo bằng app. (Tuỳ chọn: thêm VITE_MOMO_PHONE để nút mở thẳng link nhận tiền.)'}
                  </p>
                </div>
              )}

              <div className="rounded-2xl border border-amber-400/15 bg-amber-500/5 px-3 py-2.5 text-[11px] text-amber-100/70 leading-relaxed">
                ✨ Cảm ơn bạn đã ủng hộ Mystarot. Deep link dùng chuẩn VietQR — app NH tự điền
                STK <span className="font-mono">{PAYMENT_CONFIG.bank.accountNumber}</span> ·{' '}
                {PAYMENT_CONFIG.bank.accountName}.
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
