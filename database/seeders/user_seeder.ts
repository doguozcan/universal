import { UserFactory } from '#database/factories/user_factory'
import { BaseSeeder } from '@adonisjs/lucid/seeders'

export default class extends BaseSeeder {
  static environment = ['development']

  async run() {
    await UserFactory.merge({
      fullName: 'Doğu Özcan',
      email: 'dogu_ozcan@example.com',
      password: 'password',
    }).create()
  }
}
