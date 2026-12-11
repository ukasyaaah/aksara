<script setup lang="ts">
defineProps<{
  name: string
  class?: string
}>()
</script>

<template>
  <UIcon :name="name" :class="class" aria-hidden="true" />
</template>
