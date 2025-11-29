import type { HttpContext } from '@adonisjs/core/http'
import Category from '#models/categories'

export default class CategoriesController {
  async index({ request }: HttpContext) {
    const search = request.input('search')
    const query = search ? { $or: [{ name: new RegExp(search, 'i') }, { content: new RegExp(search, 'i') }] } : {}
    const categories = await Category.find(query)
    return categories
  }

  async show({ params, response }: HttpContext) {
    const category = await Category.findById(params.id)
    if (!category) {
      return response.notFound({ message: 'Category not found' })
    }
    return category
  }

  async store({ request, response }: HttpContext) {
    const data = request.only(['name', 'description', 'content'])
    const category = await Category.create(data)
    return response.created(category)
  }

  async update({ params, request, response }: HttpContext) {
    const data = request.only(['name', 'description', 'content'])
    const category = await Category.findByIdAndUpdate(params.id, data, { new: true })
    if (!category) {
      return response.notFound({ message: 'Category not found' })
    }
    return response.ok(category)
  }

  async destroy({ params, response }: HttpContext) {
    const category = await Category.findByIdAndDelete(params.id)
    if (!category) {
      return response.notFound({ message: 'Category not found' })
    }
    return response.ok({ message: 'Category deleted successfully' })
  }
}
