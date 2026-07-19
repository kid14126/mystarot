/**
 * Full 78-card Rider–Waite style Tarot deck with Vietnamese names & meanings.
 */

const MAJOR = [
  {
    id: 'major-0',
    name: 'The Fool',
    nameVi: 'Kẻ Khờ',
    arcana: 'major',
    number: 0,
    emoji: '🃏',
    suit: null,
    upright: {
      keywords: ['khởi đầu', 'tự do', 'phiêu lưu', 'tin tưởng'],
      meaning:
        'Bước vào hành trình mới với tâm hồn trong sáng. Hãy dám mạo hiểm và tin vào vũ trụ.',
    },
    reversed: {
      keywords: ['bốc đồng', 'liều lĩnh', 'thiếu chuẩn bị'],
      meaning:
        'Cần cẩn trọng hơn. Đừng lao vào mù quáng — hãy nhìn lại trước khi bước tiếp.',
    },
  },
  {
    id: 'major-1',
    name: 'The Magician',
    nameVi: 'Pháp Sư',
    arcana: 'major',
    number: 1,
    emoji: '🪄',
    suit: null,
    upright: {
      keywords: ['ý chí', 'sáng tạo', 'kỹ năng', 'biểu hiện'],
      meaning:
        'Bạn có đủ công cụ để biến ý tưởng thành hiện thực. Hành động có chủ đích sẽ mang lại kết quả.',
    },
    reversed: {
      keywords: ['thao túng', 'lãng phí tài năng', 'thiếu tập trung'],
      meaning:
        'Năng lượng bị phân tán hoặc dùng sai mục đích. Tập trung lại sức mạnh của bạn.',
    },
  },
  {
    id: 'major-2',
    name: 'The High Priestess',
    nameVi: 'Nữ Tư Tế',
    arcana: 'major',
    number: 2,
    emoji: '🌙',
    suit: null,
    upright: {
      keywords: ['trực giác', 'bí ẩn', 'nội tâm', 'tiềm thức'],
      meaning:
        'Lắng nghe tiếng nói bên trong. Câu trả lời không nằm ở bên ngoài mà ở trong bạn.',
    },
    reversed: {
      keywords: ['bỏ qua trực giác', 'bí mật', 'mất kết nối'],
      meaning:
        'Bạn đang phớt lờ dấu hiệu nội tâm. Hãy dành không gian tĩnh lặng để nghe lại mình.',
    },
  },
  {
    id: 'major-3',
    name: 'The Empress',
    nameVi: 'Nữ Hoàng',
    arcana: 'major',
    number: 3,
    emoji: '👑',
    suit: null,
    upright: {
      keywords: ['nuôi dưỡng', 'dồi dào', 'vẻ đẹp', 'sáng tạo'],
      meaning:
        'Thời kỳ sung túc và chăm sóc. Hãy trân trọng sự phong phú trong cuộc sống và sáng tạo.',
    },
    reversed: {
      keywords: ['phụ thuộc', 'bế tắc sáng tạo', 'bỏ bê bản thân'],
      meaning:
        'Cần tự chăm sóc mình nhiều hơn. Đừng cạn kiệt vì chỉ cho đi mà không nhận lại.',
    },
  },
  {
    id: 'major-4',
    name: 'The Emperor',
    nameVi: 'Hoàng Đế',
    arcana: 'major',
    number: 4,
    emoji: '⚔️',
    suit: null,
    upright: {
      keywords: ['cấu trúc', 'quyền lực', 'ổn định', 'lãnh đạo'],
      meaning:
        'Xây dựng nền tảng vững chắc. Kỷ luật và trật tự sẽ giúp bạn đạt mục tiêu.',
    },
    reversed: {
      keywords: ['độc đoán', 'cứng nhắc', 'mất kiểm soát'],
      meaning:
        'Tránh kiểm soát quá mức. Linh hoạt hơn sẽ mang lại sự cân bằng cần thiết.',
    },
  },
  {
    id: 'major-5',
    name: 'The Hierophant',
    nameVi: 'Giáo Hoàng',
    arcana: 'major',
    number: 5,
    emoji: '📿',
    suit: null,
    upright: {
      keywords: ['truyền thống', 'học hỏi', 'niềm tin', 'mentor'],
      meaning:
        'Tìm sự hướng dẫn từ người thầy hoặc hệ thống giá trị. Học hỏi mang lại sự vững vàng.',
    },
    reversed: {
      keywords: ['nổi loạn', 'dogma', 'tự do tư tưởng'],
      meaning:
        'Đã đến lúc tự đặt câu hỏi về quy tắc cũ. Hãy tìm con đường phù hợp với bạn.',
    },
  },
  {
    id: 'major-6',
    name: 'The Lovers',
    nameVi: 'Người Yêu',
    arcana: 'major',
    number: 6,
    emoji: '💕',
    suit: null,
    upright: {
      keywords: ['tình yêu', 'lựa chọn', 'hài hòa', 'giá trị'],
      meaning:
        'Mối liên kết sâu sắc hoặc quyết định quan trọng dựa trên trái tim và giá trị cốt lõi.',
    },
    reversed: {
      keywords: ['bất hòa', 'lựa chọn sai', 'mất cân bằng'],
      meaning:
        'Mâu thuẫn nội tâm hoặc quan hệ. Hãy làm rõ điều bạn thực sự muốn trước khi chọn.',
    },
  },
  {
    id: 'major-7',
    name: 'The Chariot',
    nameVi: 'Cỗ Xe',
    arcana: 'major',
    number: 7,
    emoji: '🏇',
    suit: null,
    upright: {
      keywords: ['ý chí', 'chiến thắng', 'kiểm soát', 'tiến lên'],
      meaning:
        'Tập trung và quyết tâm sẽ đưa bạn vượt qua chướng ngại. Hãy nắm tay lái vững vàng.',
    },
    reversed: {
      keywords: ['mất phương hướng', 'hung hăng', 'thiếu kiểm soát'],
      meaning:
        'Năng lượng bị phân tán. Cần xác định lại hướng đi trước khi lao tiếp.',
    },
  },
  {
    id: 'major-8',
    name: 'Strength',
    nameVi: 'Sức Mạnh',
    arcana: 'major',
    number: 8,
    emoji: '🦁',
    suit: null,
    upright: {
      keywords: ['can đảm', 'kiên nhẫn', 'lòng trắc ẩn', 'tự chủ'],
      meaning:
        'Sức mạnh thật sự đến từ sự dịu dàng và kiên nhẫn, không phải cưỡng bức.',
    },
    reversed: {
      keywords: ['tự nghi', 'yếu đuối', 'bốc đồng'],
      meaning:
        'Hãy tin vào nội lực của mình. Đừng để nỗi sợ che mờ sức mạnh thật sự.',
    },
  },
  {
    id: 'major-9',
    name: 'The Hermit',
    nameVi: 'Ẩn Sĩ',
    arcana: 'major',
    number: 9,
    emoji: '🏔️',
    suit: null,
    upright: {
      keywords: ['nội quán', 'cô đơn có ích', 'trí tuệ', 'tìm đường'],
      meaning:
        'Rút lui tạm thời để tìm câu trả lời bên trong. Ánh đèn của bạn sẽ soi đường cho chính mình.',
    },
    reversed: {
      keywords: ['cô lập', 'mất hướng', 'từ chối giúp đỡ'],
      meaning:
        'Đừng đóng cửa quá lâu. Có thể đã đến lúc chia sẻ và kết nối lại.',
    },
  },
  {
    id: 'major-10',
    name: 'Wheel of Fortune',
    nameVi: 'Bánh Xe Số Phận',
    arcana: 'major',
    number: 10,
    emoji: '🎡',
    suit: null,
    upright: {
      keywords: ['vận may', 'chu kỳ', 'thay đổi', 'định mệnh'],
      meaning:
        'Vòng quay số phận đang chuyển. Hãy sẵn sàng đón nhận cơ hội và thay đổi.',
    },
    reversed: {
      keywords: ['xui xẻo tạm thời', 'chống lại thay đổi'],
      meaning:
        'Giai đoạn khó khăn sẽ qua. Đừng cố giữ những gì đang rời đi.',
    },
  },
  {
    id: 'major-11',
    name: 'Justice',
    nameVi: 'Công Lý',
    arcana: 'major',
    number: 11,
    emoji: '⚖️',
    suit: null,
    upright: {
      keywords: ['công bằng', 'sự thật', 'trách nhiệm', 'nhân quả'],
      meaning:
        'Mọi hành động đều có hậu quả. Hãy sống trung thực và chịu trách nhiệm.',
    },
    reversed: {
      keywords: ['bất công', 'thiên vị', 'trốn tránh'],
      meaning:
        'Có thể đang né tránh trách nhiệm hoặc cảm thấy bị đối xử không công bằng.',
    },
  },
  {
    id: 'major-12',
    name: 'The Hanged Man',
    nameVi: 'Người Bị Treo',
    arcana: 'major',
    number: 12,
    emoji: '🙃',
    suit: null,
    upright: {
      keywords: ['hy sinh', 'góc nhìn mới', 'tạm dừng', 'buông bỏ'],
      meaning:
        'Đôi khi phải dừng lại và nhìn mọi thứ từ góc độ khác. Buông bỏ mang lại sự giải phóng.',
    },
    reversed: {
      keywords: ['trì hoãn vô ích', 'cứng đầu', 'hy sinh thừa'],
      meaning:
        'Đừng hy sinh vô nghĩa. Hành động có thể tốt hơn việc chờ đợi mãi.',
    },
  },
  {
    id: 'major-13',
    name: 'Death',
    nameVi: 'Cái Chết',
    arcana: 'major',
    number: 13,
    emoji: '🦋',
    suit: null,
    upright: {
      keywords: ['chuyển hóa', 'kết thúc', 'tái sinh', 'buông bỏ'],
      meaning:
        'Không phải cái chết thật — mà là kết thúc để bắt đầu mới. Hãy để cái cũ ra đi.',
    },
    reversed: {
      keywords: ['sợ thay đổi', 'bám víu', 'trì trệ'],
      meaning:
        'Bạn đang bám lấy những gì đã hết hạn. Thay đổi là điều cần thiết.',
    },
  },
  {
    id: 'major-14',
    name: 'Temperance',
    nameVi: 'Tiết Chế',
    arcana: 'major',
    number: 14,
    emoji: '⚗️',
    suit: null,
    upright: {
      keywords: ['cân bằng', 'hài hòa', 'kiên nhẫn', 'chữa lành'],
      meaning:
        'Tìm điểm giữa. Hòa trộn các yếu tố trong cuộc sống một cách từ tốn và khôn ngoan.',
    },
    reversed: {
      keywords: ['mất cân bằng', 'thái quá', 'thiếu kiên nhẫn'],
      meaning:
        'Cần điều chỉnh lại nhịp sống. Tránh cực đoan ở bất kỳ phía nào.',
    },
  },
  {
    id: 'major-15',
    name: 'The Devil',
    nameVi: 'Ác Quỷ',
    arcana: 'major',
    number: 15,
    emoji: '😈',
    suit: null,
    upright: {
      keywords: ['ràng buộc', 'cám dỗ', 'vật chất', 'bóng tối'],
      meaning:
        'Nhận diện những xiềng xích — thói quen, nỗi sợ, hoặc dục vọng — đang kìm hãm bạn.',
    },
    reversed: {
      keywords: ['giải phóng', 'thoát khỏi', 'nhận thức'],
      meaning:
        'Bạn đang phá vỡ những ràng buộc. Tự do đang trong tầm tay.',
    },
  },
  {
    id: 'major-16',
    name: 'The Tower',
    nameVi: 'Tòa Tháp',
    arcana: 'major',
    number: 16,
    emoji: '🗼',
    suit: null,
    upright: {
      keywords: ['đổ vỡ', 'bất ngờ', 'thức tỉnh', 'giải phóng'],
      meaning:
        'Cấu trúc cũ sụp đổ. Dù sốc, đây là cơ hội để xây dựng chân thực hơn.',
    },
    reversed: {
      keywords: ['tránh khủng hoảng', 'sợ thay đổi', 'đổ vỡ chậm'],
      meaning:
        'Bạn có thể đang trì hoãn một sự sụp đổ cần thiết. Đối diện sẽ nhẹ nhàng hơn.',
    },
  },
  {
    id: 'major-17',
    name: 'The Star',
    nameVi: 'Ngôi Sao',
    arcana: 'major',
    number: 17,
    emoji: '⭐',
    suit: null,
    upright: {
      keywords: ['hy vọng', 'chữa lành', 'niềm tin', 'cảm hứng'],
      meaning:
        'Ánh sáng sau bão. Hãy tin vào tương lai và để hy vọng dẫn lối.',
    },
    reversed: {
      keywords: ['mất hy vọng', 'hoài nghi', 'mệt mỏi'],
      meaning:
        'Niềm tin đang lung lay. Hãy tìm lại nguồn cảm hứng nhỏ bé mỗi ngày.',
    },
  },
  {
    id: 'major-18',
    name: 'The Moon',
    nameVi: 'Mặt Trăng',
    arcana: 'major',
    number: 18,
    emoji: '🌕',
    suit: null,
    upright: {
      keywords: ['ảo tưởng', 'sợ hãi', 'tiềm thức', 'mơ hồ'],
      meaning:
        'Mọi thứ không như vẻ ngoài. Hãy tin trực giác nhưng kiểm chứng nỗi sợ.',
    },
    reversed: {
      keywords: ['sáng tỏ', 'vượt qua sợ', 'giải ảo'],
      meaning:
        'Sương mù đang tan. Sự thật dần hiện ra rõ ràng hơn.',
    },
  },
  {
    id: 'major-19',
    name: 'The Sun',
    nameVi: 'Mặt Trời',
    arcana: 'major',
    number: 19,
    emoji: '☀️',
    suit: null,
    upright: {
      keywords: ['niềm vui', 'thành công', 'rạng rỡ', 'sức sống'],
      meaning:
        'Năng lượng tích cực dồi dào. Thành công và hạnh phúc đang tỏa sáng.',
    },
    reversed: {
      keywords: ['tạm thời u ám', 'tự tin thấp', 'chậm trễ'],
      meaning:
        'Ánh nắng sẽ trở lại. Đừng để mây tạm thời che mờ niềm vui của bạn.',
    },
  },
  {
    id: 'major-20',
    name: 'Judgement',
    nameVi: 'Phán Xét',
    arcana: 'major',
    number: 20,
    emoji: '📯',
    suit: null,
    upright: {
      keywords: ['thức tỉnh', 'tha thứ', 'gọi hồn', 'đánh giá'],
      meaning:
        'Lời gọi thức tỉnh. Nhìn lại quá khứ với lòng từ bi và bước vào chương mới.',
    },
    reversed: {
      keywords: ['tự nghi', 'trì hoãn', 'phán xét khắc nghiệt'],
      meaning:
        'Đừng quá khắt khe với bản thân. Tha thứ là chìa khóa để tiến về phía trước.',
    },
  },
  {
    id: 'major-21',
    name: 'The World',
    nameVi: 'Thế Giới',
    arcana: 'major',
    number: 21,
    emoji: '🌍',
    suit: null,
    upright: {
      keywords: ['hoàn thành', 'toàn vẹn', 'thành tựu', 'chu kỳ khép'],
      meaning:
        'Một chu kỳ trọn vẹn đã khép lại. Bạn đã trưởng thành và sẵn sàng cho điều lớn hơn.',
    },
    reversed: {
      keywords: ['chưa xong', 'mắc kẹt', 'thiếu khép lại'],
      meaning:
        'Còn vài việc cần hoàn tất trước khi bước sang giai mới. Đừng vội.',
    },
  },
];

