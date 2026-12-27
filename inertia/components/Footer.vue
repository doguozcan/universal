<script setup lang="ts">
import { useTranslation } from '~/composables/useTranslation'

const { t } = useTranslation()
const year = new Date().getFullYear()
</script>

<template>
  <UFooter class="border-t border-default">
    <template #left>
      <p class="text-sm text-muted">© {{ year }} Universal</p>
    </template>

    <template #right>
      <UButton
        to="https://github.com/doguozcan/universal"
        target="_blank"
        icon="simple-icons:github"
        variant="ghost"
        color="neutral"
        size="sm"
      >
        {{ t('messages.nav.viewSource') }}
      </UButton>
    </template>
  </UFooter>
</template>
