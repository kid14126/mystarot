import { Router } from 'express';
import { drawCards } from '../lib/draw.js';
import { interpretReading } from '../services/ai.js';
import { SPREADS } from '../data/tarotDeck.js';

const router = Router();

/** GET /api/spreads — list available spreads */
router.get('/spreads', (_req, res) => {
  const list = Object.values(SPREADS).map((s) => ({
    id: s.id,
    name: s.name,
    nameVi: s.nameVi,
    emoji: s.emoji,
    count: s.count,
    positions: s.positions,
  }));
  res.json({ spreads: list });
});

/** POST /api/reading — draw cards + AI interpretation */
router.post('/reading', async (req, res) => {
  try {
    const { question = '', spreadId = 'three', skipAi = false } = req.body || {};

    if (typeof question !== 'string' || question.length > 500) {
      return res.status(400).json({ error: 'Câu hỏi không hợp lệ (tối đa 500 ký tự).' });
    }

    const reading = drawCards(spreadId);

    let interpretation = null;
    let provider = 'offline';

    if (!skipAi) {
      const ai = await interpretReading({
        question,
        spread: reading.spread,
        cards: reading.cards,
      });
      interpretation = ai.interpretation;
      provider = ai.provider;
    }

    res.json({
      id: `reading-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      question: question.trim(),
      ...reading,
      interpretation,
      provider,
    });
  } catch (err) {
    console.error('[reading]', err);
    res.status(500).json({ error: 'Không thể tạo trải bài. Thử lại sau.', detail: err.message });
  }
});

/** POST /api/interpret — re-interpret existing cards (optional) */
router.post('/interpret', async (req, res) => {
  try {
    const { question = '', spread, cards } = req.body || {};
    if (!spread || !Array.isArray(cards) || cards.length === 0) {
      return res.status(400).json({ error: 'Thiếu dữ liệu lá bài.' });
    }
    const ai = await interpretReading({ question, spread, cards });
    res.json(ai);
  } catch (err) {
    console.error('[interpret]', err);
    res.status(500).json({ error: 'Không thể giải thích.', detail: err.message });
  }
});

/** GET /api/health */
router.get('/health', (_req, res) => {
  res.json({
    ok: true,
    ai: {
      grok: Boolean(process.env.XAI_API_KEY),
      ollama: process.env.OLLAMA_BASE_URL || 'http://127.0.0.1:11434',
      provider: process.env.AI_PROVIDER || 'auto',
      model: process.env.XAI_MODEL || 'grok-4.5',
    },
  });
});

export default router;
