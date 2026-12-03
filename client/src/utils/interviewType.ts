import type { InterviewConfig, InterviewType } from '@/types'

export const hasQuiz = (config: Pick<InterviewConfig, 'type'>) => config.type === 'quiz' || config.type === 'both'
export const hasBot = (config: Pick<InterviewConfig, 'type'>) => config.type === 'bot' || config.type === 'both'

/** Interview type from the Quiz / Online Bot checkboxes ('none' when neither is selected, e.g. coding only). */
export const typeFromFlags = (quiz: boolean, bot: boolean): InterviewType =>
  quiz && bot ? 'both' : quiz ? 'quiz' : bot ? 'bot' : 'none'
