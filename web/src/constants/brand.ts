import { getLocale } from '@/i18n'

export const BRAND_NAMES = {
  'zh-CN': '轻量级边缘网关',
  'en-US': 'Lite Edge Gateway',
} as const

export function getBrandName(locale?: string): string {
  const active = locale || getLocale()
  return active === 'en-US' ? BRAND_NAMES['en-US'] : BRAND_NAMES['zh-CN']
}

export function formatVersionBadge(version: string): string {
  const clean = (version || '1.0.0').replace(/^v/i, '')
  return `v${clean}`
}

export function syncDocumentTitle(pageTitle?: string): void {
  if (typeof document === 'undefined') return
  const brand = getBrandName()
  document.title = pageTitle && pageTitle !== brand ? `${pageTitle} - ${brand}` : brand
}
