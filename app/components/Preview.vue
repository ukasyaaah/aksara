<script setup lang="ts">
import { useReadStore } from '~/stores/read'

const store = useReadStore()
const { downloadPNG, isGenerating } = useDownloadPng()
const previewRef = ref<HTMLElement | null>(null)
</script>

<template>
  <UCard title="Preview" :ui="{ root: 'min-w-full md:min-w-0' }">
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
        <UIcon name="i-lucide-book-open" class="size-15 text-center text-primary" />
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
        <UIcon name="i-lucide-book-open" class="size-27 text-center text-primary" />
        <p v-if="store.title" class="w-full px-4 text-center font-semibold wrap-anywhere">
          {{ store.title }}
        </p>
      </div>
    </div>

    <template #footer>
      <div class="flex w-full justify-center">
        <UButton
          icon="i-lucide-download"
          variant="subtle"
          :loading="isGenerating"
          @click="downloadPNG(previewRef)"
        >
          Download Your Stat
        </UButton>
      </div>
    </template>
  </UCard>
</template>
