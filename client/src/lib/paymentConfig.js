/**
 * Thông tin thanh toán — MB Bank + MoMo (LE VAN CHI KHAI)
 * Deep link VietQR: bấm → mở app NH, tự điền STK / tiền / nội dung
 * Ảnh QR: client/public/qr/
 */

const env = import.meta.env;

export const PAYMENT_CONFIG = {
  title: 'Ủng hộ Mystarot ✨',
  subtitle: 'Giúp duy trì server AI & phát triển trải bài huyền bí',

  packages: [
    { id: 'coffee', label: 'Ly cà phê', amount: 29000, emoji: '☕' },
    { id: 'bless', label: 'Lời chúc', amount: 49000, emoji: '🙏' },
    { id: 'star', label: 'Ngôi sao', amount: 99000, emoji: '⭐' },
    { id: 'custom', label: 'Tùy chọn', amount: 0, emoji: '💫' },
  ],

  transferContent: env.VITE_TRANSFER_CONTENT || 'MYSTAROT UNG HO',

  bank: {
    /** Mã bank VietQR (mb, vcb, tcb...) */
    bankId: (env.VITE_BANK_ID || 'MB').toLowerCase(),
    bankName: env.VITE_BANK_NAME || 'MB Bank (Quân đội)',
    accountNumber: env.VITE_BANK_ACCOUNT || '1412614126',
    accountName: env.VITE_BANK_ACCOUNT_NAME || 'LE VAN CHI KHAI',
    qrTemplate: 'compact2',
    /** Ảnh QR tĩnh (fallback quét) */
    qrImageUrl: env.VITE_BANK_QR_URL || '/qr/QR_MBBANK.PNG',
  },

  momo: {
    phone: env.VITE_MOMO_PHONE || '',
    accountName: env.VITE_MOMO_NAME || 'LE VAN CHI KHAI',
    qrImageUrl: env.VITE_MOMO_QR_URL || '/qr/QR_MOMO.PNG',
  },
};

/** App NH phổ biến — deep link VietQR (https://dl.vietqr.io) */
export const BANK_APPS = [
  { id: 'mb', name: 'MB Bank', emoji: '🟣' },
  { id: 'vcb', name: 'Vietcombank', emoji: '🟢' },
  { id: 'tcb', name: 'Techcombank', emoji: '🔴' },
  { id: 'acb', name: 'ACB', emoji: '🔵' },
  { id: 'bidv', name: 'BIDV', emoji: '🩵' },
  { id: 'vpbank', name: 'VPBank', emoji: '🟢' },
  { id: 'tpb', name: 'TPBank', emoji: '🟣' },
  { id: 'vib', name: 'VIB', emoji: '🔵' },
  { id: 'momo', name: 'MoMo', emoji: '💗', isWallet: true },
];

function baParam() {
  const { accountNumber, bankId } = PAYMENT_CONFIG.bank;
  return `${accountNumber}@${bankId}`;
}

/**
 * Deep link HTTPS — trên mobile sẽ gợi ý / mở app ngân hàng hỗ trợ VietQR
 * Docs: https://www.vietqr.io/danh-sach-api/deeplink-app-ngan-hang
 */
export function buildVietQrDeepLink({ amount, content, app } = {}) {
  const params = new URLSearchParams();
  params.set('ba', baParam());
  if (amount && amount > 0) params.set('am', String(Math.round(amount)));
  const tn = content || PAYMENT_CONFIG.transferContent;
  if (tn) params.set('tn', tn);
  if (app) params.set('app', app);
  return `https://dl.vietqr.io/pay?${params.toString()}`;
}

/** Scheme vietqr:// — một số máy ưu tiên hơn https */
export function buildVietQrSchemeLink({ amount, content } = {}) {
  const parts = [`ba=${encodeURIComponent(baParam())}`];
  if (amount && amount > 0) parts.push(`am=${Math.round(amount)}`);
  const tn = content || PAYMENT_CONFIG.transferContent;
  if (tn) parts.push(`tn=${encodeURIComponent(tn)}`);
  return `vietqr://pay?${parts.join('&')}`;
}

/** Ảnh QR động (có sẵn tiền + nội dung) — quét bằng app NH */
export function buildDynamicVietQrImageUrl({ amount, content } = {}) {
  const { bankId, accountNumber, accountName, qrTemplate } = PAYMENT_CONFIG.bank;
  const base = `https://img.vietqr.io/image/${encodeURIComponent(bankId)}-${encodeURIComponent(accountNumber)}-${qrTemplate}.png`;
  const params = new URLSearchParams();
  if (amount && amount > 0) params.set('amount', String(Math.round(amount)));
  if (content) params.set('addInfo', content);
  if (accountName) params.set('accountName', accountName);
  const q = params.toString();
  return q ? `${base}?${q}` : base;
}

/** Ảnh QR hiển thị: ưu tiên động (đúng số tiền), có thể fallback ảnh tĩnh */
export function buildVietQrUrl({ amount, content, preferStatic = false } = {}) {
  if (preferStatic && PAYMENT_CONFIG.bank.qrImageUrl) {
    return PAYMENT_CONFIG.bank.qrImageUrl;
  }
  // Luôn dùng VietQR động để app bank đọc đúng amount/nội dung khi quét
  return buildDynamicVietQrImageUrl({
    amount,
    content: content || PAYMENT_CONFIG.transferContent,
  });
}

export function buildMomoQrUrl() {
  return PAYMENT_CONFIG.momo.qrImageUrl || '/qr/QR_MOMO.PNG';
}

/**
 * Link mở MoMo:
 * - Có SĐT: https://nhantien.momo.vn/{phone}
 * - Không: mở app / trang MoMo
 */
export function buildMomoDeepLink({ amount } = {}) {
  const phone = (PAYMENT_CONFIG.momo.phone || '').replace(/\D/g, '');
  if (phone) {
    // Link nhận tiền MoMo theo SĐT
    return `https://nhantien.momo.vn/${phone}`;
  }
  // Fallback: cố gắng mở app MoMo
  if (amount && amount > 0) {
    return `momo://app?action=payWithApp&amount=${Math.round(amount)}`;
  }
  return 'https://www.momo.vn/';
}

/** Mở deep link an toàn (mobile + desktop) */
export function openPaymentLink(url) {
  if (!url) return;
  // Ưu tiên cùng tab trên mobile để OS bắt scheme / intent
  const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
  if (isMobile) {
    window.location.href = url;
  } else {
    window.open(url, '_blank', 'noopener,noreferrer');
  }
}

export function formatVnd(n) {
  if (!n || n <= 0) return '—';
  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND',
    maximumFractionDigits: 0,
  }).format(n);
}
