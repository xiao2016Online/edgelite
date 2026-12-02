# EdgeLiteGateway UI 二开设计方案（第一阶段：企业级视觉重塑）

> **设计目标**：基于 `suoten/EdgeLiteGateway` 现有前端架构（Vue 3 + TypeScript + Vite + Naive UI 2.38 + ECharts + Three.js），在不修改任何业务功能、路由结构、菜单分组与后端接口的前提下，对全站 UI 进行企业级云控制台风格重塑，默认品牌定名为 **“轻量级边缘网关”** 并配套全新设计的极简科技蓝 Logo。

---

## 1. 背景与目标

### 1.1 现状问题
1. **缺少全局设计令牌**：`web/src/App.vue` 中 `<n-config-provider>` 未配置 `themeOverrides`，全站默认使用 Naive UI 原生绿色（`#18a058`）。
2. **视觉风格割裂**：`Login.vue` 与 `MainLayout.vue` 使用紫蓝渐变（`#667eea → #764ba2`），`AiModel.vue`、`AlarmList.vue`、`AiStatsWidget.vue` 存在高饱和紫色/渐变卡片，与常规工业/政企云平台控制台的克制、专业感不符。
3. **壳层与内容区层次不够清晰**：`MainLayout.vue` 侧栏宽度 240px、菜单内嵌彩色英文小方块（`OB`/`DS`/`AI`/`TR`/`CR`）、底部居中显示 `vX.X.X Community`；内容区缺乏统一的“浅灰画布 + 页面标题 + 白色圆角主卡片”容器规范；表格、筛选条与弹窗表单对齐风格不统一。
4. **品牌强绑定**：`index.html`、`MainLayout.vue`、`Login.vue`、`McpServer.vue` 与 i18n 文件中硬编码了 `EdgeLiteGateway`、`Community Edition` 与水晶多边形 SVG Logo。

### 1.2 第一阶段边界（严格约束）
- **Goals（要做）**：
  - 建立企业级浅色云控制台设计系统（`#1664FF` 企业蓝主色、`#F4F6F9` 浅灰画布、`#FFFFFF` 纯白侧栏/顶栏/卡片、`#F7F8FA` 表头与分组容器）。
  - 统一 `MainLayout.vue`、`Login.vue`、全局组件与全站 ~35 个视图页面的视觉层级、按钮规范、表格样式、状态胶囊与弹窗表单对齐方式。
  - 替换默认系统名称为 **“轻量级边缘网关”**，设计并替换全套 Logo / Favicon（移除 `Community` / `Community Edition` 字样）。
  - 保留并美化暗色模式适配（浅色模式为默认外观，手动切换暗色模式时保持蓝色主色与完整对比度不破版）。
- **Non-Goals（第一阶段不做）**：
  - **不改动任何后端代码**（`src/edgelite/` 保持原样）。
  - **不做功能增删**：保留所有现有页面功能、API 调用、WebSocket、命令面板（`Ctrl+K`）、快捷键帮助（`?`）、通知中心、亮暗切换与中英文切换。
  - **不做菜单调整**：保留 `MainLayout.vue` 现有菜单分组与路由映射（仅移除内嵌彩色方块装饰，改用统一线条图标）。
  - **不做动态品牌配置功能**：参考图 4 仅作界面排版与表单视觉风格参考，不在第一阶段新增“品牌上传/配置接口”。
- **Anti-Goals（禁止出现）**：
  - 禁止残留默认 Naive UI 绿色（`#18a058`）主按钮或紫红渐变（`#667eea` / `#764ba2` / `#8b5cf6` / `#ec4899`）英雄卡片。
  - 禁止破坏 `vue-tsc && vite build` 类型检查、既有 `i18n` 键值覆盖及移动端响应式抽屉布局。

### 1.3 工程工作区与构建前提（设计裁定）
- **目标仓库路径**：当前会话工作区 `/Users/xiaopeiyu/aigent/inspur/test-edgelite` 为空目录。经确认后，实施阶段第一步将从 `https://github.com/suoten/EdgeLiteGateway.git` 克隆代码到 `/Users/xiaopeiyu/aigent/inspur/test-edgelite`（不改动同级其他目录），并将本设计文档归档至仓库 `docs/superpowers/specs/2026-12-02-ui-redesign-design.md`。
- **前端依赖与校验**：在 `web/` 目录执行 `npm install` 后，使用 `npm run build:check`（`vue-tsc && vite build`）及仓库 `scripts/check_i18n_coverage.py` 验证构建与国际化完整性。