const SUITS = [
  {
    suit: 'wands',
    suitVi: 'Gậy',
    emoji: '🔥',
    element: 'Lửa',
    theme: 'năng lượng, đam mê, sáng tạo, hành động',
  },
  {
    suit: 'cups',
    suitVi: 'Cốc',
    emoji: '💧',
    element: 'Nước',
    theme: 'cảm xúc, tình yêu, trực giác, quan hệ',
  },
  {
    suit: 'swords',
    suitVi: 'Kiếm',
    emoji: '⚔️',
    element: 'Khí',
    theme: 'tư duy, xung đột, sự thật, quyết định',
  },
  {
    suit: 'pentacles',
    suitVi: 'Đồng Xu',
    emoji: '🪙',
    element: 'Đất',
    theme: 'vật chất, công việc, cơ thể, ổn định',
  },
];

const RANK_DATA = [
  {
    rank: 'ace',
    name: 'Ace',
    nameVi: 'Át',
    number: 1,
    upright: ['khởi đầu mới', 'tiềm năng thuần khiết', 'cơ hội'],
    reversed: ['cơ hội bỏ lỡ', 'chậm trễ', 'năng lượng bị chặn'],
  },
  {
    rank: 'two',
    name: 'Two',
    nameVi: 'Hai',
    number: 2,
    upright: ['cân bằng', 'lựa chọn', 'hợp tác'],
    reversed: ['mất cân bằng', 'do dự', 'chia rẽ'],
  },
  {
    rank: 'three',
    name: 'Three',
    nameVi: 'Ba',
    number: 3,
    upright: ['phát triển', 'hợp lực', 'kết quả ban đầu'],
    reversed: ['chậm tiến', 'thiếu phối hợp', 'tán lạc'],
  },
  {
    rank: 'four',
    name: 'Four',
    nameVi: 'Bốn',
    number: 4,
    upright: ['ổn định', 'nền tảng', 'nghỉ ngơi'],
    reversed: ['bế tắc', 'cứng nhắc', 'không chắc chắn'],
  },
  {
    rank: 'five',
    name: 'Five',
    nameVi: 'Năm',
    number: 5,
    upright: ['thách thức', 'xung đột', 'thay đổi khó'],
    reversed: ['hòa giải', 'hồi phục', 'buông tranh chấp'],
  },
  {
    rank: 'six',
    name: 'Six',
    nameVi: 'Sáu',
    number: 6,
    upright: ['hài hòa', 'chiến thắng', 'hỗ trợ'],
    reversed: ['mất cân bằng', 'tự mãn', 'quá khứ bám víu'],
  },
  {
    rank: 'seven',
    name: 'Seven',
    nameVi: 'Bảy',
    number: 7,
    upright: ['thử thách', 'kiên trì', 'đánh giá'],
    reversed: ['bỏ cuộc sớm', 'thiếu tin', 'mất phương hướng'],
  },
  {
    rank: 'eight',
    name: 'Eight',
    nameVi: 'Tám',
    number: 8,
    upright: ['chuyển động', 'tiến bộ', 'thành thạo'],
    reversed: ['trì trệ', 'lãng phí', 'hỗn loạn'],
  },
  {
    rank: 'nine',
    name: 'Nine',
    nameVi: 'Chín',
    number: 9,
    upright: ['gần hoàn thành', 'sức bền', 'tự lập'],
    reversed: ['kiệt sức', 'cô lập', 'lo âu'],
  },
  {
    rank: 'ten',
    name: 'Ten',
    nameVi: 'Mười',
    number: 10,
    upright: ['hoàn tất', 'gánh nặng hoặc thành tựu', 'chu kỳ'],
    reversed: ['buông gánh', 'phá vỡ', 'cần giải phóng'],
  },
  {
    rank: 'page',
    name: 'Page',
    nameVi: 'Người Đưa Tin',
    number: 11,
    upright: ['tin tức', 'tò mò', 'học hỏi'],
    reversed: ['tin xấu', 'thiếu chín chắn', 'trì hoãn'],
  },
  {
    rank: 'knight',
    name: 'Knight',
    nameVi: 'Hiệp Sĩ',
    number: 12,
    upright: ['hành động', 'theo đuổi', 'nhiệt huyết'],
    reversed: ['bốc đồng', 'thiếu định hướng', 'cực đoan'],
  },
  {
    rank: 'queen',
    name: 'Queen',
    nameVi: 'Nữ Hoàng',
    number: 13,
    upright: ['thành thạo cảm xúc/nội lực', 'nuôi dưỡng', 'trực giác'],
    reversed: ['bất ổn', 'kiểm soát', 'thiếu tự tin'],
  },
  {
    rank: 'king',
    name: 'King',
    nameVi: 'Nhà Vua',
    number: 14,
    upright: ['làm chủ', 'lãnh đạo', 'trưởng thành'],
    reversed: ['lạm quyền', 'cứng nhắc', 'thiếu chín chắn'],
  },
];

