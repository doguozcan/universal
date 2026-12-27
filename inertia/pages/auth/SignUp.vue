<script setup lang="ts">
import type { AuthFormField, FormSubmitEvent } from '@nuxt/ui'
import { Head, useForm } from '@inertiajs/vue3'
import { Link } from '@adonisjs/inertia/vue'
import { computed } from 'vue'
import { urlFor } from '~/client'
import { useTranslation } from '~/composables/useTranslation'

const { t } = useTranslation()

const data = {
  fullName: '',
  email: '',
  password: '',
  passwordConfirmation: '',
}

const form = useForm(data)

const fields = computed<AuthFormField[]>(() => [
  {
    name: 'fullName',
    type: 'text',
    label: t('messages.auth.fullName'),
    placeholder: t('messages.auth.fullNamePlaceholder'),
    autocomplete: 'name',
    required: true,
    error: form.errors.fullName,
  },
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
    placeholder: t('messages.auth.signUp.passwordPlaceholder'),
    help: t('messages.auth.signUp.passwordHelp', { min: 8, max: 32 }),
    autocomplete: 'new-password',
    required: true,
    error: form.errors.password,
  },
  {
    name: 'passwordConfirmation',
    type: 'password',
    label: t('messages.auth.passwordConfirmation'),
    placeholder: t('messages.auth.signUp.confirmationPlaceholder'),
    autocomplete: 'new-password',
    required: true,
    error: form.errors.passwordConfirmation,
  },
])

function onSubmit(event: FormSubmitEvent<typeof data>) {
  form.transform(() => event.data).post(urlFor('registration.store'))
}
</script>

<template>
  <Head :title="t('messages.nav.signUp')" />

  <UPageCard class="w-full max-w-md m-auto">
    <UAuthForm
      :fields="fields"
      :loading="form.processing"
      :submit="{ label: t('messages.nav.signUp') }"
      icon="i-lucide-user-plus"
      :title="t('messages.auth.signUp.title')"
      :description="t('messages.auth.signUp.description')"
      @submit="onSubmit"
    >
      <template #footer>
        {{ t('messages.auth.signUp.hasAccount') }}
        <Link route="session.create" class="text-primary font-medium">
          {{ t('messages.nav.signIn') }}
        </Link>
      </template>
    </UAuthForm>
  </UPageCard>
</template>