---

## 2. 方案选型（Approaches）

| 方案 | 说明 | 权衡 | 结论 |
| :--- | :--- | :--- | :--- |
| **方案 A：全量企业级 UI 重塑** | 设计令牌 + Shell/Login 重构 + 统一页头/白卡/表格/弹窗规范 + 全站视图逐类视觉对齐 | 覆盖面广（~35 视图），但视觉高度统一、无“外壳新内页旧”割裂感 | **已选定** |
| **方案 B：仅主题 + 壳层换肤** | 仅改 `themeOverrides`、`MainLayout.vue` 与 `Login.vue` | 改动小，但内页紫色卡片、散乱工具栏无法对齐参考图规范 | 淘汰 |
| **方案 C：仅换色与去品牌** | 仅替换颜色常量与文案 Logo | 无法改善排版层级与表单/表格质感 | 淘汰 |

---

## 3. 整体视觉设计规范

### 3.1 设计令牌（Design Tokens）

新增 `web/src/theme/themeOverrides.ts` 与 `web/src/styles/enterprise.css`：

| 类别 | Token / CSS 变量 | 浅色模式值（默认） | 暗色模式值（兼容切换） | 用途说明 |
| :--- | :--- | :--- | :--- | :--- |
| **品牌主色** | `--elg-primary` | `#1664FF` | `#3C7EFF` | 主按钮、侧栏激活背景、链接、聚焦边框 |
| **主色悬浮 / 按下** | `--elg-primary-hover` / `--elg-primary-pressed` | `#3C7EFF` / `#0E4FD6` | `#5E94FF` / `#1664FF` | 交互反馈 |
| **主色浅底** | `--elg-primary-light` | `#E8F3FF` | `rgba(22, 100, 255, 0.16)` | 信息标签底色、轻高亮 |
| **语义色（成功/告警/错误）** | `--elg-success` / `--elg-warning` / `--elg-error` | `#00B42A` / `#FF7D00` / `#F53F3F` | `#23C343` / `#FF9A2E` / `#F76560` | 在线/安全、警告/中危、异常/高危 |
| **语义浅底（胶囊背景）** | `success-bg` / `warning-bg` / `error-bg` / `neutral-bg` | `#E8FFEA` / `#FFF3E8` / `#FFECE8` / `#F2F3F5` | 对应 16% 透明度深底 | 表格状态胶囊（对照参考图 1、3） |
| **画布背景** | `--elg-bg-canvas` | `#F4F6F9` | `#10141B` | 主内容区底色 |
| **卡片/壳层背景** | `--elg-bg-surface` | `#FFFFFF` | `#181D26` | 侧栏、顶栏、主内容卡片、弹窗 |
| **表头/子菜单底** | `--elg-bg-subtle` | `#F7F8FA` | `#1E2430` | 表头底色、展开子菜单分组底色 |
| **边框与分割线** | `--elg-border` / `--elg-divider` | `#E5E6EB` / `#F0F1F5` | `#2B3240` / `#242A36` | 输入框、按钮、表格行分割线 |
| **文字层级** | `--elg-text-1` / `-2` / `-3` | `#1D2129` / `#4E5969` / `#86909C` | `#F2F3F5` / `#C9CDD4` / `#86909C` | 标题、正文、占位/辅助文字 |
| **圆角规范** | `--elg-radius-ctrl` / `-card` / `-modal` | `6px` / `8px` / `10px` | 同左 | 控件、卡片、弹窗统一圆角 |

### 3.2 Naive UI 全局 `themeOverrides` 关键覆盖
- **Button**：主按钮 `colorPrimary: '#1664FF'`，白底次按钮边框 `1px solid #E5E6EB`、文字 `#1D2129`，圆角 `6px`。
- **Input / Select / InputNumber**：边框 `#E5E6EB`，聚焦边框 `#1664FF` + 轻蓝外环 `0 0 0 2px rgba(22,100,255,0.12)`，圆角 `6px`。
- **Menu（侧边栏）**：
  - `itemColorActive: '#1664FF'`、`itemColorActiveHover: '#1664FF'`、`itemTextColorActive: '#FFFFFF'`、`itemIconColorActive: '#FFFFFF'`。
  - 父级展开或子项激活时，父级文字高亮 `#1664FF`（`itemTextColorChildActive: '#1664FF'`、`itemIconColorChildActive: '#1664FF'`）。
  - 菜单项高度 `40px`，左右留白 `10px`，圆角 `6px`。
