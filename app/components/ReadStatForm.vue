<script setup lang="ts">
const store = useReadStore()
</script>

<template>
  <div class="w-full max-w-md bg-[var(--color-cocoa-50)] border border-[var(--color-cocoa-200)] rounded-xl p-6 space-y-5">
    <h2 class="text-xl font-bold font-display text-[var(--color-cocoa-900)]">Input Your Reading Stats</h2>

    <form class="space-y-5">
      <div class="space-y-2">
        <label for="pages" class="block text-sm font-medium text-[var(--color-cocoa-900)]">Pages Read</label>
        <AppNumberInput
          id="pages"
          v-model="store.pages"
          placeholder="Pages"
          :min="0"
          required
        />
      </div>

      <div class="flex gap-x-5">
        <div class="w-full space-y-2">
          <label for="hour" class="block text-sm font-medium text-[var(--color-cocoa-900)]">Hour</label>
          <AppNumberInput
            id="hour"
            v-model="store.time.hour"
            placeholder="Hour"
            :min="0"
          />
        </div>
        <div class="w-full space-y-2">
          <label for="minute" class="block text-sm font-medium text-[var(--color-cocoa-900)]">Minutes</label>
          <AppNumberInput
            id="minute"
            v-model="store.time.minute"
            placeholder="Minutes"
            :min="0"
          />
        </div>
      </div>

      <div class="space-y-2">
        <label for="title" class="block text-sm font-medium text-[var(--color-cocoa-900)]">Book Title (optional)</label>
        <AppInput
          id="title"
          v-model="store.title"
          placeholder="Laut Bercerita"
        />
      </div>
    </form>

    <hr class="border-[var(--color-cocoa-200)] my-5">

    <div class="flex flex-wrap gap-x-8 gap-y-5">
      <AppRadioGroup
        :model-value="store.textColor"
        :options="[
          { label: 'White', value: 'text-white' },
          { label: 'Black', value: 'text-black' },
        ]"
        legend="Text Color"
        @update:model-value="(val: string | number) => store.setTextColor(val as 'text-black' | 'text-white')"
      />
      <AppRadioGroup
        v-model="store.orientation"
        :options="[
          { label: 'Horizontal', value: 'horizontal' },
          { label: 'Vertical', value: 'vertical' },
        ]"
        legend="Orientation"
      />
    </div>
  </div>
</template>
