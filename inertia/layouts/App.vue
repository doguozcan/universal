<script setup lang="ts">
import { useAppLocale } from '~/composables/useAppLocale'
import { useFlashToast } from '~/composables/useFlashToast'

const locale = useAppLocale()

useFlashToast()
</script>

<template>
  <UApp :locale="locale">
    <div class="flex flex-col min-h-svh">
      <Header />

      <UMain class="flex flex-1 min-h-0 p-4 bg-default">
        <slot />
      </UMain>

      <Footer />
    </div>
  </UApp>
</template>
