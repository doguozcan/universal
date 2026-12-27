import { inject } from '@adonisjs/core'
import { HttpContext } from '@adonisjs/core/http'

@inject()
export class TranslationService {
  constructor(protected ctx: HttpContext) {}

  get(group: string): Record<string, string> {
    const { fallbackTranslations, localeTranslations } = this.ctx.i18n
    const messages = { ...fallbackTranslations, ...localeTranslations }

    return Object.fromEntries(
      Object.entries(messages).filter(([key]) => key.startsWith(`${group}.`))
    )
  }
}
