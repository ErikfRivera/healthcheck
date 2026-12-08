/**
 * Line icons for the editorial system (BRAND.md §5): one 24×24 stroke path
 * each, drawn at 1.2–2px in a condition's ink color. They stand in for
 * product photography until real photos exist; they illustrate, they never
 * claim anything about a product.
 *
 * Keys are the `thumb` short names in catalog.ts, plus one per condition.
 */
export const icons: Record<string, string> = {
  /* conditions */
  diabetes: 'M12 3c3.5 4.6 6 8.1 6 11a6 6 0 0 1-12 0c0-2.9 2.5-6.4 6-11z',
  'foot-neuropathy': 'M8 21c-2.5 0-3.5-3-3-7s2-8 5-8 3.5 3 3 6-1 5 0 6 3 3-1 3zM15 4.6a1.2 1.2 0 1 0 0-.1M17.6 6.4a1 1 0 1 0 0-.1M19.4 9a.9.9 0 1 0 0-.1',
  'back-pain': 'M12 2v20M8.5 5h7M8 9.5h8M8 14h8M8.5 18.5h7',
  'heart-health': 'M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z',
  'joint-pain': 'M9 2v8M15 2v8M9 14v8M15 14v8M7 12a5 5 0 0 1 10 0',
  sleep: 'M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z',
  'bone-health': 'M7.5 9.5l7 7M6 4a2.5 2.5 0 0 0-2 4 2.5 2.5 0 0 0 3.5 1.5M18 20a2.5 2.5 0 0 0 2-4 2.5 2.5 0 0 0-3.5-1.5M4 6a2.5 2.5 0 0 1 4-2M20 18a2.5 2.5 0 0 1-4 2',
  'cancer-screening': 'M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3M12 8v8M8 12h8',

  /* products */
  CGM: 'M12 6a6 6 0 1 0 0 12 6 6 0 0 0 0-12zM12 10a2 2 0 1 0 0 4 2 2 0 0 0 0-4z',
  Meter: 'M7 3h10v18H7zM9.5 7h5v4h-5zM12 15v2',
  Socks: 'M9 3h6v9l3 4a3 3 0 0 1-2.5 5H10a4 4 0 0 1-4-4v-1l3-4zM9 6h6',
  A1C: 'M9 3h6M10 3v13a2 2 0 0 0 4 0V3M10 10h4',
  Shoes: 'M3 16v-3l5-1 3-4 3 3 4 1 3 2v2zM3 16h18v3H3z',
  Light: 'M12 3v2M5.6 5.6l1.4 1.4M3 12h2M18.4 5.6L17 7M21 12h-2M8 12a4 4 0 1 1 8 0c0 2-2 3-2 5h-4c0-2-2-3-2-5zM10 20h4',
  Cream: 'M8 9h8v12H8zM10 9V6h4v3M10 3h4v3h-4z',
  Massage: 'M4 15c0-4 3-7 8-7s8 3 8 7v3H4zM8 12v2M12 11v3M16 12v2',
  TENS: 'M5 6h14v12H5zM9 10v4M15 10v4M12 6V3',
  Bed: 'M3 18V8M3 14h18v4M7 11h4M21 14v-2a3 3 0 0 0-3-3h-5v5',
  Lumbar: 'M6 5c4 1 8 1 12 0 1 4 1 10 0 14-4-1-8-1-12 0-1-4-1-10 0-14z',
  Brace: 'M8 3c0 4 2 6 4 6s4-2 4-6M6 21c0-6 2-9 6-9s6 3 6 9',
  BP: 'M4 9h11v6H4zM15 12h3a3 3 0 1 0 3-3M8 9v6',
  ECG: 'M8 6h8v12H8zM9 6l1-3h4l1 3M9 18l1 3h4l1-3M10 12h1l1-2 1 4 1-2h1',
  Knee: 'M9 2v7l-2 4 2 4v5M15 2v7l2 4-2 4v5M9.5 13h5',
  Gluco: 'M7 10a5 5 0 0 1 10 0v4a5 5 0 0 1-10 0zM7 12h10',
  Heat: 'M5 8h14v10H5zM9 4c-1 1 1 2 0 3M12 4c-1 1 1 2 0 3M15 4c-1 1 1 2 0 3',
  Ring: 'M12 5a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z',
  Snore: 'M4 15c2-4 5-6 8-6s6 2 8 6M8 15c1 2 2.5 3 4 3s3-1 4-3M14 4h4l-4 4h4',
  Mel: 'M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5zM16 4h3l-3 3h3',
  /* a capsule split in two */
  Mg: 'M10.5 20.5a4.95 4.95 0 0 1-7-7l6-6a4.95 4.95 0 0 1 7 7zM7.5 10.5l6 6',
  'Vit D': 'M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16zM12 4v16M6.5 7.5l11 9',
  Alert: 'M12 3a5 5 0 0 1 5 5v5l2 3H5l2-3V8a5 5 0 0 1 5-5zM10 19a2 2 0 0 0 4 0',
  MRI: 'M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16zM12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM2 21h20',
  CT: 'M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM2 21h20',
  DEXA: 'M4 20h16M6 20V9h12v11M9 9V6h6v3M10 13h4',
  Skin: 'M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16zM9 10h.01M14 9h.01M11 14h.01M15 14h.01',
  Labs: 'M9 3h6M10 3v13a2 2 0 0 0 4 0V3M10 10h4M5 21h14',

  /* advertise page */
  page: 'M7 3h7l4 4v14H7zM14 3v4h4M10 12h5M10 16h5',
  book: 'M4 5h6a2 2 0 0 1 2 2v13a2 2 0 0 0-2-2H4zM20 5h-6a2 2 0 0 0-2 2v13a2 2 0 0 1 2-2h6z',
  grid: 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z',
  target: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zM12 11a1 1 0 1 0 0 2 1 1 0 0 0 0-2z',
  layers: 'M12 3l9 5-9 5-9-5zM3 13l9 5 9-5',
  shield: 'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM8.5 12l2.5 2.5 4.5-5',
  person: 'M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM4 21c0-4 3.5-7 8-7s8 3 8 7',

  /* social profiles (footer) */
  facebook: 'M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z',
  linkedin: 'M6 2h12a4 4 0 0 1 4 4v12a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V6a4 4 0 0 1 4-4zM8 11v6M8 7.5h.01M12 17v-6M12 14a2.5 2.5 0 0 1 5 0v3',
  instagram: 'M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zM16 11.4A4 4 0 1 1 12.6 8 4 4 0 0 1 16 11.4zM17.5 6.5h.01',
};

export const icon = (key: string) => icons[key] ?? icons['cancer-screening'];

/**
 * Each condition owns a pale tint (the thumbnail field) and an ink (its icon
 * and links). Every ink clears 4.5:1 on its own tint and on white.
 */
export const tones: Record<string, { tint: string; ink: string }> = {
  diabetes: { tint: '#e3edf9', ink: '#1f4f8a' },
  'foot-neuropathy': { tint: '#f4e9dc', ink: '#7a4a17' },
  'back-pain': { tint: '#e6f2ec', ink: '#1e5c43' },
  'heart-health': { tint: '#fbe4e4', ink: '#9b1c24' },
  'joint-pain': { tint: '#efe8f6', ink: '#55337f' },
  sleep: { tint: '#e4e8f6', ink: '#2d3b7a' },
  'bone-health': { tint: '#f1efe6', ink: '#5c5520' },
  'cancer-screening': { tint: '#e3f1f0', ink: '#0f6b5c' },
};
export const defaultTone = tones['cancer-screening'];
