/** Question count for a type: Online Bot has its own botCount (old configs share questionCount). */
export const hasQuiz = (config) => config.type === 'quiz' || config.type === 'both'

export const hasBot = (config) => config.type === 'bot' || config.type === 'both'

/** Interview type: 'quiz', 'bot', 'both' (Quiz first, then Online Bot) or 'none' (coding only). */
export const quizCount = (config) => (hasQuiz(config) ? config.questionCount : 0)

export const botCount = (config) => (hasBot(config) ? config.botCount ?? config.questionCount : 0)
