/**
 * Chart color palette constants for consistent enterprise visual styling across charts.
 */

// Categorical palette - 12 distinct colors led by corporate royal blue
export const CATEGORICAL_PALETTE: string[] = [
  '#1664FF',
  '#0FC6C2',
  '#00B42A',
  '#FF7D00',
  '#722ED1',
  '#F53F3F',
  '#3C7EFF',
  '#14C9C9',
  '#F7BA1E',
  '#9FDB1D',
  '#D91AD9',
  '#86909C',
]

// Semantic colors for status, severity, etc.
export const SEMANTIC_COLORS = {
  success: '#00B42A',
  warning: '#FF7D00',
  error: '#F53F3F',
  info: '#1664FF',
  disabled: '#86909C',
  critical: '#F53F3F',
  major: '#FF7D00',
  minor: '#F7BA1E',
  online: '#00B42A',
  offline: '#86909C',
  collecting: '#1664FF',
  stopped: '#86909C',
  error_state: '#F53F3F',
  degraded: '#FF7D00',
  unknown: '#86909C',
  pending: '#1664FF',
  inactive: '#86909C',
} as const

// Brand colors
export const BRAND_COLORS = {
  primary: '#1664FF',
  primaryHover: '#3C7EFF',
  primaryPressed: '#0E4FD6',
  primarySuppl: '#3C7EFF',
  success: '#00B42A',
  warning: '#FF7D00',
  error: '#F53F3F',
  info: '#1664FF',
  indigo: '#3C7EFF',
  panelBase: 'rgba(255,255,255,0.92)',
  panelBg: 'rgba(255,255,255,0.92)',
  panelBorder: '#E5E6EB',
} as const

// Chart role colors - for assigning distinct visual roles in multi-series charts
export const CHART_ROLE_COLORS = {
  primary: '#1664FF',
  secondary: '#00B42A',
  tertiary: '#FF7D00',
  quaternary: '#F53F3F',
  accent1: '#0FC6C2',
  accent2: '#3C7EFF',
  accent3: '#722ED1',
  accent4: '#F7BA1E',
  highlight: '#1664FF',
  muted: '#86909C',
  anomaly: '#F53F3F',
  trend: '#00B42A',
  threshold: '#FF7D00',
  baseline: '#3C7EFF',
} as const

// Diverging palette - for heatmaps and ranges (low to high)
export const DIVERGING_PALETTE: string[] = [
  '#F53F3F',
  '#F76560',
  '#FF7D00',
  '#F7BA1E',
  '#722ED1',
  '#3C7EFF',
  '#1664FF',
  '#0FC6C2',
  '#14C9C9',
  '#00B42A',
]