function buildMinorArcana() {
  const cards = [];
  for (const s of SUITS) {
    for (const r of RANK_DATA) {
      const uprightMeaning = `Năng lượng ${s.theme}. ${r.upright.join(', ')}. Hãy chú ý đến khía cạnh ${s.element.toLowerCase()} trong câu hỏi của bạn.`;
      const reversedMeaning = `Năng lượng ${s.theme} bị đảo ngược hoặc nội tại. ${r.reversed.join(', ')}. Cần điều chỉnh cách bạn xử lý ${s.element.toLowerCase()}.`;

      cards.push({
        id: `minor-${s.suit}-${r.rank}`,
        name: `${r.name} of ${s.suit.charAt(0).toUpperCase() + s.suit.slice(1)}`,
        nameVi: `${r.nameVi} ${s.suitVi}`,
        arcana: 'minor',
        number: r.number,
        emoji: s.emoji,
        suit: s.suit,
        suitVi: s.suitVi,
        element: s.element,
        upright: {
          keywords: r.upright,
          meaning: uprightMeaning,
        },
        reversed: {
          keywords: r.reversed,
          meaning: reversedMeaning,
        },
      });
    }
  }
  return cards;
}

export const TAROT_DECK = [...MAJOR, ...buildMinorArcana()];

export const SPREADS = {
  single: {
    id: 'single',
    name: 'Một lá',
    nameVi: 'Một Lá Bài',
    emoji: '🔮',
    count: 1,
    positions: [{ key: 'core', label: 'Cốt lõi', labelEn: 'Core message' }],
  },
  three: {
    id: 'three',
    name: 'Ba lá',
    nameVi: 'Quá Khứ – Hiện Tại – Tương Lai',
    emoji: '✨',
    count: 3,
    positions: [
      { key: 'past', label: 'Quá khứ', labelEn: 'Past' },
      { key: 'present', label: 'Hiện tại', labelEn: 'Present' },
      { key: 'future', label: 'Tương lai', labelEn: 'Future' },
    ],
  },
  love: {
    id: 'love',
    name: 'Tình yêu',
    nameVi: 'Trải Bài Tình Cảm',
    emoji: '💖',
    count: 3,
    positions: [
      { key: 'you', label: 'Bạn', labelEn: 'You' },
      { key: 'other', label: 'Đối phương', labelEn: 'The other' },
      { key: 'path', label: 'Con đường', labelEn: 'The path' },
    ],
  },
  decision: {
    id: 'decision',
    name: 'Quyết định',
    nameVi: 'Hai Lựa Chọn',
    emoji: '⚖️',
    count: 3,
    positions: [
      { key: 'optionA', label: 'Lựa chọn A', labelEn: 'Option A' },
      { key: 'optionB', label: 'Lựa chọn B', labelEn: 'Option B' },
      { key: 'advice', label: 'Lời khuyên', labelEn: 'Advice' },
    ],
  },
};

export function getSpread(spreadId) {
  return SPREADS[spreadId] || SPREADS.three;
}
