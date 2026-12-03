import { isEmptyList } from '../lib/empty.js'
import { botCount, quizCount } from '../lib/questionCount.js'
import { codingTaskCount } from '../lib/codingCount.js'

/**
 * Generates questions for a saved interview configuration.
 * Quiz uses questionCount, Online Bot uses botCount (falls back to questionCount);
 * codingCount online coding tasks are created if enableCoding is on.
 *
 * `current` - questions that already exist; they are kept if they match the config
 * and `force` does not require regeneration (title/level/skills changed).
 * A generation failure does not block saving the vacancy: the field stays empty,
 * and prepareInterview will create the questions during the interview.
 */
export async function generateVacancyQuestions(vacancy, config, generator, current = {}, { force = false } = {}) {
  const result = {
    quizQuestions: current.quizQuestions ?? null,
    botQuestions: current.botQuestions ?? null,
    codingTasks: current.codingTasks ?? null,
  }
  if (!config || !generator) return result

  const needsList = (list, count) => force || isEmptyList(list) || list.length !== count
  const quizTotal = quizCount(config)
  const botTotal = botCount(config)
  const codingCount = codingTaskCount(config)

  const attempt = async (label, run) => {
    try {
      return await run()
    } catch (error) {
      console.error(`Question generation failed (${label}):`, error.message)
      return undefined
    }
  }

  const [quiz, bot, coding] = await Promise.all([
    quizTotal > 0 && needsList(result.quizQuestions, quizTotal)
      ? attempt('quiz', () => generator.generateQuiz(vacancy, quizTotal))
      : undefined,
    botTotal > 0 && needsList(result.botQuestions, botTotal)
      ? attempt('bot', () => generator.generateBot(vacancy, botTotal))
      : undefined,
    codingCount > 0 && needsList(result.codingTasks, codingCount)
      ? attempt('coding', () => generator.generateCoding(vacancy, codingCount))
      : undefined,
  ])

  if (!isEmptyList(quiz)) result.quizQuestions = quiz
  if (!isEmptyList(bot)) result.botQuestions = bot
  if (!isEmptyList(coding)) result.codingTasks = coding
  if (quizTotal === 0) result.quizQuestions = null
  if (botTotal === 0) result.botQuestions = null
  if (codingCount === 0) result.codingTasks = null

  return result
}
