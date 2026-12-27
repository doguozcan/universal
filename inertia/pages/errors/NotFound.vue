<script setup lang="ts">
import { Head } from '@inertiajs/vue3'
import { urlFor } from '~/client'
import { useTranslation } from '~/composables/useTranslation'

const { t } = useTranslation()
</script>

<template>
  <Head :title="t('messages.errors.notFound.title')" />

  <UError
    as="div"
    class="flex-1 min-h-0"
    icon="i-lucide-file-x"
    :error="{
      status: 404,
      statusText: t('messages.errors.notFound.title'),
      message: t('messages.errors.notFound.message'),
    }"
    :clear="{ to: urlFor('home'), icon: 'i-lucide-house', label: t('messages.errors.goHome') }"
  />
</template>
