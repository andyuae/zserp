# zserp

亚马逊运营中台 —— 经营看板 + 下钻分析 + 任务闭环 + AI 助手。

当前为界面原型第一版（占位数据）：

- `index.html`：完整页面入口，左侧菜单可切换 8 个页面（经营看板、下钻分析、历史趋势、任务中心、数据上传、AI 分析助手、阈值设置、组织与权限）。
- `amazon-ops-dashboard-mockup.html`：页面原型内容。

## 技术架构

- 前端：Vue 3 + Vite + TypeScript + Element Plus + vxe-table + ECharts + Pinia + dayjs
- 后端与数据库：Neon（PostgreSQL + Auth + Object Storage + Functions + Data API + AI Gateway）
- 部署：GitHub Pages + GitHub Actions
