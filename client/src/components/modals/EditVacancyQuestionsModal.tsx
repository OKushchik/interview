import { useEffect, useState } from 'react'
import { Plus, Trash2 } from 'lucide-react'
import type { ManualDrafts, Vacancy, VacancyQuestionsJson } from '@/types'
import { TEXTAREA_CLASS } from '@/types'
import { EMPTY_FACTORIES, cleanDrafts, createEmptyDrafts, draftsFromVacancy, findPartialIndex } from '@/utils/manualVacancy'
import { Modal } from '@/components/ui/Modal'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { QuizDraftsEditor } from '@/components/topics/QuizDraftsEditor'

interface EditVacancyQuestionsModalProps {
  vacancy: Vacancy | null
  onClose: () => void
  onSubmit: (questions: VacancyQuestionsJson) => void | Promise<void>
  isSubmitting?: boolean
  error?: string | null
}

const RemoveButton = ({ onClick, label }: { onClick: () => void; label: string }) => (
  <button
    type="button"
    onClick={onClick}
    className="p-1.5 rounded-lg text-muted hover:text-red-400 hover:bg-hover-strong transition-colors"
    aria-label={label}
  >
    <Trash2 size={16} />
  </button>
)

/** Editing of all vacancy questions at once: Quiz, Online Bot and coding tasks. */
export function EditVacancyQuestionsModal({ vacancy, onClose, onSubmit, isSubmitting = false, error }: EditVacancyQuestionsModalProps) {
  const [drafts, setDrafts] = useState<ManualDrafts>(createEmptyDrafts)
  const [localError, setLocalError] = useState<string | null>(null)

  useEffect(() => {
    setDrafts(vacancy ? draftsFromVacancy(vacancy) : createEmptyDrafts())
    setLocalError(null)
  }, [vacancy])

  const setBot = (index: number, question: string) =>
    setDrafts((p) => ({ ...p, bot: p.bot.map((d, i) => (i === index ? { question } : d)) }))
  const setCoding = (index: number, patch: Partial<ManualDrafts['coding'][number]>) =>
    setDrafts((p) => ({ ...p, coding: p.coding.map((d, i) => (i === index ? { ...d, ...patch } : d)) }))

  const handleSave = () => {
    const partial =
      findPartialIndex('quiz', drafts.quiz) >= 0 ||
      findPartialIndex('bot', drafts.bot) >= 0 ||
      findPartialIndex('coding', drafts.coding) >= 0
    if (partial) {
      setLocalError('Заповніть питання повністю або видаліть/очистіть його (у тесті — питання та всі 4 варіанти)')
      return
    }
    const cleaned = cleanDrafts(drafts)
    if (!cleaned.quiz.length && !cleaned.bot.length && !cleaned.coding.length) {
      setLocalError('Потрібне хоча б одне питання')
      return
    }
    setLocalError(null)
    void onSubmit({
      quizQuestions: cleaned.quiz.length ? cleaned.quiz : null,
      botQuestions: cleaned.bot.length ? cleaned.bot : null,
      codingTasks: cleaned.coding.length ? cleaned.coding : null,
    } as VacancyQuestionsJson)
  }

  const shownError = localError ?? error ?? null

  return (
    <Modal isOpen={vacancy !== null} onClose={() => !isSubmitting && onClose()} title={`Питання: ${vacancy?.title ?? ''}`} size="xl">
      <div className="space-y-6">
        <section className="space-y-2">
          <h4 className="text-sm font-semibold text-text">Quiz</h4>
          <QuizDraftsEditor drafts={drafts.quiz} onChange={(quiz) => setDrafts((p) => ({ ...p, quiz }))} />
        </section>

        <section className="space-y-2">
          <h4 className="text-sm font-semibold text-text">Online Bot</h4>
          {drafts.bot.map((draft, index) => (
            <div key={index} className="rounded-xl border border-border p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-muted">Питання {index + 1}</span>
                {drafts.bot.length > 1 && (
                  <RemoveButton label="Видалити питання" onClick={() => setDrafts((p) => ({ ...p, bot: p.bot.filter((_, i) => i !== index) }))} />
                )}
              </div>
              <textarea rows={2} value={draft.question} onChange={(e) => setBot(index, e.target.value)} className={TEXTAREA_CLASS} />
            </div>
          ))}
          <Button type="button" variant="secondary" size="sm" onClick={() => setDrafts((p) => ({ ...p, bot: [...p.bot, EMPTY_FACTORIES.bot()] }))}>
            <Plus size={14} />
            Додати питання
          </Button>
        </section>

        <section className="space-y-2">
          <h4 className="text-sm font-semibold text-text">Coding Task</h4>
          {drafts.coding.map((task, index) => (
            <div key={index} className="rounded-xl border border-border p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-muted">Завдання {index + 1}</span>
                {drafts.coding.length > 1 && (
                  <RemoveButton label="Видалити завдання" onClick={() => setDrafts((p) => ({ ...p, coding: p.coding.filter((_, i) => i !== index) }))} />
                )}
              </div>
              <Input placeholder="Назва завдання" value={task.title} onChange={(e) => setCoding(index, { title: e.target.value })} />
              <textarea
                rows={3}
                placeholder="Опис"
                value={task.description}
                onChange={(e) => setCoding(index, { description: e.target.value })}
                className={TEXTAREA_CLASS}
              />
              <textarea
                rows={4}
                placeholder="Початковий код (необов'язково)"
                value={task.starterCode}
                onChange={(e) => setCoding(index, { starterCode: e.target.value })}
                className={`${TEXTAREA_CLASS} font-mono text-sm`}
              />
            </div>
          ))}
          <Button type="button" variant="secondary" size="sm" onClick={() => setDrafts((p) => ({ ...p, coding: [...p.coding, EMPTY_FACTORIES.coding()] }))}>
            <Plus size={14} />
            Додати завдання
          </Button>
        </section>

        {shownError && <p className="text-sm text-red-400">{shownError}</p>}
        <div className="flex justify-end gap-3">
          <Button variant="ghost" onClick={onClose} disabled={isSubmitting}>
            Скасувати
          </Button>
          <Button onClick={handleSave} disabled={isSubmitting}>
            {isSubmitting ? 'Збереження…' : 'Зберегти'}
          </Button>
        </div>
      </div>
    </Modal>
  )
}
