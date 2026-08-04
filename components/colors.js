export const COLOR_MAP = {
  green: { bg: '#234B36', tint: '#E4EAE0', text: '#234B36' },
  green2: { bg: '#2F6247', tint: '#E4EAE0', text: '#2F6247' },
  red: { bg: '#A23A22', tint: '#F3E1D6', text: '#A23A22' },
  ink: { bg: '#211C15', tint: '#EFEAD9', text: '#211C15' },
  gold: { bg: '#8A6B1D', tint: '#F2E8CC', text: '#8A6B1D' },
};

export function colorFor(key) {
  return COLOR_MAP[key] || COLOR_MAP.green;
}
