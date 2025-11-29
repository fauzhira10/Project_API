import type { HttpContext } from '@adonisjs/core/http'
import Quiz from '#models/quiz'

export default class QuizController {
  async index() {
    const quizzes = await Quiz.find()
    return quizzes
  }

  async show({ params, response }: HttpContext) {
    const quiz = await Quiz.findById(params.id)
    if (!quiz) {
      return response.notFound({ message: 'Quiz not found' })
    }
    return quiz
  }

  async store({ request, response }: HttpContext) {
    const data = request.only(['question', 'answer'])
    const quiz = await Quiz.create(data)
    return response.created(quiz)
  }

  async update({ params, request, response }: HttpContext) {
    const data = request.only(['question', 'answer'])
    const quiz = await Quiz.findByIdAndUpdate(params.id, data, { new: true })
    if (!quiz) {
      return response.notFound({ message: 'Quiz not found' })
    }
    return response.ok(quiz)
  }

  async destroy({ params, response }: HttpContext) {
    const quiz = await Quiz.findByIdAndDelete(params.id)
    if (!quiz) {
      return response.notFound({ message: 'Quiz not found' })
    }
    return response.ok({ message: 'Quiz deleted successfully' })
  }
}
