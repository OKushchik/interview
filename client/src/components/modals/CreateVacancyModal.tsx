import { useEffect, useState } from 'react'
import type { VacancyFormData, InterviewConfig, SeniorityLevel } from '@/types'
import { InterviewConfigFields } from './InterviewConfigFields'
import { DEFAULT_INTERVIEW_CONFIG, SENIORITY_LEVEL_OPTIONS } from '@/types'
import { hasBot, hasQuiz } from '@/utils/interviewType'
import { Modal } from '@/components/ui/Modal'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { SkillsPicker } from '@/components/vacancies/SkillsPicker'

interface CreateVacancyModalProps {
  isOpen: boolean
  onClose: () => void
  onNext: (data: VacancyFormData) => void | Promise<void>
  isSubmitting?: boolean
  error?: string | null
  /** Initial values: edit mode. */
  initial?: VacancyFormData | null
  heading?: string
  submitLabel?: string
}

export function CreateVacancyModal({
  isOpen,
  onClose,
  onNext,
  isSubmitting = false,
  error,
  initial = null,
  heading = 'Створити власну вакансію з AI',
  submitLabel = 'Ок',
}: CreateVacancyModalProps) {
  const [title, setTitle] = useState('')
  const [level, setLevel] = useState<SeniorityLevel>('middle')
  const [skills, setSkills] = useState<string[]>([])
  const [configEnabled, setConfigEnabled] = useState(false)
  const [config, setConfig] = useState<InterviewConfig>(DEFAULT_INTERVIEW_CONFIG)

  // The form is filled on open (initial values or empty) and cleared on close,
  // so entered data is not lost on a request error.
  useEffect(() => {
    setTitle(isOpen ? initial?.title ?? '' : '')
    setLevel(isOpen ? initial?.level ?? 'middle' : 'middle')
    setSkills(isOpen ? initial?.skills ?? [] : [])
    setConfigEnabled(isOpen ? Boolean(initial?.interviewConfig) : false)
    // Old saved configs may lack codingCount, so we fill in defaults.
    setConfig(isOpen ? { ...DEFAULT_INTERVIEW_CONFIG, ...initial?.interviewConfig } : DEFAULT_INTERVIEW_CONFIG)
  }, [isOpen, initial])

  // With a fixed config at least one section (Quiz, Online Bot or coding) must be selected.
  const configValid = !configEnabled || hasQuiz(config) || hasBot(config) || config.enableCoding
  const canSubmit = Boolean(title.trim()) && skills.length > 0 && configValid

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!canSubmit) return
    void onNext({ title: title.trim(), level, skills, interviewConfig: configEnabled ? config : null })
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={heading} size="xl">
      <form onSubmit={handleSubmit} className="space-y-6">
        <Input
          label="Назва вакансії"
          placeholder="Наприклад: Fullstack Developer"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <div className="space-y-3">
          <label className="block text-sm font-medium text-muted">Рівень (Seniority)</label>
          <div className="grid grid-cols-3 gap-3">
            {SENIORITY_LEVEL_OPTIONS.map((l) => (
              <button
                key={l.value}
                type="button"
                onClick={() => setLevel(l.value)}
                className={`p-3 rounded-xl border text-center transition-all ${
                  level === l.value
                    ? 'border-primary bg-primary/10 text-text'
                    : 'border-border text-muted hover:border-border-hover'
                }`}
              >
                <span className="text-lg">{l.emoji}</span>
                <p className="text-sm font-medium mt-1">{l.label}</p>
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          <label className="block text-sm font-medium text-muted">
            Необхідні скіли (оберіть мінімум 1)
          </label>
          <SkillsPicker value={skills} onChange={setSkills} />
          {skills.length > 0 && (
            <p className="text-xs text-muted">Обрано: {skills.join(', ')}</p>
          )}
        </div>

        <div className="space-y-4">
          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={configEnabled}
              onChange={(e) => setConfigEnabled(e.target.checked)}
              className="w-4 h-4 accent-primary"
            />
            <span className="text-sm font-medium text-text">Конфігурація співбесіди</span>
          </label>
          <p className="text-xs text-muted -mt-2">
            {configEnabled
              ? 'Усі користувачі проходитимуть співбесіду з цією конфігурацією.'
              : 'Кожен користувач налаштовуватиме конфігурацію сам.'}
          </p>
          {configEnabled && <InterviewConfigFields value={config} onChange={setConfig} separateCounts />}
        </div>

        {configEnabled && !configValid && (
          <p className="text-sm text-red-400">Оберіть хоча б один розділ: Quiz, Online Bot або онлайн кодинг.</p>
        )}

        {error && <p className="text-sm text-red-400">{error}</p>}

        <div className="flex justify-end gap-3 pt-2">
          <Button type="button" variant="ghost" onClick={onClose} disabled={isSubmitting}>Скасувати</Button>
          <Button type="submit" disabled={isSubmitting || !canSubmit}>
            {isSubmitting ? 'Збереження…' : submitLabel}
          </Button>
        </div>
      </form>
    </Modal>
  )
}
