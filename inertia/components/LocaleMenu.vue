<script setup lang="ts">
import { router, usePage } from '@inertiajs/vue3'
import { urlFor } from '~/client'
import { locales } from '~/utils/locales'
import { useTranslation } from '~/composables/useTranslation'

const page = usePage()
const { t } = useTranslation()

function updateLocale(locale: string) {
  if (locale === page.props.locale) {
    return
  }

  router.put(urlFor('locale.update'), { locale }, { preserveScroll: true })
}
</script>

<template>
  <ULocaleSelect
    :model-value="page.props.locale"
    :locales="locales"
    :aria-label="t('messages.nav.language')"
    @update:model-value="updateLocale"
  />
</template>
