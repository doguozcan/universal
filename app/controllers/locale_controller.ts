import { inject } from '@adonisjs/core'
import { LocaleService } from '#services/locale_service'
import type { HttpContext } from '@adonisjs/core/http'
import { updateLocaleValidator } from '#validators/locale'

@inject()
export default class LocaleController {
  constructor(protected localeService: LocaleService) {}

  async update({ request, response, auth }: HttpContext) {
    const { locale } = await request.validateUsing(updateLocaleValidator)

    await auth.user?.merge({ locale }).save()

    this.localeService.save(locale)

    return response.redirect().back('/')
  }
}
