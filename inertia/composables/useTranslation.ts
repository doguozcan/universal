import { usePage } from '@inertiajs/vue3'
import { IntlMessageFormat } from 'intl-messageformat'
import type auth from '../../resources/lang/en/messages/auth.json'
import type dashboard from '../../resources/lang/en/messages/dashboard.json'
import type errors from '../../resources/lang/en/messages/errors.json'
import type guide from '../../resources/lang/en/messages/guide.json'
import type home from '../../resources/lang/en/messages/home.json'
import type nav from '../../resources/lang/en/messages/nav.json'

type Keys<T, Prefix extends string> = {
  [K in keyof T & string]: T[K] extends string ? `${Prefix}.${K}` : Keys<T[K], `${Prefix}.${K}`>
}[keyof T & string]

type Messages = {
  auth: typeof auth
  dashboard: typeof dashboard
  errors: typeof errors
  guide: typeof guide
  home: typeof home
  nav: typeof nav
}

export type MessageKey = Keys<Messages, 'messages'>

export function useTranslation() {
  const page = usePage()

  function t(key: MessageKey, values?: Record<string, string | number>): string {
    const message = page.props.messages[key]

    if (message === undefined) {
      return key
    }

    const formatter = new IntlMessageFormat(message, page.props.locale, undefined, {
      ignoreTag: true,
    })

    return String(formatter.format(values))
  }

  return { t }
}
