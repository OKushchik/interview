import type { InterviewConfig, InterviewType } from '@/types'

export const hasQuiz = (config: Pick<InterviewConfig, 'type'>) => config.type !== 'bot'
export const hasBot = (config: Pick<InterviewConfig, 'type'>) => config.type !== 'quiz'

/** Interview type from the Quiz / Online Bot checkboxes (at least one is always selected). */
export const typeFromFlags = (quiz: boolean, bot: boolean): InterviewType => (quiz && bot ? 'both' : bot ? 'bot' : 'quiz')
