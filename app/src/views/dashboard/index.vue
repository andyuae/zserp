<script setup lang="ts">
const stats = [
  { label: '净销售额', value: '1,284,300', unit: 'AED', trend: '▲ 12.4%', trendType: 'up' },
  { label: '订单量', value: '8,642', unit: '', trend: '▲ 5.1%', trendType: 'up' },
  { label: '退款率', value: '18.2%', unit: '', trend: '超标 3.2%', trendType: 'danger' },
  { label: 'ACOS', value: '34.8%', unit: '', trend: '超标 4.8%', trendType: 'danger' },
  { label: '订单毛利', value: '286,500', unit: 'AED', trend: '▼ 2.3%', trendType: 'down' },
]

const alerts = [
  { owner: '廖秀清', store: 'lontime', msku: 'ZLEV1BA0001BBFYB', metric: 'ACOS', value: '46.2%', threshold: '30%' },
  { owner: '刘琛', store: 'banbole', msku: 'ZDCL36A0147BBRYB', metric: '退款率', value: '21.4%', threshold: '15%' },
  { owner: '陈君鸿', store: 'lontime', msku: 'ZPFC4BA0547BMXYA', metric: '退款率', value: '17.8%', threshold: '15%' },
  { owner: '雷艳芳', store: 'lontime', msku: 'ZTGL23A0053BBMYA', metric: '订单毛利', value: '-8.1%', threshold: '≥0' },
]
</script>

<template>
  <div>
    <div class="stat-grid">
      <el-card v-for="s in stats" :key="s.label" shadow="never">
        <div class="stat-label">{{ s.label }}</div>
        <div class="stat-value">
          {{ s.value }}
          <span v-if="s.unit" style="font-size: 12px; color: var(--app-muted)">{{ s.unit }}</span>
        </div>
        <div class="stat-trend" :class="s.trendType">{{ s.trend }}</div>
      </el-card>
    </div>

    <el-card shadow="never">
      <template #header>
        <div style="display: flex; align-items: center; justify-content: space-between">
          <span>超标预警</span>
          <el-button type="primary" size="small">批量下发任务</el-button>
        </div>
      </template>
      <el-table :data="alerts" stripe>
        <el-table-column prop="owner" label="负责人" width="120" />
        <el-table-column prop="store" label="店铺" width="120" />
        <el-table-column prop="msku" label="MSKU" min-width="180" />
        <el-table-column prop="metric" label="指标" width="120" />
        <el-table-column prop="value" label="当前值" width="120">
          <template #default="{ row }">
            <span style="color: var(--app-danger)">{{ row.value }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="threshold" label="阈值" width="100" />
        <el-table-column label="操作" width="120">
          <template #default>
            <el-button link type="primary">下发任务</el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>
  </div>
</template>
