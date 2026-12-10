<script setup lang="ts">
import type { RadioGroupItem } from '@nuxt/ui'

const store = useReadStore()

const textColorItems: RadioGroupItem[] = [
  {
    label: 'White',
    icon: 'i-lucide-sun',
    value: 'text-white',
    class: 'w-20',
  },
  {
    label: 'Black',
    icon: 'i-lucide-moon',
    value: 'text-black',
    class: 'w-20',
  },
]

const orientationItems: RadioGroupItem[] = [
  {
    label: 'Horizontal',
    icon: 'i-lucide-gap-horizontal',
    value: 'horizontal',
    class: 'w-20',
  },
  {
    label: 'Vertical',
    icon: 'i-lucide-gap-vertical',
    value: 'vertical',
    class: 'w-20',
  },
]
</script>
<template>
  <UCard title="Input Your Reading Stats">
    <UForm :state="store.$state" class="w-full space-y-5">
      <UFormField class="w-full" label="Pages Read" name="pages">
        <UInputNumber v-model="store.pages" class="w-full" :min="0" placeholder="Pages" required />
      </UFormField>

      <div class="flex gap-x-5">
        <UFormField class="w-full" label="Hour" name="time.hour">
          <UInputNumber v-model="store.time.hour" :min="0" placeholder="Hour" />
        </UFormField>

        <UFormField class="w-full" label="Minutes" name="time.minute">
          <UInputNumber v-model="store.time.minute" :min="0" placeholder="Minutes" />
        </UFormField>
      </div>
      <UFormField class="w-full" hint="optional" label="Book Title" name="title">
        <UInput v-model="store.title" class="w-full" placeholder="Laut Bercerita" />
      </UFormField>
    </UForm>

    <USeparator class="my-5" />

    <div class="flex flex-wrap gap-x-8 gap-y-5">
      <URadioGroup
        :model-value="store.textColor"
        legend="Text Color"
        variant="table"
        size="sm"
        orientation="horizontal"
        indicator="hidden"
        :items="textColorItems"
        :ui="{
          legend: 'text-default',
        }"
        @update:model-value="(value) => store.setTextColor(value as 'text-black' | 'text-white')"
      />

      <URadioGroup
        v-model="store.orientation"
        legend="Orientation"
        variant="table"
        size="sm"
        indicator="hidden"
        orientation="horizontal"
        :items="orientationItems"
        :ui="{
          legend: 'text-default',
        }"
      />
    </div>
  </UCard>
</template>
