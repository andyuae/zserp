import { createRouter, createWebHashHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
  { path: '/', redirect: '/dashboard' },
  { path: '/dashboard', name: 'dashboard', component: () => import('@/views/dashboard/index.vue'), meta: { title: '经营看板' } },
  { path: '/drill', name: 'drill', component: () => import('@/views/drill/index.vue'), meta: { title: '下钻分析' } },
  { path: '/trend', name: 'trend', component: () => import('@/views/trend/index.vue'), meta: { title: '历史趋势' } },
  { path: '/tasks', name: 'tasks', component: () => import('@/views/tasks/index.vue'), meta: { title: '任务中心' } },
  { path: '/upload', name: 'upload', component: () => import('@/views/upload/index.vue'), meta: { title: '数据上传' } },
  { path: '/ai', name: 'ai', component: () => import('@/views/ai/index.vue'), meta: { title: 'AI 分析助手' } },
  { path: '/threshold', name: 'threshold', component: () => import('@/views/threshold/index.vue'), meta: { title: '阈值设置' } },
  { path: '/org', name: 'org', component: () => import('@/views/org/index.vue'), meta: { title: '组织与权限' } },
]

const router = createRouter({
  history: createWebHashHistory(),
  routes,
})

export default router
