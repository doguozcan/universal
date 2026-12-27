<script setup lang="ts">
import type { AuthFormField, FormSubmitEvent } from '@nuxt/ui'
import { Head, useForm } from '@inertiajs/vue3'
import { Link } from '@adonisjs/inertia/vue'
import { computed } from 'vue'
import { urlFor } from '~/client'
import { useTranslation } from '~/composables/useTranslation'

const { t } = useTranslation()

const data = {
  email: '',
  password: '',
  rememberMe: true,
}

const form = useForm(data)

const fields = computed<AuthFormField[]>(() => [
  {
    name: 'email',
    type: 'email',
    label: t('messages.auth.email'),
    placeholder: t('messages.auth.emailPlaceholder'),
    autocomplete: 'email',
    required: true,
    error: form.errors.email,
  },
  {
    name: 'password',
    type: 'password',
    label: t('messages.auth.password'),
    placeholder: t('messages.auth.signIn.passwordPlaceholder'),
    autocomplete: 'current-password',
    required: true,
    error: form.errors.password,
  },
  {
    name: 'rememberMe',
    type: 'checkbox',
    label: t('messages.auth.signIn.rememberMe'),
    defaultValue: true,
  },
])

function onSubmit(event: FormSubmitEvent<typeof data>) {
  form.transform(() => event.data).post(urlFor('session.store'))
}
</script>

<template>
  <Head :title="t('messages.nav.signIn')" />

  <UPageCard class="w-full max-w-md m-auto">
    <UAuthForm
      :fields="fields"
      :loading="form.processing"
      :submit="{ label: t('messages.nav.signIn') }"
      icon="i-lucide-user-key"
      :title="t('messages.auth.signIn.title')"
      :description="t('messages.auth.signIn.description')"
      @submit="onSubmit"
    >
      <template #footer>
        {{ t('messages.auth.signIn.noAccount') }}
        <Link route="registration.create" class="text-primary font-medium">
          {{ t('messages.nav.signUp') }}
        </Link>
      </template>
    </UAuthForm>
  </UPageCard>
</template>
