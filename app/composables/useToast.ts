export function useToast() {
  const toast = inject<{
    add: (t: { title: string; description?: string; color?: string }) => void
    remove: (id: string) => void
  }>('toast')

  if (!toast) {
    return {
      add: (t: { title: string; description?: string }) => console.log('Toast:', t.title, t.description),
    }
  }

  return toast
}
