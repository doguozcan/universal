import { computed, watch } from 'vue'
import { usePage } from '@inertiajs/vue3'
import { findLocale } from '~/utils/locales'

export function useAppLocale() {
  const page = usePage()
  const locale = computed(() => findLocale(page.props.locale))

  watch(locale, ({ code }) => {
    document.documentElement.lang = code
  })

  return locale
}
