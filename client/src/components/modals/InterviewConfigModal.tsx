import { useEffect, useState } from 'react'
import { Loader2 } from 'lucide-react'
import type { InterviewConfig, Vacancy } from '@/types'
import { DEFAULT_INTERVIEW_CONFIG, GENERATED_MAX } from '@/types'
import { Modal } from '@/components/ui/Modal'
import { Button } from '@/components/ui/Button'
import { hasBot, hasQuiz, typeFromFlags } from '@/utils/interviewType'
import { isManualVacancy } from '@/utils/manualVacancy'
import { InterviewConfigFields } from './InterviewConfigFields'

const clamp = (value: number, max: number, min = 0) => Math.min(Math.max(value, min), max)

interface InterviewConfigModalProps {
  isOpen: boolean
  onClose: () => void
  onStart: (config: InterviewConfig) => void
  isGenerating: boolean
  vacancy: Vacancy | null
  error?: string | null
}

export function InterviewConfigModal({
  isOpen,
  onClose,
  onStart,
  isGenerating,
  vacancy,
  error,
}: InterviewConfigModalProps) {
  const [config, setConfig] = useState<InterviewConfig>(DEFAULT_INTERVIEW_CONFIG)

  // The maximum is the number of questions of this type stored in the DB for the vacancy.
  const limits = {
    questions: vacancy?.quizQuestions?.length || GENERATED_MAX,
    coding: vacancy?.codingTasks?.length || GENERATED_MAX,
  }

  // On every open the form starts from the vacancy's config (if any) or defaults.
  useEffect(() => {
    if (!isOpen) return
    setConfig({ ...DEFAULT_INTERVIEW_CONFIG, ...vacancy?.interviewConfig })
  }, [isOpen, vacancy])

  const botLimit = vacancy?.botQuestions?.length || GENERATED_MAX
  const questionCount = clamp(config.questionCount, limits.questions, 1)
  const botCount = clamp(config.botCount ?? config.questionCount, botLimit, 1)
  const codingCount = clamp(config.codingCount ?? 1, limits.coding, 1)
  // A manually created vacancy without coding tasks is passed without the coding section (AI does not generate it).
  // If the vacancy has stored questions, only the sections that were generated for it can be chosen.
  const hasStored = Boolean(vacancy?.quizQuestions?.length || vacancy?.botQuestions?.length || vacancy?.codingTasks?.length)
  const available = hasStored
    ? { quiz: Boolean(vacancy?.quizQuestions?.length), bot: Boolean(vacancy?.botQuestions?.length) }
    : undefined
  const noCoding = hasStored
    ? !vacancy?.codingTasks?.length
    : vacancy !== null && isManualVacancy(vacancy) && !vacancy.codingTasks?.length
  const enableCoding = config.enableCoding && !noCoding
  const quiz = hasQuiz(config) && (available?.quiz ?? true)
  const bot = hasBot(config) && (available?.bot ?? true)
  const total = (quiz ? questionCount : 0) + (bot ? botCount : 0) + (enableCoding ? codingCount : 0)
  const effective: InterviewConfig = { ...config, type: typeFromFlags(quiz, bot), questionCount, botCount, codingCount, enableCoding }

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Конфігурація співбесіди" size="xl">
      <p className="text-sm text-muted mb-6">
        Вакансія: <span className="text-text font-medium">{vacancy?.title ?? ''}</span>
      </p>

      <div className="space-y-6">
        <InterviewConfigFields value={effective} onChange={setConfig} limits={limits} botLimit={botLimit} hideCoding={noCoding} available={available} />

        {error && (
          <p className="text-sm text-red-400">{error}</p>
        )}

        <div className="flex justify-end gap-3 pt-2">
          <Button type="button" variant="ghost" onClick={onClose} disabled={isGenerating}>
            Назад
          </Button>
          <Button onClick={() => onStart(effective)} disabled={isGenerating || total === 0}>
            {isGenerating ? (
              <>
                <Loader2 size={16} className="animate-spin" />
                Генерація питань...
              </>
            ) : (
              '🚀 Розпочати співбесіду'
            )}
          </Button>
        </div>
      </div>
    </Modal>
  )
}
