<script setup lang="ts">
const props = defineProps<{
  modelValue: string | number
  options: Array<{ label: string; value: string | number }>
  name?: string
  legend?: string
}>()

defineEmits<{
  'update:modelValue': [value: string | number]
}>()

const groupName = useId()
</script>

<template>
  <fieldset class="m-0 space-y-2 border-0 p-0">
    <legend v-if="legend" class="text-sm font-medium text-[var(--color-mist-300)]">{{ legend }}</legend>
    <div class="flex flex-wrap gap-2">
      <label
        v-for="opt in options"
        :key="String(opt.value)"
        class="control inline-flex min-h-11 min-w-11 cursor-pointer items-center gap-2 rounded-xl px-3.5 py-2 text-sm font-medium text-[var(--color-mist-300)] hover:text-[var(--color-mist-100)] has-[:checked]:border-[rgba(100,210,255,0.45)] has-[:checked]:bg-[rgba(10,132,255,0.16)] has-[:checked]:text-[var(--color-mist-100)] has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-[var(--color-lens-cyan)]"
      >
        <input
          type="radio"
          :name="props.name ?? groupName"
          :value="opt.value"
          :checked="modelValue === opt.value"
          class="size-4 accent-[var(--color-lens-blue)]"
          @change="$emit('update:modelValue', opt.value)"
        />
        <span>{{ opt.label }}</span>
      </label>
    </div>
  </fieldset>
</template>
