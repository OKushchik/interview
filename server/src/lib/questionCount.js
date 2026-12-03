/** Question count for a type: Online Bot has its own botCount (old configs share questionCount). */
export const quizCount = (config) => config.questionCount

export const botCount = (config) => config.botCount ?? config.questionCount

/** Interview type: 'quiz', 'bot' or 'both' (Quiz first, then Online Bot). */
export const hasQuiz = (config) => config.type !== 'bot'

export const hasBot = (config) => config.type !== 'quiz'
