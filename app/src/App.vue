<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useAppStore } from '@/stores/app'

const route = useRoute()
const appStore = useAppStore()

const menus = [
  { index: '/dashboard', icon: 'Odometer', label: '经营看板' },
  { index: '/drill', icon: 'DataAnalysis', label: '下钻分析' },
  { index: '/trend', icon: 'TrendCharts', label: '历史趋势' },
  { index: '/tasks', icon: 'List', label: '任务中心' },
  { index: '/upload', icon: 'Upload', label: '数据上传' },
  { index: '/ai', icon: 'MagicStick', label: 'AI 分析助手' },
  { index: '/threshold', icon: 'Setting', label: '阈值设置' },
  { index: '/org', icon: 'User', label: '组织与权限' },
]

const activeMenu = computed(() => route.path)
const title = computed(() => (route.meta?.title as string) ?? '经营看板')
const weeks = Array.from({ length: 53 }, (_, i) => i + 1)
</script>

<template>
  <el-container class="app-shell">
    <el-aside width="220px" class="app-sidebar">
      <div class="app-brand">
        <span class="app-logo">Z</span>
        <span>亚马逊运营中台</span>
      </div>
      <el-menu
        class="app-menu"
        :default-active="activeMenu"
        router
        background-color="transparent"
        text-color="#cbd5e1"
        active-text-color="#ffffff"
      >
        <el-menu-item v-for="m in menus" :key="m.index" :index="m.index">
          <el-icon><component :is="m.icon" /></el-icon>
          <span>{{ m.label }}</span>
        </el-menu-item>
      </el-menu>
    </el-aside>

    <el-container>
      <el-header class="app-header">
        <div class="app-title">{{ title }}</div>
        <div class="app-header-actions">
          <el-select v-model="appStore.site" style="width: 132px">
            <el-option label="阿联酋站" value="阿联酋站" />
            <el-option label="沙特站" value="沙特站" />
          </el-select>
          <el-select v-model="appStore.week" style="width: 132px">
            <el-option v-for="w in weeks" :key="w" :label="`第 ${w} 周`" :value="w" />
          </el-select>
          <el-tag type="primary">总监</el-tag>
        </div>
      </el-header>

      <el-main class="app-main">
        <router-view />
      </el-main>
    </el-container>
  </el-container>
</template>
