export default defineNuxtPlugin(() => {
  const colorMode = useColorMode()
  const store = useReadStore()

  watch(
    () => colorMode.value,
    (mode) => {
      if (!store.textColorTouched) {
        store.textColor = mode === 'dark' ? 'text-white' : 'text-black'
      }
    },
    { immediate: true },
  )
})
