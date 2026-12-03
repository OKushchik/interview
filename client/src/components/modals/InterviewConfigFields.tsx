import type { InterviewConfig, InterviewConfigLimits } from '@/types'
import { INTERVIEW_TYPE_OPTIONS } from '@/types'
import { hasBot, hasQuiz, typeFromFlags } from '@/utils/interviewType'
import { Slider } from '@/components/ui/Slider'
import { Toggle } from '@/components/ui/Toggle'

interface InterviewConfigFieldsProps {
  value: InterviewConfig
  onChange: (value: InterviewConfig) => void
  limits?: InterviewConfigLimits
  /** Hides online coding: the vacancy has no coding tasks. */
  hideCoding?: boolean
  /** Separate sliders for Quiz and Online Bot (vacancy config) instead of one for the chosen type. */
  separateCounts?: boolean
  /** Maximum of Online Bot questions (when limits are given). */
  botLimit?: number
}

/** Interview configuration fields: type, question count, online coding. */
export function InterviewConfigFields({ value, onChange, limits, hideCoding = false, separateCounts = false, botLimit }: InterviewConfigFieldsProps) {
  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <label className="block text-sm font-medium text-muted">Тип співбесіди</label>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {INTERVIEW_TYPE_OPTIONS.map((t) => {
            const Icon = t.icon
            const selected = t.value === 'quiz' ? hasQuiz(value) : hasBot(value)
            const toggle = () => {
              const quiz = t.value === 'quiz' ? !selected : hasQuiz(value)
              const bot = t.value === 'bot' ? !selected : hasBot(value)
              // At least one type must stay selected.
              if (quiz || bot) onChange({ ...value, type: typeFromFlags(quiz, bot) })
            }
            return (
              <label
                key={t.value}
                className={`p-4 rounded-xl border text-left transition-all cursor-pointer ${
                  selected ? 'border-primary bg-primary/10' : 'border-border hover:border-border-hover'
                }`}
              >
                <div className="flex items-center gap-3 mb-2">
                  <input type="checkbox" checked={selected} onChange={toggle} className="w-4 h-4 accent-primary shrink-0" />
                  <Icon size={20} className={selected ? 'text-primary' : 'text-muted'} />
                  <span className="font-medium text-text">{t.label}</span>
                </div>
                <p className="text-xs text-muted">{t.description}</p>
              </label>
            )
          })}
        </div>
      </div>

      {(separateCounts || hasQuiz(value)) && (
        <Slider
          label={separateCounts ? 'Кількість питань Quiz' : 'Кількість питань'}
          value={value.questionCount}
          min={1}
          max={limits ? limits.questions : 20}
          onChange={(e) => onChange({ ...value, questionCount: Number(e.target.value) })}
        />
      )}
      {(separateCounts || hasBot(value)) && (
        <Slider
          label={separateCounts ? 'Кількість питань Online Bot' : 'Кількість питань'}
          value={value.botCount ?? value.questionCount}
          min={1}
          max={botLimit ?? (limits ? limits.questions : 20)}
          onChange={(e) => onChange({ ...value, botCount: Number(e.target.value) })}
        />
      )}
      {!hideCoding && (
      <Toggle
        label="Онлайн кодинг"
        description="Додати секцію з написанням коду"
        checked={value.enableCoding}
        onChange={(enableCoding) => onChange({ ...value, enableCoding })}
      />
      )}

      {!hideCoding && value.enableCoding && (
        <Slider
          label="Кількість завдань з кодингу"
          value={value.codingCount}
          min={1}
          max={limits ? limits.coding : 20}
          onChange={(e) => onChange({ ...value, codingCount: Number(e.target.value) })}
        />
      )}
    </div>
  )
}
