<script setup lang="ts">
import type { NavigationMenuItem } from '@nuxt/ui'
import { usePage } from '@inertiajs/vue3'
import { computed } from 'vue'
import { client, urlFor } from '~/client'
import { useTranslation } from '~/composables/useTranslation'

const page = usePage()
const { t } = useTranslation()
const user = computed(() => page.props.user)

const items = computed<NavigationMenuItem[]>(() => {
  if (!user.value) {
    return []
  }

  return [
    {
      label: t('messages.nav.dashboard'),
      icon: 'i-lucide-layout-dashboard',
      to: urlFor('dashboard'),
      active: client.current('dashboard'),
    },
  ]
})
</script>

<template>
  <UHeader :to="urlFor('home')" title="Universal">
    <UNavigationMenu :items="items" />

    <template #right>
      <LocaleMenu />

      <UColorModeButton />

      <UButton
        v-if="user"
        :to="urlFor('session.destroy')"
        method="post"
        icon="i-lucide-log-out"
        :label="t('messages.nav.signOut')"
        color="neutral"
        variant="ghost"
        class="hidden lg:inline-flex"
      />

      <template v-else>
        <UButton
          :to="urlFor('session.create')"
          icon="i-lucide-user-key"
          :label="t('messages.nav.signIn')"
          color="neutral"
          variant="ghost"
          class="hidden lg:inline-flex"
        />

        <UButton
          :to="urlFor('registration.create')"
          icon="i-lucide-user-plus"
          :label="t('messages.nav.signUp')"
          class="hidden lg:inline-flex"
        />
      </template>
    </template>

    <template #body>
      <UNavigationMenu :items="items" orientation="vertical" class="-mx-2.5" />

      <USeparator v-if="items.length" class="my-4" />

      <div class="flex flex-col gap-2">
        <UButton
          v-if="user"
          :to="urlFor('session.destroy')"
          method="post"
          icon="i-lucide-log-out"
          :label="t('messages.nav.signOut')"
          color="neutral"
          variant="subtle"
          block
        />

        <template v-else>
          <UButton
            :to="urlFor('session.create')"
            icon="i-lucide-user-key"
            :label="t('messages.nav.signIn')"
            color="neutral"
            variant="subtle"
            block
          />

          <UButton
            :to="urlFor('registration.create')"
            icon="i-lucide-user-plus"
            :label="t('messages.nav.signUp')"
            block
          />
        </template>
      </div>
    </template>
  </UHeader>
</template>