- **DataTable**：
  - `thColor: '#F7F8FA'`、`thTextColor: '#4E5969'`、`thFontWeight: '600'`。
  - `tdColorHover: '#F7F9FC'`、`borderColor: '#F0F1F5'`，去除多余竖向网格线，保持横向干净分隔。
- **Card & Modal**：`borderRadius: '8px'`（Card）/ `'10px'`（Modal），卡片默认带微弱阴影 `0 1px 4px rgba(0, 0, 0, 0.04)` 与 `1px solid #EBECEF`。
- **Discrete API 同步（`web/src/utils/discreteApi.ts`）**：改为动态读取当前 `themeOverrides` 与亮暗状态，确保路由守卫及全局 `message` / `dialog` / `notification` 与应用主题完全一致。

### 3.3 品牌与自研 Logo 设计（含设计裁定）
- 新增 `web/src/constants/brand.ts` 并接入响应式 i18n（随顶栏 `中文 / EN` 切换动态更新，同时联动 `document.title`）：
  - `zh-CN` 默认系统名称：**`轻量级边缘网关`**
  - `en-US` 对应英文名称：**`Lite Edge Gateway`**（设计裁定：去除了原 `EdgeLite` 品牌字样）
  - 版本号展示统一为 `v{version}`，移除 `Community` / `Community Edition` 字样。
- 同步更新 `web/index.html` 默认 `<title>`、`web/src/i18n/zh-CN.ts`、`web/src/i18n/en-US.ts` 中含旧品牌名的键，以及 `McpServer.vue` 中的版本展示文案。
- **自研 Logo（`web/public/logo.svg`、`web/public/favicon.svg` 及公共组件 `BrandLogo.vue`）**：
  - 设计语言：极简几何企业风——以 `#1664FF` 为主色调、辅以 `#3C7EFF` 亮蓝切面，采用“六边形边缘节点 + 双向数据汇聚桥”抽象图形（在 24px 侧栏收起态、32px 展开态与 48px 登录页均保持锐利清晰）。
  - **排版方式（设计裁定）**：对照参考图 1 左上角风格，侧栏与顶栏采用**单行水平排布**（左侧图标 + 右侧加粗品牌文字 `轻量级边缘网关` / `Lite Edge Gateway`），取消原版 `EdgeLite / Gateway` 上下双行堆叠；侧栏折叠时仅保留图形标志。

---

## 4. 壳层（Shell）与核心页面重构方案

### 4.1 主框架 `web/src/layouts/MainLayout.vue`
对照参考图 1、3、4 的布局骨架，保留全部现有功能入口：
1. **左侧导航栏（`n-layout-sider`）**：
   - 宽度调整为 `220px`（折叠 `64px`），浅色模式下纯白背景 `#FFFFFF` + 右侧 `1px solid #EBECEF` 分割线，取消顶部 Logo 的紫蓝背景裁剪样式。
   - **菜单清理（仅视觉）**：保留全部菜单项与角色权限过滤逻辑（`_HIDDEN_ROUTES`、`_filterMenuItems` 不变），移除 `OB`/`DS`/`AI`/`TR`/`CR` 彩色小方块，统一使用 `NIcon` 线条图标；展开的子菜单组通过 CSS 赋予浅灰分组底色（`#F7F8FA`）与轻微内边距，激活子项呈**圆角实心企业蓝条**。
   - **左下角版本标识**：将底部居中 `v{{ version }} Community` 改为靠左对齐的小号浅灰胶囊（`v{{ version }}`，`background: #F2F3F5`，`color: #86909C`）。
2. **顶部导航栏（`n-layout-header`，高度 `56px`）**：
   - **左侧**：移动端保留抽屉触发按钮；桌面端主标题直接展示当前系统名称 **“轻量级边缘网关”**（`16px` 加粗 `#1D2129`），二级详情页（如 `DeviceDetail`）旁缀简洁面包屑导航，兼顾参考图顶栏的清爽感与子页返回可达性。
   - **右侧**：保留原有全部 6 项功能控件，统一样式为轻量化极简风格：
     - 断网警告徽标、`Ctrl+K` 全局搜索、`?` 快捷键帮助、中英文切换（显示简洁文字 `中文` / `EN`）、亮/暗模式切换、`NotificationCenter` 铃铛；
     - 用户入口：蓝底白字圆形头像（取用户名首字母大字，如 `A`）+ 用户名 + 轻量化角色徽标 + 下拉箭头（高度贴合参考图 1 右上角）。
