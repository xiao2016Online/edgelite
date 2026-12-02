<template>
  <div class="not-found-page">
    <div class="app-card not-found-card">
      <n-result status="404" title="404" :description="t('common.pageNotFound')">
        <template #footer>
          <n-button type="primary" @click="$router.push('/')">{{ t('common.backToHome') }}</n-button>
        </template>
      </n-result>
    </div>
  </div>
</template>

<script setup lang="ts">
import { NResult, NButton } from 'naive-ui'
import { t } from '@/i18n'
</script>

<style scoped>
.not-found-page {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  padding: 24px;
  background: var(--elg-bg-canvas);
}
.not-found-card {
  width: 440px;
  max-width: 100%;
  padding: 40px 24px;
}
</style>
