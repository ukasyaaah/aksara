<script setup lang="ts">
defineProps<{
  name: string
  class?: string | string[]
}>()
</script>

<template>
  <Icon :name="name" :class="class" aria-hidden="true" />
</template>
