import { inject } from '@adonisjs/core'
import User from '#models/user'
import { signUpValidator } from '#validators/user'
import { LocaleService } from '#services/locale_service'
import type { HttpContext } from '@adonisjs/core/http'

@inject()
export default class RegistrationController {
  constructor(protected localeService: LocaleService) {}

  async create({ inertia }: HttpContext) {
    return inertia.render('auth/SignUp', {})
  }

  async store({ request, response, auth, session, i18n }: HttpContext) {
    const { fullName, email, password } = await request.validateUsing(signUpValidator)

    const user = await User.create({ fullName, email, password, locale: i18n.locale })

    await auth.use('web').login(user)

    this.localeService.save(i18n.locale)

    session.flash('success', i18n.t('flash.signedUp'))

    return response.redirect().toIntendedRoute('home')
  }
}
