import { isEmptyList } from '../lib/empty.js'
import { codingTaskCount } from '../lib/codingCount.js'
import { botCount, hasBot, hasQuiz } from '../lib/questionCount.js'
import { pickRandom } from '../lib/pickRandom.js'

export async function prepareInterview(vacancy, config, generator) {
  let quizQuestions = []
  let botQuestions = []
  let codingTasks = []

  if (hasQuiz(config)) {
    if (!isEmptyList(vacancy.quizQuestions)) {
      quizQuestions = pickRandom(vacancy.quizQuestions, config.questionCount)
    } else if (config.questionCount > 0) {
      quizQuestions = await generator.generateQuiz(vacancy, config.questionCount)
    }
  }

  if (hasBot(config)) {
    if (!isEmptyList(vacancy.botQuestions)) {
      botQuestions = pickRandom(vacancy.botQuestions, botCount(config))
    } else if (botCount(config) > 0) {
      botQuestions = await generator.generateBot(vacancy, botCount(config))
    }
  }

  const codingCount = codingTaskCount(config)
  if (codingCount > 0) {
    if (!isEmptyList(vacancy.codingTasks)) {
      codingTasks = pickRandom(vacancy.codingTasks, codingCount)
    } else {
      codingTasks = (await generator.generateCoding(vacancy, codingCount)) ?? []
    }
  }

  return { quizQuestions, botQuestions, codingTasks }
}
