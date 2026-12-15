<script setup lang="ts">
const props = defineProps<{
  open: boolean
  title?: string
}>()

const emit = defineEmits<{
  close: []
}>()

const dialogRef = ref<HTMLDialogElement | null>(null)
const titleId = useId()

watch(
  () => props.open,
  (isOpen) => {
    if (!dialogRef.value) return
    if (isOpen && !dialogRef.value.open) {
      dialogRef.value.showModal()
    } else if (!isOpen && dialogRef.value.open) {
      dialogRef.value.close()
    }
  },
)

function onClose() {
  emit('close')
}
</script>

<template>
  <dialog
    ref="dialogRef"
    :aria-labelledby="title ? titleId : undefined"
    class="glass-strong m-auto w-[calc(100%-2rem)] max-w-lg rounded-[28px] p-6 text-[var(--color-mist-100)] backdrop:bg-[var(--backdrop)] sm:p-8"
    @close="onClose"
    @keydown.esc="onClose"
    @click.self="onClose"
  >
    <div class="space-y-4">
      <h2 v-if="title" :id="titleId" class="text-lg font-bold tracking-[-0.02em]">{{ title }}</h2>
      <slot />
    </div>
  </dialog>
</template>
