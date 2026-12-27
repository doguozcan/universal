<script setup lang="ts">
import { computed } from 'vue'
import { Head } from '@inertiajs/vue3'
import { useTranslation } from '~/composables/useTranslation'

const { t } = useTranslation()

const stack = computed(() => [
  {
    name: 'Inertia',
    icon: 'i-lucide-layers',
    description: t('messages.home.stack.inertia'),
  },
  {
    name: 'Vue',
    icon: 'i-lucide-zap',
    description: t('messages.home.stack.vue'),
  },
  {
    name: 'Adonis',
    icon: 'i-lucide-server',
    description: t('messages.home.stack.adonis'),
  },
  {
    name: 'Nuxt UI',
    icon: 'i-lucide-paintbrush',
    description: t('messages.home.stack.nuxtUi'),
  },
])
</script>

<template>
  <Head :title="t('messages.nav.home')" />

  <div class="w-full max-w-5xl mx-auto flex flex-col gap-12 py-12">
    <section class="flex flex-col items-center text-center gap-6">
      <UBadge color="neutral" variant="subtle">{{ t('messages.home.badge') }}</UBadge>

      <h1 class="text-4xl sm:text-5xl font-bold tracking-tight text-highlighted">
        {{ t('messages.home.title') }}
      </h1>

      <p class="max-w-xl text-lg text-muted">{{ t('messages.home.tagline') }}</p>
    </section>

    <USeparator />

    <section class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <UCard v-for="item in stack" :key="item.name">
        <div class="flex items-center justify-between">
          <UIcon :name="item.icon" class="size-5 text-muted" />
          <span class="text-2xl font-bold italic text-muted">{{ item.name[0] }}</span>
        </div>

        <h2 class="mt-4 font-semibold text-highlighted">{{ item.name }}</h2>

        <p class="mt-1 text-sm text-muted">{{ item.description }}</p>
      </UCard>
    </section>
  </div>
</template>
