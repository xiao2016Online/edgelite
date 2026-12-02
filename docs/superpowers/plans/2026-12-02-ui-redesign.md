# EdgeLiteGateway Enterprise UI Redesign (Phase 1) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Re-skin and restructure the `EdgeLiteGateway` (`web/`) frontend into an enterprise light-cloud console visual system (`#1664FF` primary, `#F4F6F9` canvas, white sider/header/cards, `#F7F8FA` table headers, aligned modal forms) branded as **“轻量级边缘网关”** / **“Lite Edge Gateway”** with a custom SVG logo, while keeping 100% of existing functionality, routes, menus, and backend APIs unchanged.

**Architecture:** Introduce a centralized Naive UI `GlobalThemeOverrides` generator + CSS design token stylesheet (`enterprise.css`) synced across `App.vue`, `discreteApi.ts`, and `useChartTheme.ts`; extract a reactive brand module (`brand.ts` + `BrandLogo.vue`); rebuild `MainLayout.vue` and `Login.vue` to match the corporate shell; and systematically wrap/harmonize all ~35 Vue views onto the unified `.app-page` / `.app-card` / `.app-toolbar` visual skeleton without altering scripts or handlers.

**Tech Stack:** Vue 3.4, TypeScript 5.4, Vite 5.2, Naive UI 2.38, ECharts 5.5, Three.js 0.168, Vue I18n 9.14, Node 24 (`/opt/homebrew/opt/node@24/bin`), Python 3 (`scripts/check_i18n_coverage.py`).

