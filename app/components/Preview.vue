<script setup lang="ts">
const { downloadPNG, isGenerating } = useDownloadPng()
const store = useReadStore()
const toast = useToast()
const previewRef = ref<HTMLElement | null>(null)

function downloadPNGSafe() {
  if (!previewRef.value) {
    toast.add({
      title: 'Preview tidak tersedia',
      color: 'error',
    })
    return
  }
  downloadPNG(previewRef.value)
}
</script>

<template>
  <div class="w-full max-w-md bg-[var(--color-cocoa-50)] border border-[var(--color-cocoa-200)] rounded-xl p-6">
    <h2 class="text-xl font-bold font-display text-[var(--color-cocoa-900)] mb-6">Preview</h2>

    <div
      v-if="store.orientation === 'horizontal'"
      ref="previewRef"
      :class="['mx-auto flex flex-col items-center space-y-6 px-8', store.textColor]"
    >
      <section class="text-center">
        <p>Distance</p>
        <p class="text-2xl font-semibold">{{ store.pages ? store.pages : 0 }} Pages</p>
      </section>
      <section class="text-center">
        <p>Time</p>
        <p class="text-2xl font-semibold">
          {{ store.time.hour ? store.time.hour : 0 }}h
          {{ store.time.minute ? store.time.minute : 0 }}m
        </p>
      </section>
      <section class="text-center">
        <p>Pace</p>
        <p class="text-2xl font-semibold">{{ store.pace }} / page</p>
      </section>
      <div class="mx-auto flex max-w-xs flex-col items-center gap-y-2">
        <AppIcon name="i-lucide-book-open" class="size-15 text-center text-[var(--color-aqua-800)]" />
        <p v-if="store.title" class="text-center font-semibold wrap-anywhere">{{ store.title }}</p>
      </div>
    </div>
    <div
      v-else
      ref="previewRef"
      :class="[
        'flex flex-row-reverse items-center justify-center sm:gap-x-3 md:gap-x-7',
        store.textColor,
      ]"
    >
      <div class="space-y-6 p-7">
        <section class="text-center">
          <p>Distance</p>
          <p class="text-xl font-semibold">{{ store.pages ? store.pages : 0 }} Pages</p>
        </section>
        <section class="text-center">
          <p>Time</p>
          <p class="text-xl font-semibold">
            {{ store.time.hour ? store.time.hour : 0 }}h
            {{ store.time.minute ? store.time.minute : 0 }}m
          </p>
        </section>
        <section class="text-center">
          <p>Pace</p>
          <p class="text-xl font-semibold">{{ store.pace }} /page</p>
        </section>
      </div>
      <div class="flex max-w-xs flex-col items-center justify-center gap-y-2">
        <AppIcon name="i-lucide-book-open" class="size-27 text-center text-[var(--color-aqua-800)]" />
        <p v-if="store.title" class="w-full px-4 text-center font-semibold wrap-anywhere">
          {{ store.title }}
        </p>
      </div>
    </div>

    <div class="mt-6 flex justify-center">
      <AppButton
        variant="soft"
        :disabled="isGenerating"
        @click="downloadPNGSafe"
      >
        <AppIcon v-if="!isGenerating" name="i-lucide-download" class="size-4" />
        {{ isGenerating ? 'Generating...' : 'Download Your Stat' }}
      </AppButton>
    </div>
  </div>
</template>