import { TAROT_DECK, getSpread } from '../data/tarotDeck.js';

/** Fisher–Yates shuffle (crypto-friendly when available) */
function shuffle(array) {
  const a = [...array];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/**
 * Draw cards for a spread. Each card has ~50% chance of being reversed.
 */
export function drawCards(spreadId = 'three') {
  const spread = getSpread(spreadId);
  const shuffled = shuffle(TAROT_DECK);
  const drawn = shuffled.slice(0, spread.count);

  return {
    spread: {
      id: spread.id,
      name: spread.name,
      nameVi: spread.nameVi,
      emoji: spread.emoji,
    },
    cards: drawn.map((card, index) => {
      const reversed = Math.random() < 0.45;
      const orientation = reversed ? card.reversed : card.upright;
      const position = spread.positions[index];

      return {
        id: card.id,
        name: card.name,
        nameVi: card.nameVi,
        emoji: card.emoji,
        arcana: card.arcana,
        suit: card.suit,
        suitVi: card.suitVi || null,
        element: card.element || null,
        reversed,
        orientation: reversed ? 'reversed' : 'upright',
        keywords: orientation.keywords,
        meaning: orientation.meaning,
        position: {
          key: position.key,
          label: position.label,
          labelEn: position.labelEn,
        },
      };
    }),
    drawnAt: new Date().toISOString(),
  };
}
