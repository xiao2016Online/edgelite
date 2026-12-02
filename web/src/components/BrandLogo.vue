<template>
  <div class="brand-logo" :class="{ 'brand-logo--compact': compact }">
    <svg
      class="brand-logo__mark"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 40 40"
      :width="size"
      :height="size"
      aria-hidden="true"
    >
      <rect x="2" y="2" width="36" height="36" rx="9" fill="#1664FF" />
      <path
        d="M20 8L30 13.8V26.2L20 32L10 26.2V13.8L20 8Z"
        fill="none"
        stroke="#FFFFFF"
        stroke-width="2"
        stroke-linejoin="round"
        opacity="0.92"
      />
      <path
        d="M20 8V20M20 20L30 13.8M20 20L10 26.2"
        stroke="#94BFFF"
        stroke-width="1.8"
        stroke-linecap="round"
      />
      <circle cx="20" cy="20" r="3.4" fill="#FFFFFF" />
      <circle cx="20" cy="8.4" r="2" fill="#FFFFFF" />
      <circle cx="29.6" cy="25.8" r="2" fill="#94BFFF" />
      <circle cx="10.4" cy="25.8" r="2" fill="#94BFFF" />
    </svg>
    <span
      v-if="showText"
      class="brand-logo__text"
      :style="textColor ? { color: textColor } : undefined"
    >
      {{ brandTitle }}
    </span>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useCurrentLocale } from '@/i18n'
import { getBrandName } from '@/constants/brand'

const props = withDefaults(defineProps<{
  size?: number
  showText?: boolean
  textColor?: string
  compact?: boolean
}>(), {
  size: 28,
  showText: true,
  textColor: '',
  compact: false,
})

const locale = useCurrentLocale()
const brandTitle = computed(() => getBrandName(locale.value))
void props
</script>

<style scoped>
.brand-logo {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
  user-select: none;
}

.brand-logo--compact {
  gap: 8px;
}

.brand-logo__mark {
  flex-shrink: 0;
  display: block;
}

.brand-logo__text {
  font-size: 16px;
  font-weight: 700;
  letter-spacing: 0.2px;
  color: var(--elg-primary, #1664FF);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  line-height: 1.2;
}
</style>