3. **主内容区（`n-layout-content`）**：
   - 背景色设为 `var(--elg-bg-canvas)`（`#F4F6F9`），内边距 `20px 24px`。

### 4.2 登录页 `web/src/views/Login.vue`
- 去除全屏紫蓝渐变（`#667eea → #764ba2`）与浮动大圆泡背景，改为浅灰蓝企业背景（`#F4F6F9` 叠加极淡 `#1664FF` 径向光晕与细微网格质感）。
- 居中白色圆角登录卡片（宽度 `400px`，`border-radius: 12px`，柔和高阶阴影），顶部展示 `BrandLogo` + **“轻量级边缘网关”** + 登录副标题。
- 保留全部现有表单校验、CapsLock 大写提示、首次登录提示、强制改密表单与密码强度实时指示条；提交按钮采用全宽 `#1664FF` 主按钮，移除底部 `Community Edition` 字样，仅保留纯净版本号 `v{appVersion}`。

### 4.3 通用页面模板与样式规范（`enterprise.css`）
为解决各页面布局散乱问题，抽象统一视觉骨架（不强行封装破坏现有组件脚本，通过统一 CSS 类名 + 轻微模板包裹实现）：
- **标准页头 + 单卡布局（对照参考图 1、3、4，严格保持原交互逻辑）**：
  - 顶部页面标题 `.app-page-title`（`18px` 加粗 `#1D2129`，位于白色卡片外部上方，与参考图「模型管理」「任务管理」「系统配置」一致）。
  - 主体白色圆角卡片 `.app-card`（`padding: 20px`，`border-radius: 8px`）：
    - **工具栏 `.app-toolbar`（设计裁定）**：为严格遵守“第一阶段不做功能修改”，**保留各页面原有的筛选触发方式与全部操作按钮**——即保留 `DeviceList` / `RuleList` / `UserManage` 等原有的 300ms 防抖输入与即时下拉筛选、保留多行工具栏里的全部现有按钮与条件显示的「重置筛选」按钮（不强行新增“查询”按钮或隐藏现有按钮到折叠菜单）；仅在视觉上将工具栏纳入白色卡片顶部，统一对齐间距、控件高度/圆角，并将主要创建/查询类按钮设为 `#1664FF` 主蓝按钮、次要按钮设为白底描边按钮。
    - **表格规范**：表头 `#F7F8FA`；主名称/ID 列采用 `#1664FF` 可点击链接样式；协议/类型采用浅灰描边小胶囊；状态采用浅底语义胶囊（在线/成功=浅绿底绿字，告警/异常=浅红底红字，离线/待处理=浅灰底灰字）；操作列保持原有全部操作项与事件不变，仅统一按钮尺寸（`small`）、间距与主次配色。
- **弹窗表单规范（对照参考图 2）**：
  - 全局样式统一 `n-modal`（`preset="card"`）头部标题字重（`18px` `font-weight: 600`）、去除厚重分割线、`label-placement="left"` 时表单标签右对齐且带清晰红色 `*` 必填标识、输入控件圆角 `6px`、底部操作区右对齐（白底次按钮在左，实心 `#1664FF` 主按钮在最右）。

---

## 5. 全站 ~35 个视图分类改造计划

> **说明**：所有视图均保留原有 Script 逻辑、Props/Emits、API 请求、权限判断与多语言 Key，仅进行视觉结构、容器包裹与配色统一。

### 5.1 第一类：核心列表与配置页（统一“页头 + 白卡 + 工具栏 + `#F7F8FA` 表格 + 对齐弹窗”）
- **设备与规则告警**：`device/DeviceList.vue`、`rule/RuleList.vue`、`alarm/AlarmList.vue`
  - `DeviceList.vue`：将双行工具栏收纳进白色主卡顶部，保留全部筛选器（搜索、状态、协议、标签、采集状态、重置、WS 状态、表格/卡片切换）与创建/导入/发现/对比按钮，卡片视图与骨架屏同步 `#FFFFFF` + `#1664FF` 配色。
  - `AlarmList.vue`：将顶部 `.ai-stat-card-purple/indigo/cyan/pink` 4 张强紫红渐变卡片改为**纯白轻量 KPI 卡片**（顶部/左侧图标使用柔和蓝/青/橙/绿浅底方框），与下方趋势图、Top10 图表及告警列表白卡保持视觉统一；`alarm-firing-row` 高亮保留柔和浅红底边提示。
  - `RuleList.vue`：统一顶部操作栏、规则表、条件表达式编辑器（`condition-preview` 采用 `#F7F8FA` 浅灰代码底色）及创建/编辑弹窗样式。
