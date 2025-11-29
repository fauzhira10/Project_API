import { BaseCommand } from '@adonisjs/core/ace'
import type { CommandOptions } from '@adonisjs/core/types/ace'

export default class SeedSanitasi extends BaseCommand {
  static commandName = 'seed:sanitasi'
  static description = 'Seed categories and quiz data about sanitasi'

  static options: CommandOptions = {
    startApp: true,
  }

  async run() {
    const { default: SanitasiSeeder } = await import('#database/seeders/sanitasi_seeder')
    const seeder = new SanitasiSeeder()
    
    this.logger.info('Seeding sanitasi data...')
    await seeder.run()
    this.logger.success('Sanitasi data seeded successfully!')
  }
}
