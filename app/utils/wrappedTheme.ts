export type WrappedThemeId = 'midnight' | 'horror' | 'nature' | 'batik'

export type WrappedTheme = {
  id: WrappedThemeId
  name: string
  subtitle: string
  description: string
  bg: string
  text: string
  muted: string
  accent: string
  accentSoft: string
  violet: string
  surface: string
  border: string
  badgeBg: string
  badgeBorder: string
  badgeText: string
  starColor: string
  progressGradient: string
  dividerColor: string
  swatches: [string, string, string]
  backgroundImage: string
  patternOverlay?: string
  patternSize?: string
}

// Motif Batik Kawung Ceplok & Isen-isen (4 kelopak aren diagonal + ceplok belah ketupat + cecek)
const KAWUNG_PATTERN = 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMjAiIGhlaWdodD0iMTIwIiB2aWV3Qm94PSIwIDAgMTIwIDEyMCI+PGcgZmlsbD0iI2Y1OWUwYiIgZmlsbC1vcGFjaXR5PSIwLjA2IiBzdHJva2U9IiNmNTllMGIiIHN0cm9rZS1vcGFjaXR5PSIwLjIyIiBzdHJva2Utd2lkdGg9IjEuMiI+PHBhdGggZD0iTTYwIDYwIFE3NSAxOCAxMjAgMCBRMTAyIDQ1IDYwIDYwIFoiLz48cGF0aCBkPSJNNjAgNjAgUTEwMiA3NSAxMjAgMTIwIFE3NSAxMDIgNjAgNjAgWiIvPjxwYXRoIGQ9Ik02MCA2MCBRNDUgMTAyIDAgMTIwIFExOCA3NSA2MCA2MCBaIi8+PHBhdGggZD0iTTYwIDYwIFExOCA0NSAwIDAgUTQ1IDE4IDYwIDYwIFoiLz48L2c+PGcgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjZjU5ZTBiIiBzdHJva2Utb3BhY2l0eT0iMC4xNiIgc3Ryb2tlLXdpZHRoPSIwLjkiPjxwYXRoIGQ9Ik02MCA2MCBRODIgMjggMTIwIDAiLz48cGF0aCBkPSJNNjAgNjAgUTkyIDgyIDEyMCAxMjAiLz48cGF0aCBkPSJNNjAgNjAgUTM4IDkyIDAgMTIwIi8+PHBhdGggZD0iTTYwIDYwIFEyOCAzOCAwIDAiLz48cGF0aCBkPSJNNjAgMCBMNjggMTIgTDYwIDI0IEw1MiAxMiBaIi8+PHBhdGggZD0iTTYwIDk2IEw2OCAxMDggTDYwIDEyMCBMNTIgMTA4IFoiLz48cGF0aCBkPSJNMCA2MCBMMTIgNTIgTDI0IDYwIEwxMiA2OCBaIi8+PHBhdGggZD0iTTk2IDYwIEwxMDggNTIgTDEyMCA2MCBMMTA4IDY4IFoiLz48L2c+PGcgZmlsbD0iI2Y1OWUwYiIgZmlsbC1vcGFjaXR5PSIwLjI4Ij48cGF0aCBkPSJNNjAgNTEgTDY5IDYwIEw2MCA2OSBMNTEgNjAgWiIvPjxwYXRoIGQ9Ik0wIC05IEw5IDAgTDAgOSBMLTkgMCBaIi8+PHBhdGggZD0iTTEyMCAtOSBMMTI5IDAgTDEyMCA5IEwxMTEgMCBaIi8+PHBhdGggZD0iTTAgMTExIEw5IDEyMCBMMCAxMjkgTC05IDEyMCBaIi8+PHBhdGggZD0iTTEyMCAxMTEgTDEyOSAxMjAgTDEyMCAxMjkgTDExMSAxMjAgWiIvPjxjaXJjbGUgY3g9Ijg4IiBjeT0iMzIiIHI9IjEuOCIvPjxjaXJjbGUgY3g9Ijk2IiBjeT0iMjQiIHI9IjEuNCIvPjxjaXJjbGUgY3g9Ijg4IiBjeT0iODgiIHI9IjEuOCIvPjxjaXJjbGUgY3g9Ijk2IiBjeT0iOTYiIHI9IjEuNCIvPjxjaXJjbGUgY3g9IjMyIiBjeT0iODgiIHI9IjEuOCIvPjxjaXJjbGUgY3g9IjI0IiBjeT0iOTYiIHI9IjEuNCIvPjxjaXJjbGUgY3g9IjMyIiBjeT0iMzIiIHI9IjEuOCIvPjxjaXJjbGUgY3g9IjI0IiBjeT0iMjQiIHI9IjEuNCIvPjwvZz48L3N2Zz4='