**Spec:** [`docs/superpowers/specs/2026-12-02-ui-redesign-design.md`](file:///Users/xiaopeiyu/aigent/inspur/test-edgelite/docs/superpowers/specs/2026-12-02-ui-redesign-design.md)

## Global Constraints

- Workspace path: `/Users/xiaopeiyu/aigent/inspur/test-edgelite` (`web/` frontend only; do not modify `src/edgelite/`).
- Node binary path: `export PATH="/opt/homebrew/opt/node@24/bin:$PATH"` (`node v24.13.0`, `npm 11.6.2`).
- Brand copy: `zh-CN` = `轻量级边缘网关`, `en-US` = `Lite Edge Gateway`, version text = `v{version}` (zero `Community`, `Community Edition`, or visible `EdgeLite` brand strings).
- Light palette (default): primary `#1664FF`, hover `#3C7EFF`, pressed `#0E4FD6`, light `#E8F3FF`; success `#00B42A`, warning `#FF7D00`, error `#F53F3F`; canvas `#F4F6F9`, surface `#FFFFFF`, subtle `#F7F8FA`, border `#E5E6EB`, divider `#F0F1F5`, text `#1D2129` / `#4E5969` / `#86909C`; radii `6px` (controls) / `8px` (cards) / `10px` (modals).
- Dark palette (header toggle): primary `#3C7EFF`, canvas `#10141B`, surface `#181D26`, subtle `#1E2430`, border `#2B3240`, divider `#242A36`, text `#F2F3F5` / `#C9CDD4` / `#86909C`.
- Phase 1 strict scope: zero feature deletions, zero menu structure/route hiding changes, preserve all debounced search / instant select filters / action buttons / modals / shortcuts / CommandPalette / NotificationCenter / Dark toggle / i18n toggle.
- Every task ends with `npm run build:check` (`vue-tsc && vite build`) passing with exit code 0, and no regression in `python3 scripts/check_i18n_coverage.py`.

## Review Focus

1. **Dark mode toggle coherence:** Clicking the header theme button must switch `NConfigProvider` `themeOverrides`, `discreteApi`, `document.documentElement[data-theme]`, and `useChartTheme` (ECharts) simultaneously without reverting to Naive UI `#18a058` green or leaving dark text on dark surfaces (verified in Task 2 & Task 7).
2. **i18n brand reactivity & `document.title` sync:** Switching `中文 / EN` in `MainLayout.vue` must immediately update sidebar logo text, header system title, login title, and browser `document.title` without page reload, while passing `scripts/check_i18n_coverage.py` (verified in Task 3 & Task 4).
3. **Sider collapse & mobile drawer parity:** Collapsing the 220px desktop sider to 64px must hide the brand text while keeping `BrandLogo` SVG crisp, and opening the mobile drawer (`<768px`) must render the same white surface, `#1664FF` active pill, and bottom-left version pill (verified in Task 4).
4. **Preserved toolbar filters, table scroll & responsive modals:** Wrapping list pages in `.app-card` + `.app-toolbar` must keep all existing debounced search, instant filters, batch selection bars, and `:scroll-x` horizontal scrolling intact, while keeping mobile full-screen modal overrides working (verified in Task 5 & Task 6).
5. **SCADA & DigitalTwin canvas contrast:** Replacing `#667eea` / `#18a058` accents with `#1664FF` / `#00B42A` in `ScadaEditor.vue` and `DigitalTwin.vue` must keep dark canvas text and overlays readable against dark backgrounds (verified in Task 7).

---

### Task 1: Baseline Dependencies & Spec Archive

**Files:**
- Verify: `docs/superpowers/specs/2026-12-02-ui-redesign-design.md`
- Install: `web/node_modules` (gitignored)

**Interfaces:**
- Consumes: `web/package.json`, `web/package-lock.json`
- Produces: Working `npm run build:check` and `python3 scripts/check_i18n_coverage.py` baseline.

- [ ] **Step 1: Verify clean git state and install `web` dependencies**

Run:
```bash
cd /Users/xiaopeiyu/aigent/inspur/test-edgelite/web && export PATH="/opt/homebrew/opt/node@24/bin:$PATH" && npm ci
```
Expected: `added ... packages` with exit code 0 (if network is restricted in sandbox, fall back to `--offline` using local `~/.npm/_cacache`).

- [ ] **Step 2: Run baseline TypeScript, Vite build, and i18n checks**

Run:
```bash
cd /Users/xiaopeiyu/aigent/inspur/test-edgelite/web && export PATH="/opt/homebrew/opt/node@24/bin:$PATH" && npm run build:check && cd .. && python3 scripts/check_i18n_coverage.py
```
Expected: Both exit with code 0.

- [ ] **Step 3: Commit archived design spec and plan**

```bash
cd /Users/xiaopeiyu/aigent/inspur/test-edgelite
git add docs/superpowers/specs/2026-12-02-ui-redesign-design.md docs/superpowers/plans/2026-12-02-ui-redesign.md
git commit -m "docs: add enterprise UI redesign spec and implementation plan"
```

---

### Task 2: Design Tokens, Naive UI `themeOverrides`, Global Styles & Chart Theme

**Files:**
- Create: `web/src/theme/themeOverrides.ts`
- Create: `web/src/styles/enterprise.css`
- Modify: `web/src/App.vue:1-103`
- Modify: `web/src/main.ts:1-25`
- Modify: `web/src/utils/discreteApi.ts:1-56`
- Modify: `web/src/constants/chartPalette.ts:1-94`
- Modify: `web/src/composables/useChartTheme.ts:1-132`

**Interfaces:**
- Produces in `web/src/theme/themeOverrides.ts`:
  - `export const ENTERPRISE_TOKENS: { light: Record<string, string>; dark: Record<string, string> }`
  - `export function getThemeOverrides(isDark: boolean): GlobalThemeOverrides`
- Produces in `web/src/styles/enterprise.css`:
  - CSS variables (`--elg-primary`, `--elg-bg-canvas`, `--elg-bg-surface`, `--elg-bg-subtle`, `--elg-border`, `--elg-divider`, `--elg-text-1`, `--elg-text-2`, `--elg-text-3`, `--elg-radius-ctrl`, `--elg-radius-card`, `--elg-radius-modal`) on `:root` and `:root[data-theme='dark']`
  - Shared utility classes: `.app-page`, `.app-page-header`, `.app-page-title`, `.app-card`, `.app-toolbar`, `.app-toolbar-left`, `.app-toolbar-right`, `.app-section-title`, `.app-link`
  - Global Naive UI overrides for `.n-data-table` (header `#F7F8FA`, clean horizontal borders), `.n-modal` (10px radius, clean header, right-aligned action footer), `.n-form` (right-aligned left-placed labels with red `*` indicator on desktop, collapsing naturally on `<768px`), and `.n-menu` (sub-group `#F7F8FA` container and 6px rounded items)
- Produces in `web/src/utils/discreteApi.ts`:
  - Reactive `setDiscreteApiTheme(isDark: boolean): void` updating `configProviderPropsRef` (using Naive UI `createDiscreteApi` `configProviderProps` ref or recreating / mutating reactive ref) with `theme: isDark ? darkTheme : undefined` and `themeOverrides: getThemeOverrides(isDark)`.
- Consumes in `web/src/composables/useChartTheme.ts`:
  - Injects `IS_DARK_KEY` (with `inject(IS_DARK_KEY, null)` + `useOsTheme()` fallback so components outside `App.vue` never throw).

- [ ] **Step 1: Write theme token verification script and run to verify it fails**

Create temporary verification command (run via `node --input-type=module` or inline check after creating files) — first check that `web/src/theme/themeOverrides.ts` does not exist yet:
```bash
test ! -f /Users/xiaopeiyu/aigent/inspur/test-edgelite/web/src/theme/themeOverrides.ts
```

- [ ] **Step 2: Create `web/src/theme/themeOverrides.ts`**

Implement `ENTERPRISE_TOKENS` and `getThemeOverrides(isDark: boolean): GlobalThemeOverrides` covering:
- `common`: `primaryColor`, `primaryColorHover`, `primaryColorPressed`, `primaryColorSuppl`, `infoColor`, `successColor`, `warningColor`, `errorColor`, `bodyColor`, `cardColor`, `modalColor`, `popoverColor`, `tableColor`, `borderColor`, `dividerColor`, `textColorBase`, `textColor1`, `textColor2`, `textColor3`, `borderRadius: '6px'`, `borderRadiusSmall: '4px'`
- `Button`: `borderRadiusMedium: '6px'`, `borderRadiusSmall: '6px'`, `borderRadiusLarge: '6px'`, `colorPrimary`, `colorHoverPrimary`, `colorPressedPrimary`
- `Input` / `Select`: `borderRadius: '6px'`
- `Card`: `borderRadius: '8px'`, `paddingMedium: '20px'`
- `Dialog` / `Modal`: `borderRadius: '10px'`
- `Menu`: `itemHeight: '40px'`, `borderRadius: '6px'`, `itemColorActive: isDark ? '#1664FF' : '#1664FF'`, `itemColorActiveHover: '#1664FF'`, `itemColorActiveCollapsed: '#1664FF'`, `itemTextColorActive: '#FFFFFF'`, `itemTextColorActiveHover: '#FFFFFF'`, `itemIconColorActive: '#FFFFFF'`, `itemIconColorActiveHover: '#FFFFFF'`, `itemTextColorChildActive: isDark ? '#5E94FF' : '#1664FF'`, `itemIconColorChildActive: isDark ? '#5E94FF' : '#1664FF'`
- `DataTable`: `thColor`, `thTextColor`, `thFontWeight: '600'`, `tdColorHover`, `borderColor`, `borderRadius: '8px'`
- `Tag`: `borderRadius: '4px'`

- [ ] **Step 3: Create `web/src/styles/enterprise.css` and import in `web/src/main.ts`**

Define `:root` and `:root[data-theme='dark']` CSS tokens, global body background `var(--elg-bg-canvas)`, `.app-page`, `.app-page-title`, `.app-card`, `.app-toolbar`, `.app-section-title`, `.app-link`, Naive DataTable subtle header/borders, `.n-menu-submenu-children` `#F7F8FA` sub-group tint (`--elg-bg-subtle`), and modal form alignment rules (right-aligned labels on `@media (min-width: 768px)` with red `*` mark and right-aligned `.n-card__action` buttons). Import `./styles/enterprise.css` in `web/src/main.ts`.

- [ ] **Step 4: Wire `themeOverrides` & `data-theme` in `web/src/App.vue` and `web/src/utils/discreteApi.ts`**

- In `App.vue`: compute `themeOverrides = computed(() => getThemeOverrides(isDark.value))`, bind `:theme-overrides="themeOverrides"` on `<n-config-provider>`, update `document.documentElement.setAttribute('data-theme', v ? 'dark' : 'light')` inside the `watch(isDark, ..., { immediate: true })` handler, and update `.skip-link` background to `var(--elg-primary, #1664FF)`.
- In `discreteApi.ts`: pass a `ref<ConfigProviderProps>` to `createDiscreteApi(['message', 'dialog', 'notification'], { configProviderProps })` and update `configProviderProps.value = { theme: isDark ? darkTheme : undefined, themeOverrides: getThemeOverrides(isDark) }` inside `setDiscreteApiTheme(isDark)` (Review Focus #1).

- [ ] **Step 5: Harmonize `web/src/constants/chartPalette.ts` and fix `web/src/composables/useChartTheme.ts`**

- In `chartPalette.ts`: update `BRAND_COLORS` (`primary: '#1664FF'`, `primaryHover: '#3C7EFF'`, `primaryPressed: '#0E4FD6'`, `primarySuppl: '#3C7EFF'`, `success: '#00B42A'`, `warning: '#FF7D00'`, `error: '#F53F3F'`, `info: '#1664FF'`, `panelBorder: '#E5E6EB'`), `SEMANTIC_COLORS` (`#00B42A` / `#FF7D00` / `#F53F3F` / `#1664FF` / `#86909C`), and `CATEGORICAL_PALETTE` led by `#1664FF`, `#0FC6C2`, `#00B42A`, `#FF7D00`, `#722ED1`, `#F53F3F`.
- In `useChartTheme.ts`: inject `IS_DARK_KEY` from `@/App.vue` (with `useOsTheme()` fallback) so ECharts axes, split lines, and tooltips react to header theme toggling (Review Focus #1).

- [ ] **Step 6: Verify Task 2 build & theme token integrity**

Run:
```bash
cd /Users/xiaopeiyu/aigent/inspur/test-edgelite/web && export PATH="/opt/homebrew/opt/node@24/bin:$PATH" && npm run build:check
```
Expected: `vue-tsc` and `vite build` exit 0. Also verify `getThemeOverrides(false).common?.primaryColor === '#1664FF'` and `getThemeOverrides(true).common?.primaryColor === '#3C7EFF'` via `npx tsx` or Vite SSR/node check if available, or `grep` check on built output.

- [ ] **Step 7: Commit Task 2**

```bash
cd /Users/xiaopeiyu/aigent/inspur/test-edgelite
git add web/src/theme/themeOverrides.ts web/src/styles/enterprise.css web/src/App.vue web/src/main.ts web/src/utils/discreteApi.ts web/src/constants/chartPalette.ts web/src/composables/useChartTheme.ts
git commit -m "feat(ui): add enterprise design tokens, Naive UI theme overrides, and chart theme sync"
```

---

### Task 3: Brand Identity, Custom SVG Logo (`BrandLogo.vue`), `index.html`, and i18n Cleanup

**Files:**
- Create: `web/src/constants/brand.ts`
- Create: `web/src/components/BrandLogo.vue`
- Modify: `web/public/logo.svg`
- Modify: `web/public/favicon.svg`
- Modify: `web/index.html:1-27`
- Modify: `web/src/i18n/zh-CN.ts:117-168` (plus `brand` section & `largeScreen.title`)
- Modify: `web/src/i18n/en-US.ts:117-168` (plus `brand` section & `largeScreen.title`)
- Modify: `web/src/views/system/McpServer.vue:40-46`

**Interfaces:**
- Produces in `web/src/constants/brand.ts`:
  - `export function getBrandName(locale?: string): string` (`'轻量级边缘网关'` for `zh-CN`, `'Lite Edge Gateway'` for `en-US`)
  - `export function formatVersionBadge(version: string): string` (`v${version}`)
  - `export function syncDocumentTitle(pageTitle?: string): void`
- Produces in `web/src/components/BrandLogo.vue`:
  - Props: `size?: number` (default `28`), `showText?: boolean` (default `true`), `textColor?: string`, `compact?: boolean`

- [ ] **Step 1: Create `web/src/constants/brand.ts`**

Implement `getBrandName` (using `useCurrentLocale()` / `getLocale()`), `formatVersionBadge`, and `syncDocumentTitle`.

- [ ] **Step 2: Design & write `web/public/logo.svg`, `web/public/favicon.svg`, and `web/src/components/BrandLogo.vue`**

Design a crisp geometric corporate-blue SVG mark (`#1664FF` primary + `#3C7EFF` accent facet representing an edge gateway node and dual-way bridge), clean at 24px–48px. `BrandLogo.vue` renders the SVG mark + single-line bold `getBrandName()` (`white-space: nowrap`, hidden when `showText === false`).

- [ ] **Step 3: Update `web/index.html`, `zh-CN.ts`, `en-US.ts`, and `McpServer.vue`**

- `web/index.html`: set `<title>轻量级边缘网关</title>`.
- `zh-CN.ts` / `en-US.ts`: add `brand: { name: '轻量级边缘网关', subtitle: '轻量级边缘AI物联网网关' }` / `brand: { name: 'Lite Edge Gateway', subtitle: 'Lightweight Edge AI IoT Gateway' }`, replace `EdgeLite` in `largeScreen.title` (`大屏监控` / `Large Screen Monitor`), keep `login.communityEdition` key if referenced anywhere or check via `grep`, and update `McpServer.vue` line 43 (`EdgeLite MCP v1.0` -> `MCP Server v1.0`).

- [ ] **Step 4: Verify Task 3 build, i18n coverage, and brand string audit**

Run:
```bash
cd /Users/xiaopeiyu/aigent/inspur/test-edgelite/web && export PATH="/opt/homebrew/opt/node@24/bin:$PATH" && npm run build:check && cd .. && python3 scripts/check_i18n_coverage.py
```
Expected: Exit code 0 for both; grep for `Community Edition` in `web/src/views` returns 0 matches.

- [ ] **Step 5: Commit Task 3**

```bash
cd /Users/xiaopeiyu/aigent/inspur/test-edgelite
git add web/src/constants/brand.ts web/src/components/BrandLogo.vue web/public/logo.svg web/public/favicon.svg web/index.html web/src/i18n/zh-CN.ts web/src/i18n/en-US.ts web/src/views/system/McpServer.vue
git commit -m "feat(ui): introduce brand config, custom blue SVG logo, and remove legacy branding"
```

---

### Task 4: Enterprise Shell (`MainLayout.vue`) & `Login.vue` Redesign

**Files:**
- Modify: `web/src/layouts/MainLayout.vue:1-885`
- Modify: `web/src/views/Login.vue:1-402`

**Interfaces:**
- Consumes: `BrandLogo` (`@/components/BrandLogo.vue`), `getBrandName`, `formatVersionBadge`, `syncDocumentTitle` (`@/constants/brand`), `useCurrentLocale`, `useBreakpoints`.
- Preserves: Every `key` in `allMenuOptions`, `_HIDDEN_ROUTES`, `_filterMenuItems`, `CommandPalette`, `showShortcutHelp`, `NotificationCenter`, `toggleTheme`, `toggleLocale`, `handleUserSelect`, `auth` / `pwdForm` modals, and all `Login.vue` form rules, `CapsLock` warning, and `pwdStrength` checker.

- [ ] **Step 1: Redesign `MainLayout.vue` sidebar & header template**

- Desktop sider (`width="220"`, `collapsed-width="64"`): render `<BrandLogo :size="28" :show-text="!collapsed" />` inside `.logo` header (height `56px`), clean `n-menu` without inline `OB`/`DS`/`AI`/`TR`/`CR` square badges (replace those 5 label renderers with plain `t(...)` labels while keeping exact `key`, `icon`, `roles`, `adminOnly` fields), and bottom-left `.sider-footer` rendering `v{{ version }}` pill (`!collapsed`).
- Mobile drawer (`width="220"`): mirror `<BrandLogo :size="26" :show-text="true" />`, same `n-menu`, same bottom-left `v{{ version }}` pill.
- Header (`height="56px"`):
  - Left: mobile hamburger button (`isMobile`), bold system title (`getBrandName(localeRef)`), and subtle divider + breadcrumb trail only when `breadcrumbItems.length > 1` (or on non-root routes, styled unobtrusively).
  - Right: keep all existing utilities (offline alert, search `Ctrl+K`, shortcuts `?`, language toggle showing compact `中文` / `EN` text button, theme moon/sun toggle, `NotificationCenter`, and user dropdown with `#1664FF` circular initial avatar + `username` + compact role tag + chevron).
- Watch `localeRef` and `route.name` to call `syncDocumentTitle(currentTitle.value)` (Review Focus #2).

- [ ] **Step 2: Update `MainLayout.vue` scoped CSS**

Apply `#FFFFFF` sider & header backgrounds (`var(--elg-bg-surface)`), `#EBECEF` (`var(--elg-border)`) subtle borders, `#F4F6F9` (`var(--elg-bg-canvas)`) main content background with `padding: 20px 24px`, `#F7F8FA` (`var(--elg-bg-subtle)`) expanded submenu container, `#1664FF` active pill styling, and `.sider-footer` left-aligned gray pill (`v1.x.x`).

- [ ] **Step 3: Redesign `Login.vue` template & scoped CSS**

- Replace `.login-bg` `#667eea → #764ba2` purple gradient and floating bubbles with a clean `#F4F6F9` corporate canvas + subtle `#1664FF` soft radial accent (dark-mode aware via CSS vars).
- Replace inline crystal SVG & `EdgeLiteGateway` heading with `<BrandLogo :size="40" :show-text="false" />` + `<h1>{{ brandName }}</h1>` + `<p class="login-subtitle">{{ t('login.title') }}</p>`.
- Keep login form, CapsLock alert, first-login hint, and forced change-password form + strength bar intact; replace `{{ appVersion }} Community Edition` footer with `v{{ appVersion }}`.

- [ ] **Step 4: Verify Task 4 build & i18n coverage**

Run:
```bash
cd /Users/xiaopeiyu/aigent/inspur/test-edgelite/web && export PATH="/opt/homebrew/opt/node@24/bin:$PATH" && npm run build:check && cd .. && python3 scripts/check_i18n_coverage.py
```
Expected: Exit code 0 for both; grep for `667eea|764ba2|Community` in `MainLayout.vue` and `Login.vue` returns 0 matches.

- [ ] **Step 5: Commit Task 4**

```bash
cd /Users/xiaopeiyu/aigent/inspur/test-edgelite
git add web/src/layouts/MainLayout.vue web/src/views/Login.vue
git commit -m "feat(ui): redesign MainLayout shell and Login page to corporate blue style"
```

---

### Task 5: Core List, Monitoring & Shared Component Harmonization

**Files:**
- Modify: `web/src/views/Dashboard.vue`
- Modify: `web/src/views/device/DeviceList.vue`
- Modify: `web/src/views/device/DeviceDetail.vue` & `web/src/views/device/tabs/*.vue` (as needed for card/tab consistency)
- Modify: `web/src/views/rule/RuleList.vue`
- Modify: `web/src/views/alarm/AlarmList.vue`
- Modify: `web/src/views/data/DataQuery.vue`
- Modify: `web/src/components/AiStatsWidget.vue`
- Modify: `web/src/components/NotificationCenter.vue`
- Modify: `web/src/components/CloudSyncStatus.vue`

**Interfaces:**
- Consumes: `.app-page`, `.app-page-title`, `.app-card`, `.app-toolbar`, `--elg-*` CSS variables from `enterprise.css`, and `BRAND_COLORS` / `SEMANTIC_COLORS` from `@/constants/chartPalette`.
- Preserves: Every prop, emit, ref, API call, WebSocket handler, debounced search, pagination, `:scroll-x`, modal validation rule, and `keep-alive` component name (`DeviceList`, `RuleList`, `AlarmList`, `DataQuery`).

- [ ] **Step 1: Harmonize `Dashboard.vue`**

- Replace purple/indigo accents (`.kpi-cell-icon`, `.ai-badge-sm`, `.proto-tag`, `.dash-topbar`) with `#1664FF` / enterprise semantic light-tint icon badges and crisp white `.panel` cards (`border: 1px solid var(--elg-border)`, `border-radius: 8px`, soft shadow) over `var(--elg-bg-canvas)`. Keep all KPI cells, charts, gauges, AI stats, device health, protocol tags, and cloud sync panel functional.

- [ ] **Step 2: Wrap & harmonize `DeviceList.vue`, `RuleList.vue`, and `DataQuery.vue`**

- Add `.app-page` + `.app-page-title` (`{{ t('router.devices') }}` / `{{ t('router.rules') }}` / `{{ t('router.dataQuery') }}`) and wrap main toolbar + table/view in `.app-card`.
- Keep every existing filter, button, batch action floating bar, discovery collapse, card view, pagination, and modal (`Review Focus #4`).
- In `RuleList.vue`: style `.condition-preview` with `var(--elg-bg-subtle)` and `var(--elg-border)`.

- [ ] **Step 3: Harmonize `AlarmList.vue` & `AiStatsWidget.vue`**

- In `AlarmList.vue`: replace `.ai-stat-card-purple/indigo/cyan/pink` full-gradient blocks and `#8b5cf6` / `#6366f1` progress/chart colors with clean white `.app-card` / KPI cards featuring `#1664FF` / `#00B42A` / `#FF7D00` / `#0FC6C2` subtle icon accents, wrap the alarm table & filter toolbar in `.app-card` under `.app-page-title`, and harmonize `aiRuleTag` / `device_id` link colors (`#1664FF`).
- In `AiStatsWidget.vue`: replace `.stat-card-ai-*` rainbow/purple gradients and `#8b5cf6` accents with clean enterprise white sub-cards + `#1664FF` / semantic metric typography.

- [ ] **Step 4: Harmonize `DeviceDetail.vue`, `device/tabs/*.vue`, `NotificationCenter.vue`, and `CloudSyncStatus.vue`**

- Wrap `DeviceDetail.vue` header/toolbar/tabs cleanly in `.app-page` + `.app-card`.
- Replace `#18a058` / `#2080f0` / `#52c41a` hardcoded icon/text hexes in `NotificationCenter.vue` and `CloudSyncStatus.vue` with `var(--elg-success)` / `var(--elg-primary)` or `#00B42A` / `#1664FF`.

- [ ] **Step 5: Verify Task 5 build & i18n coverage**

Run:
```bash
cd /Users/xiaopeiyu/aigent/inspur/test-edgelite/web && export PATH="/opt/homebrew/opt/node@24/bin:$PATH" && npm run build:check && cd .. && python3 scripts/check_i18n_coverage.py
```
Expected: Exit code 0 for both; zero `#8b5cf6` / `#667eea` / `.ai-stat-card-purple` leftovers in these files.

- [ ] **Step 6: Commit Task 5**

```bash
cd /Users/xiaopeiyu/aigent/inspur/test-edgelite
git add web/src/views/Dashboard.vue web/src/views/device/ web/src/views/rule/RuleList.vue web/src/views/alarm/AlarmList.vue web/src/views/data/DataQuery.vue web/src/components/AiStatsWidget.vue web/src/components/NotificationCenter.vue web/src/components/CloudSyncStatus.vue
git commit -m "feat(ui): harmonize dashboard, device, rule, alarm, data query, and shared widgets"
```

---

### Task 6: System Management Views (`system/*.vue` — 17 Views)

**Files:**
- Modify: `web/src/views/system/AiModel.vue`
- Modify: `web/src/views/system/UserManage.vue`
- Modify: `web/src/views/system/AuditLog.vue`
- Modify: `web/src/views/system/DriverConfig.vue`
- Modify: `web/src/views/system/PlatformConfig.vue`
- Modify: `web/src/views/system/ExpressionConfig.vue`
- Modify: `web/src/views/system/PreprocessConfig.vue`
- Modify: `web/src/views/system/NotifyConfig.vue`
- Modify: `web/src/views/system/Integration.vue`
- Modify: `web/src/views/system/McpServer.vue`
- Modify: `web/src/views/system/MqttServer.vue`
- Modify: `web/src/views/system/ModbusSlave.vue`
- Modify: `web/src/views/system/SerialBridge.vue`
- Modify: `web/src/views/system/OtaUpdate.vue`
- Modify: `web/src/views/system/ServiceOverview.vue`
- Modify: `web/src/views/system/SystemStatus.vue`
- Modify: `web/src/views/system/GrafanaDashboard.vue`
- Modify (if needed for bordered card consistency): `web/src/components/ServiceManager.vue`

**Interfaces:**
- Consumes: `.app-page`, `.app-page-title`, `.app-card`, `.app-section-title`, `--elg-*` tokens.
- Preserves: All route names / `keep-alive` component names (`AuditLog`, `UserManage`), RBAC checks (`auth.isAdmin`, `auth.isOperator`), form validations, and API calls.

- [ ] **Step 1: Redesign `AiModel.vue` hero panel & tabs**

Replace `.ai-engine-panel` (`linear-gradient(135deg, #8b5cf6 0%, #6366f1 100%)`) with a clean white enterprise summary card (`.app-card`, soft `#E8F3FF` icon badge with `#1664FF` icon, `#1D2129` bold metric numbers, `#86909C` labels), add `.app-page` + `.app-page-title`, and wrap model management tabs/tables in `.app-card` with `#00B42A` / `#F53F3F` status dots.

- [ ] **Step 2: Standardize table-based system pages (`UserManage.vue`, `AuditLog.vue`, `DriverConfig.vue`, `PlatformConfig.vue`, `NotifyConfig.vue`, `Integration.vue`, `OtaUpdate.vue`)**

Wrap each in `.app-page` with `.app-page-title` and `.app-card` (matching Screenshot 1/3/4 section hierarchy: title outside card, sub-section headers `.app-section-title` inside card, `#1664FF` / `#00B42A` status & validation text replacing `#18a058`). Keep all existing search bars, modals, steppers, and tables untouched in behavior.

- [ ] **Step 3: Standardize form/service system pages (`ExpressionConfig.vue`, `PreprocessConfig.vue`, `McpServer.vue`, `MqttServer.vue`, `ModbusSlave.vue`, `SerialBridge.vue`, `ServiceOverview.vue`, `SystemStatus.vue`, `GrafanaDashboard.vue`, `ServiceManager.vue`)**

Wrap in `.app-page` + `.app-page-title` + `.app-card`, replace hardcoded `#18a058` / `#409eff` / `#67c23a` / `#f56c6c` topology & progress hexes in `SystemStatus.vue` with `#00B42A` / `#1664FF` / `#FF7D00` / `#F53F3F`, and ensure `ServiceManager.vue` cards integrate seamlessly into `.app-card` layouts.

- [ ] **Step 4: Verify Task 6 build & i18n coverage**

Run:
```bash
cd /Users/xiaopeiyu/aigent/inspur/test-edgelite/web && export PATH="/opt/homebrew/opt/node@24/bin:$PATH" && npm run build:check && cd .. && python3 scripts/check_i18n_coverage.py
```
Expected: Exit code 0 for both.

- [ ] **Step 5: Commit Task 6**

```bash
cd /Users/xiaopeiyu/aigent/inspur/test-edgelite
git add web/src/views/system/ web/src/components/ServiceManager.vue
git commit -m "feat(ui): standardize all system management views with enterprise card and form layout"
```

---

### Task 7: Canvas Views (`ScadaEditor.vue`, `DigitalTwin.vue`), Utility Views & Full Verification

**Files:**
- Modify: `web/src/views/scada/ScadaEditor.vue`
- Modify: `web/src/views/digital-twin/DigitalTwin.vue`
- Modify: `web/src/views/NotFound.vue`
- Modify: `web/src/views/PlaceholderView.vue`

**Interfaces:**
- Consumes: `--elg-*` tokens, `.app-page`, `.app-card`.
- Preserves: All Three.js / SCADA drag-drop, undo/redo, preview/freeze, and WebSocket behaviors.

- [ ] **Step 1: Harmonize `ScadaEditor.vue` & `DigitalTwin.vue` accents while keeping dark canvas legibility**

- In `ScadaEditor.vue`: update `#667eea` default chart/header accents to `#1664FF` and `#18a058` indicator green to `#00B42A`, keeping dark canvas backgrounds (`#0f172a` / `#1e293b` etc.) intact (`Review Focus #5`).
- In `DigitalTwin.vue`: update `#18a058` status dots/chips to `#00B42A`, active control button accents to `#1664FF`, keeping dark 3D scene overlay readable (`Review Focus #5`).

- [ ] **Step 2: Harmonize `NotFound.vue` & `PlaceholderView.vue`**

Wrap `PlaceholderView.vue` inside `.app-page` -> `.app-card` with a primary `#1664FF` back button; give `NotFound.vue` `var(--elg-bg-canvas)` backdrop with a centered `.app-card` and primary `#1664FF` button.

- [ ] **Step 3: Run full static verification & legacy audit**

Run:
```bash
cd /Users/xiaopeiyu/aigent/inspur/test-edgelite/web && export PATH="/opt/homebrew/opt/node@24/bin:$PATH" && npm run build:check && cd .. && python3 scripts/check_i18n_coverage.py
```
And audit for leftover legacy gradients/brand strings:
```bash
grep -rn "667eea\|764ba2\|8b5cf6\|ec4899\|#18a058\|Community Edition\|EdgeLiteGateway" /Users/xiaopeiyu/aigent/inspur/test-edgelite/web/src /Users/xiaopeiyu/aigent/inspur/test-edgelite/web/index.html || true
```
Expected: `npm run build:check` and `check_i18n_coverage.py` exit 0; grep returns zero unintended legacy branding or purple hero styles.

- [ ] **Step 4: Live preview smoke verification**

Start Vite preview/dev server (`npm run preview -- --port 4173` or `npm run dev`) and verify via headless browser / rendered DOM check that `/login` and main routes render cleanly without runtime console errors, brand title shows `轻量级边缘网关`, and CSS tokens resolve cleanly.

- [ ] **Step 5: Commit Task 7**

```bash
cd /Users/xiaopeiyu/aigent/inspur/test-edgelite
git add web/src/views/scada/ScadaEditor.vue web/src/views/digital-twin/DigitalTwin.vue web/src/views/NotFound.vue web/src/views/PlaceholderView.vue
git commit -m "feat(ui): harmonize SCADA, DigitalTwin, and utility views and complete UI verification"
```

---

## Self-Review Summary
- Spec sections 1–6 mapped cleanly across Tasks 1–7 with no missing views or components.
- All 5 Review Focus items are explicitly mapped to verification steps in Tasks 2, 3, 4, 5, 6, and 7.
- Every task preserves all existing functionality, menu structure, routes, and backend boundaries.
