export type ToastItem = {
  id: string
  title: string
  description?: string
  color?: 'success' | 'warning' | 'error' | 'info'
  icon?: string
}

export function useToast() {
  const toasts = useState<ToastItem[]>('app-toasts', () => [])

  function add(toast: Omit<ToastItem, 'id'>) {
    const id = Math.random().toString(36).substring(2, 9)
    toasts.value.push({ id, ...toast })
    setTimeout(() => {
      toasts.value = toasts.value.filter((t) => t.id !== id)
    }, 5000)
  }

  function remove(id: string) {
    toasts.value = toasts.value.filter((t) => t.id !== id)
  }

  return { toasts, add, remove }
}
