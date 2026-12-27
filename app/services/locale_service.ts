import { inject } from '@adonisjs/core'
import i18nManager from '@adonisjs/i18n/services/main'
import { HttpContext } from '@adonisjs/core/http'

const LOCALE_COOKIE = 'locale'

@inject()
export class LocaleService {
  constructor(protected ctx: HttpContext) {}

  get(): string | null {
    const locale = this.ctx.request.cookie(LOCALE_COOKIE)

    return i18nManager.supportedLocales().includes(locale) ? locale : null
  }

  save(locale: string) {
    this.ctx.response.cookie(LOCALE_COOKIE, locale, { maxAge: '1y' })
  }
}