- **系统管理配置页（17 个）**：
  - `system/UserManage.vue`、`system/AuditLog.vue`、`system/DriverConfig.vue`、`system/PlatformConfig.vue`、`system/ExpressionConfig.vue`、`system/PreprocessConfig.vue`、`system/NotifyConfig.vue`、`system/Integration.vue`、`system/McpServer.vue`、`system/MqttServer.vue`、`system/ModbusSlave.vue`、`system/SerialBridge.vue`、`system/OtaUpdate.vue`、`system/ServiceOverview.vue`。
  - 统一增加顶部页面标题 `.app-page-title`、白色 `.app-card` 外壳与分组小标题（参照图 4「品牌设置」分块排版）、对齐 `n-form` 必填星号与按钮配色。
- **AI 模型管理**：`system/AiModel.vue` & `components/AiStatsWidget.vue`
  - 去除 `.ai-engine-panel`（`#8b5cf6 → #6366f1`）和 `.stat-card-ai-*` 高饱和紫粉渐变块，改为**纯白企业概览卡片 + 左侧 `#1664FF` 图标容器 + 清晰指标排版**，模型卡片与自定义模型表格对齐图 1 风格。

### 5.2 第二类：监控、详情与数据查询视图
- **仪表盘 `Dashboard.vue`**：
  - 去除局部深紫/靛蓝点缀（`.kpi-cell-icon`、`.ai-badge-sm`、`.proto-tag`），全部改为 `#1664FF` / 语义色浅底图标容器与 `#FFFFFF` 圆角面板；保留原有全部 KPI、实时资源趋势、仪表盘、AI 统计、设备健康、协议标签与云同步状态面板。
- **数据查询与状态页**：`data/DataQuery.vue`、`system/SystemStatus.vue`、`system/GrafanaDashboard.vue`、`device/DeviceDetail.vue` 及 `device/tabs/*`（7 个子 Tab）。
  - 统一页面标题、白色主卡容器、`n-tabs` 蓝色下划线激活态与 `n-descriptions` 边框底色。
- **图表配色联动**：
  - 更新 `web/src/constants/chartPalette.ts`（`BRAND_COLORS.primary` 改为 `#1664FF`，`CATEGORICAL_PALETTE` 采用企业蓝主导的多序列清晰配色）。
  - 修复 `web/src/composables/useChartTheme.ts`：注入 `IS_DARK_KEY`（而非仅读取系统 `useOsTheme()`），使顶栏点击切换亮/暗模式时 ECharts 坐标轴、分割线与 Tooltip 同步响应式更新。

### 5.3 第三类：工业画布与工具视图（保画布功能与对比度，统一外框与控件）
- **SCADA 组态编辑器 `scada/ScadaEditor.vue`**：保留深色组态画布与组件库工作区，将顶栏与工具按钮主色由 `#667eea` 改为 `#1664FF`、同步图表系列默认蓝。
- **3D 数字孪生 `digital-twin/DigitalTwin.vue`**：保留 Three.js 深色 3D 场景与悬浮控制条，统一控制按钮激活态为 `#1664FF`、在线状态绿采用 `#00B42A`。
- **兜底视图**：`NotFound.vue`、`PlaceholderView.vue` 接入 `.app-card` 居中白卡与 `#1664FF` 返回按钮。

---

## 6. 验证标准

1. **静态类型与构建**：在 `web/` 目录执行 `npm run build:check`（`vue-tsc && vite build`）零报错通过。
2. **既有检查脚本**：运行仓库内 `scripts/check_i18n_coverage.py` 等前端静态检查无新增缺失键。
3. **视觉与交互核验**：
   - 启动前端开发/构建预览，逐页核对浅色模式（默认）：白底侧栏、圆角蓝底选中态、左下角版本胶囊、顶栏“轻量级边缘网关”+新 Logo、浅灰 `#F4F6F9` 画布、页面标题、白卡容器、浅灰表头、规范弹窗表单、登录页视觉效果。
   - 测试亮/暗主题切换、中/英文切换、移动端窄屏抽屉、`Ctrl+K` 命令面板及 `?` 快捷键弹窗均正常无破版。
