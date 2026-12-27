/*
|--------------------------------------------------------------------------
| Events file
|--------------------------------------------------------------------------
|
| The events file is used for listening to the events emitted by the
| application and its packages.
|
*/

import logger from '@adonisjs/core/services/logger'
import emitter from '@adonisjs/core/services/emitter'

emitter.on('i18n:missing:translation', ({ locale, identifier, hasFallback }) => {
  logger.warn({ locale, identifier, hasFallback }, 'missing translation')
})