export const WRAPPED_THEMES: Record<WrappedThemeId, WrappedTheme> = {
  midnight: {
    id: 'midnight',
    name: 'Modern Midnight',
    subtitle: 'Obsidian & Neon Glow',
    description: 'Latar gelap obsidian dengan bias cahaya biru dingin dan lembayung modern.',
    bg: '#06060b',
    text: '#f5f5f7',
    muted: 'rgba(245, 245, 247, 0.58)',
    accent: '#0a84ff',
    accentSoft: '#64d2ff',
    violet: '#bf5af2',
    surface: 'rgba(255, 255, 255, 0.055)',
    border: 'rgba(255, 255, 255, 0.12)',
    badgeBg: 'rgba(255, 255, 255, 0.07)',
    badgeBorder: 'rgba(255, 255, 255, 0.14)',
    badgeText: '#f5f5f7',
    starColor: '#64d2ff',
    progressGradient: 'linear-gradient(90deg, #0a84ff, #64d2ff)',
    dividerColor: 'rgba(255, 255, 255, 0.15)',
    swatches: ['#06060b', '#0a84ff', '#bf5af2'],
    backgroundImage: [
      'radial-gradient(120% 80% at 86% 6%, rgba(10, 132, 255, 0.28) 0%, transparent 56%)',
      'radial-gradient(90% 65% at 8% 94%, rgba(100, 210, 255, 0.16) 0%, transparent 58%)',
      'radial-gradient(70% 50% at 50% 50%, rgba(255, 255, 255, 0.03) 0%, transparent 70%)',
    ].join(', '),
  },
  horror: {
    id: 'horror',
    name: 'Horror & Misteri',
    subtitle: 'Crimson Blood & Kabut',
    description: 'Nuansa gelap mencekam dengan semburat merah darah tua dan kabut malam gothic.',
    bg: '#090406',
    text: '#f5ecec',
    muted: 'rgba(240, 212, 212, 0.58)',
    accent: '#991b1b',
    accentSoft: '#ef4444',
    violet: '#7f1d1d',
    surface: 'rgba(38, 12, 17, 0.55)',
    border: 'rgba(239, 68, 68, 0.24)',
    badgeBg: 'rgba(153, 27, 27, 0.32)',
    badgeBorder: 'rgba(239, 68, 68, 0.42)',
    badgeText: '#fca5a5',
    starColor: '#f87171',
    progressGradient: 'linear-gradient(90deg, #991b1b, #ef4444)',
    dividerColor: 'rgba(239, 68, 68, 0.22)',
    swatches: ['#090406', '#991b1b', '#ef4444'],
    backgroundImage: [
      'radial-gradient(115% 85% at 86% 8%, rgba(185, 28, 28, 0.38) 0%, transparent 58%)',
      'radial-gradient(100% 75% at 10% 92%, rgba(127, 29, 29, 0.35) 0%, transparent 60%)',
      'radial-gradient(85% 65% at 50% 50%, rgba(22, 6, 9, 0.55) 0%, transparent 72%)',
    ].join(', '),
  },
  nature: {
    id: 'nature',
    name: 'Nature & Alam',
    subtitle: 'Deep Forest & Mentari',
    description: 'Hutan rimbun zamrud dengan keteduhan daun tua dan kehangatan bias mentari.',
    bg: '#040f08',
    text: '#f0fdf4',
    muted: 'rgba(220, 245, 228, 0.62)',
    accent: '#059669',
    accentSoft: '#34d399',
    violet: '#10b981',
    surface: 'rgba(12, 40, 24, 0.52)',
    border: 'rgba(52, 211, 153, 0.24)',
    badgeBg: 'rgba(5, 150, 105, 0.28)',
    badgeBorder: 'rgba(52, 211, 153, 0.42)',
    badgeText: '#a7f3d0',
    starColor: '#fbbf24',
    progressGradient: 'linear-gradient(90deg, #059669, #34d399)',
    dividerColor: 'rgba(52, 211, 153, 0.22)',
    swatches: ['#040f08', '#059669', '#34d399'],
    backgroundImage: [
      'radial-gradient(115% 80% at 85% 8%, rgba(52, 211, 153, 0.30) 0%, rgba(245, 158, 11, 0.16) 42%, transparent 64%)',
      'radial-gradient(95% 70% at 10% 92%, rgba(5, 150, 105, 0.32) 0%, transparent 58%)',
      'radial-gradient(75% 55% at 50% 45%, rgba(16, 185, 129, 0.08) 0%, transparent 70%)',
    ].join(', '),
  },
  batik: {
    id: 'batik',
    name: 'Batik & Budaya',
    subtitle: 'Sogan Klasik & Prada Emas',
    description: 'Keanggunan budaya Nusantara dengan warna sogan klasik, prada emas, dan motif Kawung.',
    bg: '#110b06',
    text: '#fbf6ee',
    muted: 'rgba(248, 235, 215, 0.65)',
    accent: '#b45309',
    accentSoft: '#f59e0b',
    violet: '#d97706',
    surface: 'rgba(42, 26, 15, 0.62)',
    border: 'rgba(245, 158, 11, 0.30)',
    badgeBg: 'rgba(180, 83, 9, 0.32)',
    badgeBorder: 'rgba(245, 158, 11, 0.46)',
    badgeText: '#fde68a',
    starColor: '#f59e0b',
    progressGradient: 'linear-gradient(90deg, #b45309, #f59e0b)',
    dividerColor: 'rgba(245, 158, 11, 0.25)',
    swatches: ['#110b06', '#b45309', '#f59e0b'],
    patternOverlay: KAWUNG_PATTERN,
    patternSize: '160px 160px',
    backgroundImage: [
      'radial-gradient(110% 80% at 84% 6%, rgba(245, 158, 11, 0.28) 0%, transparent 58%)',
      'radial-gradient(95% 70% at 12% 94%, rgba(180, 83, 9, 0.30) 0%, transparent 60%)',
      'radial-gradient(80% 60% at 50% 50%, rgba(217, 119, 6, 0.09) 0%, transparent 70%)',
    ].join(', '),
  },
}

export const WRAPPED_THEME_LIST: WrappedTheme[] = [
  WRAPPED_THEMES.midnight,
  WRAPPED_THEMES.horror,
  WRAPPED_THEMES.nature,
  WRAPPED_THEMES.batik,
]

export const DEFAULT_THEME_ID: WrappedThemeId = 'midnight'

export function getWrappedTheme(id?: string): WrappedTheme {
  if (id && id in WRAPPED_THEMES) {
    return WRAPPED_THEMES[id as WrappedThemeId]
  }
  return WRAPPED_THEMES[DEFAULT_THEME_ID]
}

// Backward-compatibility export
export const wrappedTheme: WrappedTheme = WRAPPED_THEMES.midnight
