import { Target, Bot } from 'lucide-react'
import type { InterviewConfig } from './interface'
import type { ManualSection, ModalSize, SeniorityLevel, VacancyJsonAction } from './type'

export const SENIORITY_LABELS: Record<SeniorityLevel, string> = {
  junior: 'Junior',
  middle: 'Middle',
  senior: 'Senior',
}

export const SENIORITY_COLORS: Record<SeniorityLevel, string> = {
  junior: 'text-emerald-400',
  middle: 'text-yellow-400',
  senior: 'text-red-400',
}

export const AVAILABLE_SKILLS = [
  'AI', 'Angular', 'AWS', 'C#', 'CI/CD',
  'Docker', 'Git', 'GraphQL', 'Java', 'JavaScript',
  'Kubernetes', 'Laravel', 'LLM / Prompt Engineering', 'Machine Learning', 'MongoDB',
  'Next.js', 'Node.js', 'PostgreSQL', 'Python', 'React',
  'Redis', 'REST API', 'Tailwind CSS', 'TypeScript', 'Vue',
]

/** Defaults when the vacancy has no fixed config: Quiz 20, Online Bot 1, online coding 1. */
export const DEFAULT_INTERVIEW_CONFIG: InterviewConfig = {
  type: 'both',
  questionCount: 20,
  botCount: 1,
  enableCoding: true,
  codingCount: 1,
}

export const INTERVIEW_TYPE_OPTIONS: { value: 'quiz' | 'bot'; label: string; description: string; icon: typeof Target }[] = [
  {
    value: 'quiz',
    label: 'Quiz (Тести)',
    description: 'Питання з 4 варіантами відповідей',
    icon: Target,
  },
  {
    value: 'bot',
    label: 'Online Bot',
    description: 'Вільна форма з текстом або голосом',
    icon: Bot,
  },
]

export const SENIORITY_LEVEL_OPTIONS: { value: SeniorityLevel; label: string; emoji: string }[] = [
  { value: 'junior', label: 'Junior', emoji: '🟢' },
  { value: 'middle', label: 'Middle', emoji: '🟡' },
  { value: 'senior', label: 'Senior', emoji: '🔴' },
]

/** If the DB has no questions, the server generates them, so the limit is the usual maximum of 20. */
export const GENERATED_MAX = 20

/** Quiz slider maximum in the vacancy config (AI creation). */
export const QUIZ_COUNT_MAX = 50

export const MODAL_SIZES: Record<ModalSize, string> = {
  md: 'max-w-md',
  lg: 'max-w-lg',
  xl: 'max-w-2xl',
}

export const VACANCY_JSON_OPTIONS: { value: VacancyJsonAction; label: string }[] = [
  { value: 'import', label: 'Імпорт JSON' },
  { value: 'export', label: 'Експорт JSON' },
]

export const VACANCY_JSON_EXAMPLE = `{
  "quizQuestions": [
    {
      "id": "q1",
      "question": "Текст питання",
      "options": ["A", "B", "C", "D"],
      "correctIndex": 0,
      "explanation": "Пояснення (необов'язково)"
    }
  ],
  "botQuestions": [
    { "id": "b1", "question": "Текст питання", "answer": "Еталонна відповідь (необов'язково)" }
  ],
  "codingTasks": [
    { "id": "coding-1", "title": "Назва", "description": "Опис завдання", "starterCode": "// код" }
  ]
}`

export const MANUAL_SECTIONS: ManualSection[] = ['quiz', 'bot', 'coding']

export const MANUAL_SECTION_LABELS: Record<ManualSection, string> = {
  quiz: 'Quiz',
  bot: 'Online Bot',
  coding: 'Coding Task',
}

export const TEXTAREA_CLASS =
  'w-full px-4 py-2.5 rounded-xl bg-background/50 border border-border text-text placeholder:text-muted/50 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/30 transition-colors'

/** Maximum topic text length (matches the server). */
export const TOPIC_CONTENT_MAX = 50000

export const TOPIC_QUESTION_COUNT_DEFAULT = 10
