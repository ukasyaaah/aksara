<script setup lang="ts">
withDefaults(
  defineProps<{
    rating?: number
    color?: string
    iconClass?: string
  }>(),
  {
    rating: 0,
    color: 'currentColor',
    iconClass: 'size-5',
  },
)
</script>

<template>
  <div class="flex items-center gap-1.5" role="img" :aria-label="`${rating ?? 0} out of 5 stars`">
    <span
      v-for="star in 5"
      :key="star"
      class="inline-flex"
      :style="{ color, opacity: star <= (rating ?? 0) ? 1 : 0.28 }"
    >
      <WrappedStarIcon :filled="star <= (rating ?? 0)" :size-class="iconClass" />
    </span>
  </div>
</template>
