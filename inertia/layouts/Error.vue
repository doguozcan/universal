<script setup lang="ts">
import { useAppLocale } from '~/composables/useAppLocale'

const locale = useAppLocale()
</script>

<template>
  <UApp :locale="locale">
    <main class="flex min-h-svh bg-default">
      <slot />
    </main>
  </UApp>
</template>
