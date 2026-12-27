import { en, fr, tr } from '@nuxt/ui/locale'

export const locales = [en, fr, tr]

export function findLocale(code: string) {
  return locales.find((locale) => locale.code === code) ?? en
}
