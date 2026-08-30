export type ConditionId = 'neuf-etiquette' | 'neuf-sans-etiquette' | 'tres-bon' | 'bon' | 'satisfaisant'

export interface Condition {
  id: ConditionId
  /** Libellé exact utilisé par Vinted */
  label: string
  blurb: string
  /** Multiplicateur indicatif appliqué au prix de référence */
  factor: number
}

export const CONDITIONS: Condition[] = [
  {
    id: 'neuf-etiquette',
    label: 'Neuf avec étiquette',
    blurb: "Jamais porté, étiquette d'origine encore attachée.",
    factor: 1,
  },
  {
    id: 'neuf-sans-etiquette',
    label: 'Neuf sans étiquette',
    blurb: 'Jamais porté, sans étiquette. Aucun défaut.',
    factor: 0.9,
  },
  {
    id: 'tres-bon',
    label: 'Très bon état',
    blurb: 'Porté quelques fois, aucune trace visible.',
    factor: 0.75,
  },
  {
    id: 'bon',
    label: 'Bon état',
    blurb: "Porté régulièrement, légères marques d'usage sans gravité.",
    factor: 0.6,
  },
  {
    id: 'satisfaisant',
    label: 'Satisfaisant',
    blurb: "Usure visible détaillée sur les photos, se porte encore très bien.",
    factor: 0.4,
  },
]

export interface CategoryRule {
  /** Catégorie Vinted suggérée (chemin) */
  path: string
  keywords: string[]
  /** Mots-clés de recherche fréquents pour cette famille d'articles */
  tags: string[]
  /** Conseils de mesures à indiquer dans la description */
  measurements: string[]
}

export const CATEGORY_RULES: CategoryRule[] = [
  {
    path: 'Femmes › Manteaux et vestes',
    keywords: ['manteau', 'veste', 'blouson', 'parka', 'trench', 'doudoune', 'bomber', 'perfecto'],
    tags: ['veste', 'manteau', 'mi-saison', 'hiver'],
    measurements: ['Épaules', 'Poitrine (à plat)', 'Longueur dos', 'Manches'],
  },
  {
    path: 'Femmes › Robes',
    keywords: ['robe'],
    tags: ['robe', 'soirée', 'été'],
    measurements: ['Poitrine (à plat)', 'Taille (à plat)', 'Longueur totale'],
  },
  {
    path: 'Femmes › Jeans',
    keywords: ['jean', 'denim', '501', 'mom', 'slim', 'bootcut'],
    tags: ['jean', 'denim', 'taille haute'],
    measurements: ['Tour de taille (à plat)', 'Entrejambe', 'Longueur totale'],
  },
  {
    path: 'Femmes › Pantalons',
    keywords: ['pantalon', 'chino', 'jogging', 'legging', 'short'],
    tags: ['pantalon', 'confort'],
    measurements: ['Tour de taille (à plat)', 'Entrejambe', 'Longueur totale'],
  },
  {
    path: 'Femmes › Sweats et sweats à capuche',
    keywords: ['sweat', 'hoodie', 'capuche', 'pull', 'gilet', 'cardigan'],
    tags: ['sweat', 'hoodie', 'oversize'],
    measurements: ['Poitrine (à plat)', 'Longueur dos', 'Manches'],
  },
  {
    path: 'Femmes › Hauts et t-shirts',
    keywords: ['t-shirt', 'tee', 'top', 'chemise', 'chemisier', 'blouse', 'debardeur', 'débardeur', 'polo'],
    tags: ['t-shirt', 'basique'],
    measurements: ['Poitrine (à plat)', 'Longueur dos'],
  },
  {
    path: 'Femmes › Chaussures',
    keywords: ['basket', 'sneakers', 'bottes', 'bottines', 'sandales', 'escarpins', 'mocassins', 'chaussures'],
    tags: ['chaussures', 'sneakers'],
    measurements: ['Longueur semelle intérieure', 'Hauteur de talon'],
  },
  {
    path: 'Femmes › Sacs',
    keywords: ['sac', 'cabas', 'pochette', 'bandoulière', 'bandouliere', 'tote'],
    tags: ['sac', 'accessoire'],
    measurements: ['Largeur', 'Hauteur', 'Profondeur', 'Anse'],
  },
  {
    path: 'Femmes › Accessoires',
    keywords: ['ceinture', 'écharpe', 'echarpe', 'bonnet', 'casquette', 'foulard', 'bijou', 'montre', 'lunettes'],
    tags: ['accessoire'],
    measurements: ['Dimensions'],
  },
]

export const FALLBACK_CATEGORY: CategoryRule = {
  path: 'Femmes › Vêtements',
  keywords: [],
  tags: ['mode', 'seconde main'],
  measurements: ['Poitrine (à plat)', 'Longueur totale'],
}

/** Marques les plus recherchées sur Vinted, pour l'autocomplétion. */
export const POPULAR_BRANDS = [
  'Zara',
  'H&M',
  'Bershka',
  'Mango',
  'Pull & Bear',
  'Stradivarius',
  'Shein',
  'Nike',
  'Adidas',
  'Levi\u2019s',
  'The North Face',
  'Carhartt',
  'Ralph Lauren',
  'Tommy Hilfiger',
  'Lacoste',
  'Sandro',
  'Maje',
  'Kiabi',
  'Jennyfer',
  'Uniqlo',
  'Sézane',
  'Nike ACG',
  'Vans',
  'Converse',
  'New Balance',
  'Jacquemus',
  'Massimo Dutti',
  'Décathlon',
]

export const SIZES = [
  'XXS',
  'XS',
  'S',
  'M',
  'L',
  'XL',
  'XXL',
  '32',
  '34',
  '36',
  '38',
  '40',
  '42',
  '44',
  '46',
  '48',
  '36 (chaussures)',
  '37 (chaussures)',
  '38 (chaussures)',
  '39 (chaussures)',
  '40 (chaussures)',
  '41 (chaussures)',
  '42 (chaussures)',
  '43 (chaussures)',
  '44 (chaussures)',
  'Taille unique',
]

export const COLORS = [
  'Noir',
  'Blanc',
  'Gris',
  'Beige',
  'Marron',
  'Bleu',
  'Bleu marine',
  'Vert',
  'Kaki',
  'Jaune',
  'Orange',
  'Rouge',
  'Rose',
  'Violet',
  'Multicolore',
]
