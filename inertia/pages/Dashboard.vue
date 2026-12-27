<script setup lang="ts">
import { Head, usePage } from '@inertiajs/vue3'
import { useClipboard } from '@vueuse/core'
import { computed, onMounted, ref } from 'vue'
import { useFormat } from '~/composables/useFormat'
import { useTranslation } from '~/composables/useTranslation'
import { gettingStartedSteps } from '~/utils/getting_started_steps'

const { t } = useTranslation()
const { formatDate } = useFormat()

const page = usePage()
const user = computed(() => page.props.user!)

const memberSince = computed(() => formatDate(user.value.createdAt!, { dateStyle: 'full' }))

const stats = computed(() => [
  { title: t('messages.auth.email'), value: user.value.email, icon: 'i-lucide-mail' },
  {
    title: t('messages.dashboard.memberSince'),
    value: memberSince.value,
    icon: 'i-lucide-calendar-days',
  },
])

const storageKey = 'getting-started-progress'
const progress = ref<number[]>([])
const doneCount = computed(
  () => gettingStartedSteps.filter((_, index) => progress.value.includes(index)).length
)

onMounted(() => {
  progress.value = JSON.parse(localStorage.getItem(storageKey) ?? '[]')
})

function setDone(index: number, done: boolean | 'indeterminate') {
  progress.value =
    done === true
      ? [...new Set([...progress.value, index])]
      : progress.value.filter((item) => item !== index)
  localStorage.setItem(storageKey, JSON.stringify(progress.value))
}

const { copy, copied, text: copiedText } = useClipboard({ copiedDuring: 1500 })
</script>

<template>
  <Head :title="t('messages.nav.dashboard')" />

  <div class="w-full max-w-5xl mx-auto flex flex-col gap-6 py-6">
    <div class="flex items-center gap-4">
      <UAvatar :text="user.initials" size="lg" />

      <div>
        <h1 class="text-2xl font-bold tracking-tight text-highlighted">
          {{ t('messages.dashboard.welcome', { name: user.fullName }) }}
        </h1>
        <p class="text-muted">{{ t('messages.dashboard.overview') }}</p>
      </div>
    </div>

    <div class="grid gap-4 md:grid-cols-2">
      <UCard v-for="stat in stats" :key="stat.title">
        <p class="flex items-center gap-2 text-sm text-muted">
          <UIcon :name="stat.icon" class="size-4" />
          {{ stat.title }}
        </p>
        <p class="mt-1 text-lg font-semibold text-highlighted">{{ stat.value }}</p>
      </UCard>
    </div>

    <USeparator />

    <UCard>
      <template #header>
        <div class="flex items-start justify-between gap-4">
          <div>
            <h2 class="font-semibold text-highlighted">{{ t('messages.guide.title') }}</h2>
            <p class="text-sm text-muted">
              {{ t('messages.guide.description') }}
            </p>
          </div>
          <UBadge
            :color="doneCount === gettingStartedSteps.length ? 'primary' : 'neutral'"
            variant="subtle"
            class="shrink-0"
          >
            {{
              t('messages.guide.progress', { done: doneCount, total: gettingStartedSteps.length })
            }}
          </UBadge>
        </div>
      </template>

      <div class="flex flex-col gap-4 text-sm">
        <template v-for="(step, index) in gettingStartedSteps" :key="step.title">
          <USeparator v-if="index > 0" />

          <div class="flex gap-4" :class="{ 'opacity-60': progress.includes(index) }">
            <UCheckbox
              :id="`step-${index}`"
              class="mt-1.5"
              :model-value="progress.includes(index)"
              @update:model-value="setDone(index, $event)"
            />

            <div class="flex flex-col gap-2 min-w-0 flex-1">
              <label :for="`step-${index}`" class="flex items-center gap-2 cursor-pointer">
                <UBadge color="neutral" variant="outline">{{
                  t('messages.guide.step', { number: index + 1 })
                }}</UBadge>
                <span class="font-medium text-lg tracking-tight text-highlighted">
                  {{ t(step.title) }}
                </span>
              </label>

              <p class="text-muted tracking-tight">{{ t(step.description) }}</p>

              <div v-if="step.command" class="flex items-center gap-2">
                <UIcon name="i-lucide-terminal" class="size-4 shrink-0 text-muted" />
                <code class="rounded-md bg-elevated px-2 py-1 text-xs">{{ step.command }}</code>
                <UButton
                  :icon="copied && copiedText === step.command ? 'i-lucide-check' : 'i-lucide-copy'"
                  color="neutral"
                  variant="ghost"
                  size="xs"
                  :aria-label="t('messages.guide.copyCommand')"
                  @click="copy(step.command)"
                />
              </div>

              <div
                v-for="snippet in step.snippets"
                :key="snippet.file"
                class="rounded-md border border-default overflow-hidden"
              >
                <div
                  class="flex items-center justify-between gap-2 border-b border-default bg-elevated px-3 py-1"
                >
                  <span class="flex items-center gap-2 text-xs text-muted min-w-0">
                    <UIcon name="i-lucide-file-code" class="size-3.5 shrink-0" />
                    <span class="truncate">{{ snippet.file }}</span>
                  </span>
                  <UButton
                    :icon="
                      copied && copiedText === snippet.code ? 'i-lucide-check' : 'i-lucide-copy'
                    "
                    :label="
                      copied && copiedText === snippet.code
                        ? t('messages.guide.copied')
                        : t('messages.guide.copy')
                    "
                    color="neutral"
                    variant="ghost"
                    size="xs"
                    @click="copy(snippet.code)"
                  />
                </div>
                <pre
                  class="max-h-96 overflow-auto p-3 text-xs leading-relaxed"
                ><code>{{ snippet.code }}</code></pre>
              </div>

              <p v-if="step.result" class="flex gap-2 text-muted">
                <UIcon name="i-lucide-circle-check" class="size-4 shrink-0 mt-0.5 text-success" />
                <span>
                  <span class="font-medium text-highlighted">{{
                    t('messages.guide.expected')
                  }}</span>
                  {{ t(step.result) }}
                </span>
              </p>

              <ul v-if="step.checks" class="flex flex-col gap-2">
                <li v-for="check in step.checks" :key="check" class="flex gap-2 text-muted">
                  <UIcon name="i-lucide-circle-check" class="size-4 shrink-0 mt-0.5 text-success" />
                  <span>{{ t(check) }}</span>
                </li>
              </ul>
            </div>
          </div>
        </template>
      </div>
    </UCard>
  </div>
</template>
