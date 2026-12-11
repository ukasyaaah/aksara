<script setup lang="ts">
const props = defineProps<{
  open: boolean
  title?: string
}>()

const emit = defineEmits<{
  close: []
}>()

const dialogRef = ref<HTMLDialogElement | null>(null)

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
    class="backdrop:bg-black/50 rounded-lg border border-[var(--ui-border)] bg-[var(--ui-bg)] p-6 text-[var(--ui-text-highlighted)] shadow-xl max-w-lg w-full"
    @close="onClose"
    @keydown.esc="onClose"
  >
    <div class="space-y-4">
      <div v-if="title" class="text-lg font-semibold">{{ title }}</div>
      <slot />
    </div>
  </dialog>
</template>
