import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'

const WEB_SRC = path.resolve(import.meta.dirname, '..', 'src')

function readSrc(relPath) {
  return fs.readFileSync(path.join(WEB_SRC, relPath), 'utf8')
}

test('Critical-1: system views do not orphan #header-extra inside titleless <n-card>', () => {
  const files = [
    'views/system/AuditLog.vue',
    'views/system/DriverConfig.vue',
    'views/system/OtaUpdate.vue',
    'views/system/PlatformConfig.vue',
  ]
  for (const rel of files) {
    const content = readSrc(rel)
    const match = content.match(/<n-card\b([^>]*)>\s*<template #header-extra>/m)
    if (match) {
      const attrs = match[1]
      assert.match(attrs, /:title=|title=/, `${rel} has #header-extra on <n-card> without title`)
    }
  }
  const audit = readSrc('views/system/AuditLog.vue')
  assert.doesNotMatch(audit, /\.audit-page\s*\{\s*padding:\s*16px/, 'AuditLog.vue must not double-pad .audit-page')
  assert.match(audit, /detailVisible[\s\S]*?max-width:\s*95vw/, 'AuditLog detail modal must constrain max-width: 95vw')
})

test('Critical-2: DataQuery main chart uses BRAND_COLORS.primary and corporate blue areaStyle', () => {
  const dq = readSrc('views/data/DataQuery.vue')
  assert.doesNotMatch(dq, /color:\s*BRAND_COLORS\.panelBase/, 'DataQuery must not use panelBase white for series color')
  assert.doesNotMatch(dq, /102\s*,\s*126\s*,\s*234/, 'DataQuery must not use legacy purple rgba(102,126,234)')
  assert.match(dq, /itemStyle:\s*\{\s*color:\s*BRAND_COLORS\.primary\s*\}/, 'DataQuery series should use BRAND_COLORS.primary')
})

test('Important-1: enterprise.css scopes sider menu item horizontal margin away from collapsed mode', () => {
  const css = readSrc('styles/enterprise.css')
  assert.doesNotMatch(
    css,
    /^\.elg-sider-menu\s+\.n-menu-item-content\s*\{[^}]*margin:\s*2px\s+8px/m,
    'Collapsed sider icons shift 8px if .n-menu-item-content has unconditional horizontal margin',
  )
  assert.match(
    css,
    /\.elg-sider-menu:not\(\.n-menu--collapsed\)\s+\.n-menu-item-content/,
    'Expanded sider margin must be scoped with :not(.n-menu--collapsed)',
  )
})

test('Important-2: enterprise.css targets .n-card-content and CSS Grid mark area instead of order: -1', () => {
  const css = readSrc('styles/enterprise.css')
  assert.doesNotMatch(css, /\.n-card__content(?![-\w])/, 'Naive UI uses .n-card-content, not .n-card__content')
  assert.match(css, /\.n-modal\.n-card\s*>\s*\.n-card-content/, 'Must style .n-modal.n-card > .n-card-content')
  assert.doesNotMatch(css, /order:\s*-1/, 'order: -1 does not override CSS Grid grid-area in Naive UI FormItem')
  assert.match(css, /grid-template-areas:\s*"mark text"/, 'Must use CSS Grid grid-template-areas for left required asterisk')
})

test('Important-3: ChartTab uses useChartTheme and BRAND_COLORS.primary', () => {
  const chartTab = readSrc('views/device/tabs/ChartTab.vue')
  assert.match(chartTab, /useChartTheme/, 'ChartTab must integrate useChartTheme for dark/light reactivity')
  assert.match(chartTab, /BRAND_COLORS/, 'ChartTab must use BRAND_COLORS.primary')
})

test('Important-4: kbd shortcut badges and chart PNG exports adapt to dark mode', () => {
  const mainLayout = readSrc('layouts/MainLayout.vue')
  assert.doesNotMatch(mainLayout, /#f5f5f5/, 'MainLayout <kbd> badge must use --elg-* theme tokens instead of #f5f5f5')

  const dashboard = readSrc('views/Dashboard.vue')
  const dataQuery = readSrc('views/data/DataQuery.vue')
  assert.doesNotMatch(dashboard, /backgroundColor:\s*'#fff'/, 'Dashboard snapshot export must adapt to dark mode')
  assert.doesNotMatch(dataQuery, /backgroundColor:\s*'#fff'/, 'DataQuery PNG export must adapt to dark mode')
})
