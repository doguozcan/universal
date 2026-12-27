<script setup lang="ts">
import { Head } from '@inertiajs/vue3'
import { urlFor } from '~/client'
import { useTranslation } from '~/composables/useTranslation'

const { t } = useTranslation()

function reload() {
  window.location.reload()
}
</script>

<template>
  <Head :title="t('messages.errors.server.title')" />

  <UError
    as="div"
    class="flex-1 min-h-0"
    icon="i-lucide-server-crash"
    :error="{
      status: 500,
      statusText: t('messages.errors.server.title'),
      message: t('messages.errors.server.message'),
    }"
  >
    <template #links>
      <UButton
        size="lg"
        icon="i-lucide-rotate-cw"
        variant="outline"
        color="neutral"
        :label="t('messages.errors.tryAgain')"
        @click="reload"
      />

      <UButton
        size="lg"
        :to="urlFor('home')"
        icon="i-lucide-house"
        :label="t('messages.errors.goHome')"
      />
    </template>
  </UError>
</template>
