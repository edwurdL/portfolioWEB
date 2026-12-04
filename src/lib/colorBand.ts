// The color bands behind the gallery's swatch filter. Must match swatchFor in
// portfolioAPI/src/lib/colors.ts, which uses the same bands to pick each photo's colors.

/** The gallery's swatches, in filter order. Each hex is also what bandOf returns. */
export const SWATCHES = {
  Red:     '#dc2626',
  Warm:    '#f97316',
  Yellow:  '#ca8a04',
  Green:   '#16a34a',
  Teal:    '#0891b2',
  Blue:    '#2563eb',
  Purple:  '#7c3aed',
  Neutral: '#71717a',
  Dark:    '#1c1917',
  Light:   '#e4e4e7',
}

const S = SWATCHES

/** Swatches with no hue; the "By color" sort puts them after every color. */
export const COLORLESS: string[] = [S.Neutral, S.Dark, S.Light]

/** [hue upper bound in degrees, swatch]. Red wraps around both ends. */
const HUE_BANDS: [number, string][] = [
  [15, S.Red], [40, S.Warm], [65, S.Yellow], [170, S.Green],
  [200, S.Teal], [255, S.Blue], [330, S.Purple], [360, S.Red],
]

/** The swatch whose band a color falls in, so filtering by Green catches every green. */
export function bandOf(hex: string): string {
  const [r, g, b] = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16))
  const max = Math.max(r, g, b)
  const d = max - Math.min(r, g, b)
  const s = max ? d / max : 0
  const v = max / 255
  if (v < 0.25) return S.Dark
  if (s < 0.25) return v > 0.8 ? S.Light : S.Neutral
  const h = max === r ? ((g - b) / d + 6) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4
  return HUE_BANDS.find(([top]) => h * 60 < top)![1]
}
