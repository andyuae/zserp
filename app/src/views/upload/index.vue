<template>
  <el-card shadow="never">
    <template #header>数据上传</template>
    <el-upload drag action="#" :auto-upload="false">
      <el-icon style="font-size: 40px; color: var(--app-muted)"><UploadFilled /></el-icon>
      <div>将 Excel / CSV 拖到此处，或点击选择文件</div>
    </el-upload>
    <el-empty description="支持新增 / 覆盖上传，覆盖需指定第几周" style="margin-top: 12px" />
  </el-card>
</template>
