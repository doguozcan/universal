import type { MessageKey } from '~/composables/useTranslation'

export type GettingStartedStep = {
  title: MessageKey
  description: MessageKey
  command?: string
  snippets?: { file: string; code: string }[]
  result?: MessageKey
  checks?: MessageKey[]
}

export const gettingStartedSteps: GettingStartedStep[] = [
  {
    title: 'messages.guide.steps.model.title',
    description: 'messages.guide.steps.model.description',
    command: 'node ace make:model Note -m -c -t',
    result: 'messages.guide.steps.model.result',
  },
  {
    title: 'messages.guide.steps.migration.title',
    description: 'messages.guide.steps.migration.description',
    snippets: [
      {
        file: 'database/migrations/<timestamp>_create_notes_table.ts',
        code: `import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'notes'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id')
      table.integer('user_id').unsigned().notNullable().references('users.id').onDelete('CASCADE')
      table.string('title').notNullable()
      table.text('content').nullable()

      table.timestamp('created_at').notNullable()
      table.timestamp('updated_at').nullable()
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}`,
      },
    ],
  },
  {
    title: 'messages.guide.steps.migrate.title',
    description: 'messages.guide.steps.migrate.description',
    command: 'node ace migration:run',
    result: 'messages.guide.steps.migrate.result',
  },
  {
    title: 'messages.guide.steps.validator.title',
    description: 'messages.guide.steps.validator.description',
    command: 'node ace make:validator note',
    snippets: [
      {
        file: 'app/validators/note.ts',
        code: `import vine from '@vinejs/vine'

export const createNoteValidator = vine.create({
  title: vine.string().trim().minLength(3).maxLength(100),
  content: vine.string().trim().maxLength(1000).optional(),
})`,
      },
    ],
  },
  {
    title: 'messages.guide.steps.transformer.title',
    description: 'messages.guide.steps.transformer.description',
    snippets: [
      {
        file: 'app/transformers/note_transformer.ts',
        code: `import { BaseTransformer } from '@adonisjs/core/transformers'
import type Note from '#models/note'

export default class NoteTransformer extends BaseTransformer<Note> {
  toObject() {
    return this.pick(this.resource, ['id', 'title', 'content', 'createdAt'])
  }
}`,
      },
    ],
  },
  {
    title: 'messages.guide.steps.controller.title',
    description: 'messages.guide.steps.controller.description',
    snippets: [
      {
        file: 'app/controllers/notes_controller.ts',
        code: `import Note from '#models/note'
import NoteTransformer from '#transformers/note_transformer'
import { createNoteValidator } from '#validators/note'
import type { HttpContext } from '@adonisjs/core/http'

export default class NotesController {
  async index({ inertia, auth }: HttpContext) {
    const notes = await Note.query().where('userId', auth.user!.id).orderBy('createdAt', 'desc')

    return inertia.render('notes/index', { notes: NoteTransformer.transform(notes) })
  }

  async store({ request, response, auth, session, i18n }: HttpContext) {
    const { title, content } = await request.validateUsing(createNoteValidator)

    await Note.create({ title, content, userId: auth.user!.id })

    session.flash('success', i18n.t('messages.notes.created'))

    return response.redirect().toRoute('notes.index')
  }

  async destroy({ params, response, auth, session, i18n }: HttpContext) {
    const note = await Note.query()
      .where('id', params.id)
      .where('userId', auth.user!.id)
      .firstOrFail()

    await note.delete()

    session.flash('success', i18n.t('messages.notes.deleted'))

    return response.redirect().toRoute('notes.index')
  }
}`,
      },
    ],
  },
  {
    title: 'messages.guide.steps.routes.title',
    description: 'messages.guide.steps.routes.description',
    snippets: [
      {
        file: 'start/routes.ts',
        code: `    router.get('notes', [controllers.Notes, 'index'])
    router.post('notes', [controllers.Notes, 'store'])
    router.delete('notes/:id', [controllers.Notes, 'destroy'])`,
      },
    ],
    result: 'messages.guide.steps.routes.result',
  },
  {
    title: 'messages.guide.steps.translations.title',
    description: 'messages.guide.steps.translations.description',
    snippets: [
      {
        file: 'resources/lang/en/messages/notes.json',
        code: `{
  "title": "Notes",
  "new": "New note",
  "hint": "Write something down. Only you can see your notes.",
  "titleField": "Title",
  "contentField": "Content",
  "save": "Save note",
  "empty": "No notes yet. Create your first one above!",
  "delete": "Delete note",
  "created": "Note created!",
  "deleted": "Note deleted!"
}`,
      },
      {
        file: 'resources/lang/tr/messages/notes.json',
        code: `{
  "title": "Notlar",
  "new": "Yeni not",
  "hint": "Bir şeyler yazın. Notlarınızı yalnızca siz görebilirsiniz.",
  "titleField": "Başlık",
  "contentField": "İçerik",
  "save": "Notu kaydet",
  "empty": "Henüz not yok. İlk notunuzu yukarıdan oluşturun!",
  "delete": "Notu sil",
  "created": "Not oluşturuldu!",
  "deleted": "Not silindi!"
}`,
      },
      {
        file: 'resources/lang/fr/messages/notes.json',
        code: `{
  "title": "Notes",
  "new": "Nouvelle note",
  "hint": "Écrivez quelque chose. Vous seul pouvez voir vos notes.",
  "titleField": "Titre",
  "contentField": "Contenu",
  "save": "Enregistrer la note",
  "empty": "Aucune note pour le moment. Créez la première ci-dessus !",
  "delete": "Supprimer la note",
  "created": "Note créée !",
  "deleted": "Note supprimée !"
}`,
      },
    ],
  },
  {
    title: 'messages.guide.steps.messageKeys.title',
    description: 'messages.guide.steps.messageKeys.description',
    snippets: [
      {
        file: 'inertia/composables/useTranslation.ts',
        code: `import type notes from '../../resources/lang/en/messages/notes.json'

type Messages = {
  auth: typeof auth
  dashboard: typeof dashboard
  errors: typeof errors
  guide: typeof guide
  home: typeof home
  nav: typeof nav
  notes: typeof notes
}`,
      },
    ],
    result: 'messages.guide.steps.messageKeys.result',
  },
  {
    title: 'messages.guide.steps.page.title',
    description: 'messages.guide.steps.page.description',
    command: 'node ace make:page notes/index',
    snippets: [
      {
        file: 'inertia/pages/notes/index.vue',
        code: `<script setup lang="ts">
import { Head, router, useForm } from '@inertiajs/vue3'
import { type Data } from '@generated/data'
import { urlFor } from '~/client'
import { useFormat } from '~/composables/useFormat'
import { useTranslation } from '~/composables/useTranslation'

defineProps<{ notes: Data.Note[] }>()

const { t } = useTranslation()
const { formatDate } = useFormat()

const form = useForm({ title: '', content: '' })

function save() {
  form.post(urlFor('notes.store'), { onSuccess: () => form.reset() })
}

function destroy(id: number) {
  router.delete(urlFor('notes.destroy', { id }), { preserveScroll: true })
}
</script>

<template>
  <Head :title="t('messages.notes.title')" />

  <div class="w-full max-w-3xl mx-auto flex flex-col gap-6 py-6">
    <UCard>
      <template #header>
        <h2 class="font-semibold text-highlighted">{{ t('messages.notes.new') }}</h2>
        <p class="text-sm text-muted">{{ t('messages.notes.hint') }}</p>
      </template>

      <UForm :state="form" class="flex flex-col gap-4" @submit="save">
        <UFormField :label="t('messages.notes.titleField')" name="title" :error="form.errors.title">
          <UInput v-model="form.title" class="w-full" />
        </UFormField>

        <UFormField :label="t('messages.notes.contentField')" name="content" :error="form.errors.content">
          <UTextarea v-model="form.content" :rows="4" class="w-full" />
        </UFormField>

        <UButton type="submit" :label="t('messages.notes.save')" :loading="form.processing" block />
      </UForm>
    </UCard>

    <p v-if="notes.length === 0" class="text-center text-muted">
      {{ t('messages.notes.empty') }}
    </p>

    <UCard v-for="note in notes" :key="note.id">
      <div class="flex items-start justify-between gap-4">
        <div class="min-w-0">
          <h3 class="font-semibold text-highlighted">{{ note.title }}</h3>
          <p class="text-sm text-muted">{{ formatDate(note.createdAt!, { dateStyle: 'medium', timeStyle: 'short' }) }}</p>
        </div>

        <UButton
          icon="i-lucide-trash-2"
          color="error"
          variant="ghost"
          :aria-label="t('messages.notes.delete')"
          @click="destroy(note.id)"
        />
      </div>

      <p v-if="note.content" class="mt-3 whitespace-pre-line text-sm">{{ note.content }}</p>
    </UCard>
  </div>
</template>`,
      },
    ],
  },
  {
    title: 'messages.guide.steps.menu.title',
    description: 'messages.guide.steps.menu.description',
    snippets: [
      {
        file: 'inertia/components/Header.vue',
        code: `    {
      label: t('messages.notes.title'),
      icon: 'i-lucide-notebook-pen',
      to: urlFor('notes.index'),
      active: client.current('notes.index'),
    },`,
      },
    ],
  },
  {
    title: 'messages.guide.steps.tryIt.title',
    description: 'messages.guide.steps.tryIt.description',
    checks: [
      'messages.guide.steps.tryIt.checks.tooShort',
      'messages.guide.steps.tryIt.checks.create',
      'messages.guide.steps.tryIt.checks.delete',
      'messages.guide.steps.tryIt.checks.language',
      'messages.guide.steps.tryIt.checks.signOut',
      'messages.guide.steps.tryIt.checks.typecheck',
    ],
  },
]
