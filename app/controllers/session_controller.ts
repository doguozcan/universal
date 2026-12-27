import { inject } from '@adonisjs/core'
import User from '#models/user'
import { signInValidator } from '#validators/user'
import { LocaleService } from '#services/locale_service'
import type { HttpContext } from '@adonisjs/core/http'

@inject()
export default class SessionController {
  constructor(protected localeService: LocaleService) {}

  async create({ inertia }: HttpContext) {
    return inertia.render('auth/SignIn', {})
  }

  async store({ request, auth, response, session, i18n }: HttpContext) {
    const { email, password, rememberMe } = await request.validateUsing(signInValidator)

    const user = await User.verifyCredentials(email, password)

    await auth.use('web').login(user, !!rememberMe)

    if (user.locale) {
      this.localeService.save(user.locale)

      i18n.switchLocale(user.locale)
    }

    session.flash('success', i18n.t('flash.signedIn'))

    return response.redirect().toIntendedRoute('home')
  }

  async destroy({ auth, response, session, inertia, i18n }: HttpContext) {
    await auth.use('web').logout()

    inertia.clearHistory()

    session.flash('success', i18n.t('flash.signedOut'))

    return response.redirect().toRoute('home')
  }
}
