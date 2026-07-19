# 🔮 Mystarot — Full-stack Tarot Reading App

Responsive mystical Tarot web app with card-flip animations, Vietnamese AI interpretations, history, and share buttons.

| Layer | Stack |
|--------|--------|
| Frontend | React 19 + Vite + Tailwind CSS v4 + Framer Motion |
| Backend | Node.js + Express |
| AI | **Grok** (`XAI_API_KEY` → `https://api.x.ai/v1`) or **Ollama** local |
| Deploy | Vercel / Netlify ready |

---

## ✨ Features

- 🃏 Draw from full **78-card** deck (Major + Minor Arcana)
- 📱 **Mobile-first** dark mystical UI, emoji-rich
- 🔄 Beautiful **3D card flip** animations
- ❓ Question input + 4 spreads (1 card, Past–Present–Future, Love, Decision)
- 🇻🇳 Detailed **Vietnamese** interpretation (AI or offline fallback)
- 📜 Reading **history** (localStorage)
- 🔗 **Share** (Web Share API, copy, X, Facebook)
- 💜 **Thanh toán**: QR VietQR, chuyển khoản NH VN, MoMo
- 🤖 AI: Grok first, then Ollama, then offline meanings

---

## 🚀 Quick start

### 1. Install

```bash
npm run install:all
```

### 2. Configure AI (optional but recommended)

```bash
cp .env.example .env
```

Edit `.env`:

```env
# SpaceXAI / xAI Grok — https://console.x.ai
XAI_API_KEY=xai-your-key-here
XAI_MODEL=grok-4.5
AI_PROVIDER=auto
```

**Or use Ollama locally:**

```bash
ollama pull llama3.2
# AI_PROVIDER=ollama
# OLLAMA_BASE_URL=http://127.0.0.1:11434
```

Without any AI key the app still works with built-in Vietnamese card meanings.

### Thanh toán (QR / NH / MoMo)

Chỉnh tài khoản trong `.env` (prefix `VITE_`) hoặc file `client/src/lib/paymentConfig.js`:

Tài khoản mặc định:

| | |
|--|--|
| Ngân hàng | **MB Bank** |
| STK | **1412614126** |
| Chủ TK | **LE VAN CHI KHAI** |
| QR NH | `client/public/qr/QR_MBBANK.PNG` |
| QR MoMo | `client/public/qr/QR_MOMO.PNG` |

Nút **Ủng hộ** mở modal thanh toán:

- **Mở app NH ngay** — deep link VietQR (`https://dl.vietqr.io/pay?ba=STK@mb&am=...&tn=...`) tự điền STK / tiền / nội dung
- Chọn app: MB, VCB, TCB, ACB, BIDV, VPBank, MoMo…
- Quét QR động (VietQR) hoặc QR ảnh gốc
- Copy STK thủ công

Tuỳ chọn MoMo: `VITE_MOMO_PHONE=09xxxxxxxx` để link `nhantien.momo.vn`.

### 3. Run (dev)

```bash
npm run dev
```

- Frontend: http://localhost:5173  
- API: http://localhost:3001  

Vite proxies `/api/*` → Express.

---

## 📁 Project structure

```
├── client/                 # React + Tailwind (Vite)
│   └── src/
│       ├── components/     # Cards, form, history, share
│       ├── hooks/          # useHistory
│       └── lib/api.js
├── server/                 # Express API
│   ├── data/tarotDeck.js   # 78 cards + spreads (VN)
│   ├── lib/draw.js         # Shuffle & reverse logic
│   ├── routes/reading.js
│   └── services/ai.js      # Grok + Ollama + offline
├── api/index.js            # Vercel serverless entry
├── netlify/functions/      # Netlify functions
├── vercel.json
├── netlify.toml
└── .env.example
```

---

## 🔌 API

| Method | Path | Description |
|--------|------|-------------|
| `GET` | `/api/health` | Health + AI config flags |
| `GET` | `/api/spreads` | List spreads |
| `POST` | `/api/reading` | Body: `{ question, spreadId, skipAi? }` → cards + interpretation |
| `POST` | `/api/interpret` | Re-run AI on existing cards |

---

## 🌐 Deploy

### Vercel

1. Import the repo in [Vercel](https://vercel.com).
2. Set env: `XAI_API_KEY`, optional `XAI_MODEL`, `AI_PROVIDER`.
3. Deploy — `vercel.json` builds the client and routes `/api` to the serverless function.

```bash
npx vercel
```

### Netlify

1. Import the repo in [Netlify](https://netlify.com).
2. Build settings are in `netlify.toml` (`client/dist` + functions).
3. Set the same env vars in Site settings → Environment variables.

```bash
npx netlify deploy --prod
```

### Single Node host (Railway / Render / VPS)

```bash
npm run install:all
npm run build
# copy .env
npm start   # serves API + client/dist on PORT
```

---

## 🎨 Theme

Dark cosmic UI: deep purple/black, amber accents, serif titles (Cormorant Garamond), soft glows, starfield background.

---

## 📜 License

MIT — use freely for personal or commercial projects.
