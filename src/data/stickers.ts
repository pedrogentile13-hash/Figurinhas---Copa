import { Sticker, StickerCategory } from '@/types';

const countries = [
  'Argentina', 'Austrália', 'Áustria', 'Bélgica', 'Brasil', 'Bulgária', 'Canadá',
  'Chile', 'China', 'Colômbia', 'Croácia', 'Dinamarca', 'Egito', 'Emirados Árabes',
  'Escócia', 'Espanha', 'EUA', 'Filipinas', 'Finlândia', 'França', 'Gana', 'Grécia',
  'Holanda', 'Honduras', 'Hong Kong', 'Hungria', 'Índia', 'Indonésia', 'Inglaterra',
  'Irã', 'Irlanda', 'Israel', 'Itália', 'Japão', 'Jordânia', 'Lituânia', 'Luxemburgo',
  'Marrocos', 'México', 'Noruega', 'Nova Zelândia', 'Polônia', 'Portugal', 'Qatar',
  'República Checa', 'República Democrática do Congo', 'Romênia', 'Rússia', 'Sérvia',
  'Singapura', 'Suécia', 'Suíça', 'Tailândia', 'Taiwan', 'Turquia', 'Ucrânia',
  'Uruguai', 'Vietnã'
];

const historyTopics = [
  'Origens do Futebol',
  'Primeiras Copas do Mundo',
  'Era de Ouro do Futebol',
  'Revoluções Táticas',
  'Grandes Jogadores',
  'Momentos Épicos',
  'Técnicos Legendários',
  'Rivalidades Históricas',
  'Gols Memoráveis',
  'Campanhas Inesperadas'
];

function generateStickers(): Sticker[] {
  const stickers: Sticker[] = [];
  let id = 0;

  // Especiais (0-4): 5 figurinhas
  const especiais: Sticker[] = [
    { id: id++, number: 1, name: 'Mascote Copa 2026', category: 'especiais', imageUrl: 'mascot', rarity: 'rara' },
    { id: id++, number: 2, name: 'Logo Copa 2026', category: 'especiais', imageUrl: 'logo', rarity: 'rara' },
    { id: id++, number: 3, name: 'Bola Oficial', category: 'especiais', imageUrl: 'ball', rarity: 'rara' },
    { id: id++, number: 4, name: 'Troféu Copa', category: 'especiais', imageUrl: 'trophy', rarity: 'brilhante' },
    { id: id++, number: 5, name: 'Premiação Especial', category: 'especiais', imageUrl: 'award', rarity: 'brilhante' }
  ];
  stickers.push(...especiais);

  // Bola e Países (5-265): Bola + 64 países (imagina que cada país tem ~4 cards)
  // Primeiro a bola
  stickers.push({
    id: id++,
    number: 6,
    name: 'Bola Oficial 2026',
    category: 'bola-paises',
    imageUrl: 'ball-official',
    rarity: 'rara'
  });

  // Países (64 × 4 = 256 stickers)
  let countryNumber = 7;
  for (const country of countries) {
    // Cada país tem 4 cards: bandeira, jogador, estádio, uniforme
    const countryCards = [
      { name: `${country} - Bandeira`, rarity: 'normal' as const },
      { name: `${country} - Jogador Destaque`, rarity: 'normal' as const },
      { name: `${country} - Estádio`, rarity: 'normal' as const },
      { name: `${country} - Uniforme`, rarity: 'normal' as const }
    ];

    for (const card of countryCards) {
      stickers.push({
        id: id++,
        number: countryNumber++,
        name: card.name,
        category: 'bola-paises',
        imageUrl: `country-${country.toLowerCase().replace(' ', '-')}-${card.name.split('-')[1].trim()}`,
        rarity: card.rarity
      });
    }
  }

  // História (269-980): 10 tópicos × 71 cards cada
  let historyNumber = countryNumber;
  for (let topicIdx = 0; topicIdx < historyTopics.length; topicIdx++) {
    const topic = historyTopics[topicIdx];
    // Cada tópico tem 71 stickers (com distribuição de raridades)
    for (let i = 1; i <= 71; i++) {
      let rarity: 'normal' | 'rara' | 'brilhante' = 'normal';
      if (i > 65) rarity = 'rara'; // Últimas 6 são raras
      if (i > 69) rarity = 'brilhante'; // Últimas 2 são brilhantes

      stickers.push({
        id: id++,
        number: historyNumber++,
        name: `${topic} #${i}`,
        category: 'historia',
        imageUrl: `history-${topicIdx + 1}-${i}`,
        rarity: rarity
      });
    }
  }

  return stickers;
}

export const STICKERS: Sticker[] = generateStickers();

export const STICKER_CATEGORIES: Record<StickerCategory, { name: string; range: [number, number]; icon: string }> = {
  especiais: {
    name: 'Especiais',
    range: [1, 5],
    icon: '⭐'
  },
  'bola-paises': {
    name: 'Bola e Países',
    range: [6, 265],
    icon: '🌍'
  },
  historia: {
    name: 'História',
    range: [266, 980],
    icon: '📚'
  }
};

export function getCategoryName(category: StickerCategory): string {
  return STICKER_CATEGORIES[category].name;
}

export function getStickersByCategory(category: StickerCategory): Sticker[] {
  const [min, max] = STICKER_CATEGORIES[category].range;
  return STICKERS.filter(s => s.number >= min && s.number <= max);
}
