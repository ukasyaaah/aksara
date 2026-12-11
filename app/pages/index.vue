<script setup lang="ts">
import type { ButtonProps } from '@nuxt/ui'

const link: ButtonProps = {
  label: 'Star on GitHub',
  to: 'https://github.com/ukasyaaah/readtrail',
  icon: 'i-lucide-github',
  target: '_blank',
  rel: 'noopener noreferrer',
  color: 'primary',
}
</script>
<template>
  <UContainer>
    <UPageSection
      icon="i-lucide-book-open-text"
      title="Read Trail"
      :as="{ title: 'h1' }"
      :ui="{
        description: 'items-center mx-auto max-w-xl',
      }"
    >
      <template #description>
        <p>
          Tag
          <a
            target="_blank"
            rel="noopener noreferrer"
            href="https://instagram.com/ukasyaaah"
            class="text-primary font-semibold"
            >@ukasyaaah</a
          >
          on social when you share, and bookmark this page so you can come back after every session.
        </p>
      </template>

      <template #links>
        <UButton to="/wrapped" variant="soft" icon="i-lucide-sparkles" label="Reading Wrapped" />
        <UButton variant="soft" v-bind="link" />
        <UColorModeSelect />
      </template>
      <div class="flex flex-wrap justify-center gap-3">
        <ReadStatForm />
        <Preview />
      </div>
    </UPageSection>
  </UContainer>
</template>
