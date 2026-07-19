import OpenAI from 'openai';

const SYSTEM_PROMPT = `Bạn là một tarot reader huyền bí, sâu sắc và ấm áp. Tên bạn là "Linh" — người dẫn đường bằng bài Tarot.

Nhiệm vụ:
- Giải thích các lá bài bằng TIẾNG VIỆT tự nhiên, giàu cảm xúc, dễ hiểu.
- Liên hệ trực tiếp với câu hỏi của người dùng.
- Kết hợp ý nghĩa từng lá theo vị trí trải bài.
- Kết thúc bằng lời khuyên thực tế, tích cực nhưng chân thật (không sáo rỗng).
- Dùng emoji vừa phải để tăng cảm giác huyền ảo.
- KHÔNG bịa sự kiện tương lai chắc chắn; nhấn mạnh rằng Tarot là gương phản chiếu nội tâm và hướng dẫn.

Cấu trúc trả lời (Markdown):
## 🔮 Tổng quan
(1 đoạn ngắn)

## ✨ Từng lá bài
### [Vị trí] — [Tên lá] (Xuôi/Ngược)
(giải thích)

## 🌙 Thông điệp cốt lõi
(1-2 đoạn)

## 💫 Lời khuyên
(bullet ngắn)

Giọng văn: mystical nhưng gần gũi, như người bạn tâm linh đáng tin.`;

function buildUserPrompt({ question, spread, cards }) {
  const cardLines = cards
    .map(
      (c, i) =>
        `${i + 1}. Vị trí: ${c.position.label} (${c.position.labelEn})
   Lá: ${c.nameVi} / ${c.name}
   Hướng: ${c.reversed ? 'Ngược (Reversed)' : 'Xuôi (Upright)'}
   Keywords: ${c.keywords.join(', ')}
   Ý nghĩa gốc: ${c.meaning}`,
    )
    .join('\n\n');

  return `Trải bài: ${spread.emoji} ${spread.nameVi}
Câu hỏi của người dùng: ${question?.trim() || '(Không có câu hỏi cụ thể — hãy đưa ra thông điệp tổng quát cho thời điểm này)'}

Các lá đã rút:
${cardLines}

Hãy viết phần giải thích chi tiết bằng tiếng Việt theo cấu trúc đã cho.`;
}

function fallbackInterpretation({ question, spread, cards }) {
  const lines = [
    `## 🔮 Tổng quan`,
    ``,
    `Vũ trụ đã gửi đến bạn trải bài **${spread.nameVi}** ${spread.emoji}. ${
      question?.trim()
        ? `Liên quan đến câu hỏi: *"${question.trim()}"*.`
        : 'Đây là thông điệp cho thời điểm hiện tại của bạn.'
    }`,
    ``,
    `## ✨ Từng lá bài`,
    ``,
  ];

  for (const c of cards) {
    lines.push(
      `### ${c.position.label} — ${c.emoji} ${c.nameVi} (${c.reversed ? 'Ngược' : 'Xuôi'})`,
      ``,
      c.meaning,
      ``,
      `**Từ khóa:** ${c.keywords.map((k) => `\`${k}\``).join(' · ')}`,
      ``,
    );
  }

  lines.push(
    `## 🌙 Thông điệp cốt lõi`,
    ``,
    `Hãy lắng nghe trực giác. Các lá bài phản ánh năng lượng đang chảy quanh bạn — không phải định mệnh cứng nhắc, mà là tấm gương để bạn nhìn rõ hơn con đường phía trước.`,
    ``,
    `## 💫 Lời khuyên`,
    ``,
    `- 🧘 Dành vài phút thở sâu và ghi lại cảm xúc khi nhìn các lá bài`,
    `- 📓 Ghi chú trải bài này để so sánh sau 1–2 tuần`,
    `- ✨ Tin vào khả năng lựa chọn của chính bạn`,
    ``,
    `_(Giải thích offline — cấu hình XAI_API_KEY hoặc Ollama để nhận diễn giải AI sâu hơn.)_`,
  );

  return lines.join('\n');
}

async function interpretWithGrok(prompt) {
  const apiKey = process.env.XAI_API_KEY;
  if (!apiKey) return null;

  const client = new OpenAI({
    apiKey,
    baseURL: 'https://api.x.ai/v1',
  });

  const model = process.env.XAI_MODEL || 'grok-4.5';

  const resp = await client.chat.completions.create({
    model,
    messages: [
      { role: 'system', content: SYSTEM_PROMPT },
      { role: 'user', content: prompt },
    ],
    temperature: 0.85,
    max_tokens: 2000,
  });

  return resp.choices?.[0]?.message?.content?.trim() || null;
}

async function interpretWithOllama(prompt) {
  const base = (process.env.OLLAMA_BASE_URL || 'http://127.0.0.1:11434').replace(
    /\/$/,
    '',
  );
  const model = process.env.OLLAMA_MODEL || 'llama3.2';

  try {
    const res = await fetch(`${base}/api/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model,
        stream: false,
        messages: [
          { role: 'system', content: SYSTEM_PROMPT },
          { role: 'user', content: prompt },
        ],
        options: { temperature: 0.85 },
      }),
      signal: AbortSignal.timeout(90_000),
    });

    if (!res.ok) return null;
    const data = await res.json();
    return data?.message?.content?.trim() || null;
  } catch {
    return null;
  }
}

/**
 * Prefer Grok (XAI_API_KEY), then Ollama, then offline deck meanings.
 */
export async function interpretReading(payload) {
  const prompt = buildUserPrompt(payload);
  const prefer = (process.env.AI_PROVIDER || 'auto').toLowerCase();

  let interpretation = null;
  let provider = 'offline';

  if (prefer === 'ollama') {
    interpretation = await interpretWithOllama(prompt);
    if (interpretation) provider = 'ollama';
  } else if (prefer === 'grok' || prefer === 'xai') {
    interpretation = await interpretWithGrok(prompt);
    if (interpretation) provider = 'grok';
  } else {
    // auto: try Grok first, then Ollama
    if (process.env.XAI_API_KEY) {
      try {
        interpretation = await interpretWithGrok(prompt);
        if (interpretation) provider = 'grok';
      } catch (err) {
        console.error('[ai] Grok error:', err.message);
      }
    }
    if (!interpretation) {
      interpretation = await interpretWithOllama(prompt);
      if (interpretation) provider = 'ollama';
    }
  }

  if (!interpretation) {
    interpretation = fallbackInterpretation(payload);
    provider = 'offline';
  }

  return { interpretation, provider };
}
