import type { HttpContext } from '@adonisjs/core/http'
import Todo from "#models/todo"
import { DateTime } from 'luxon'
import { todoValidator } from "#validators/todo"

export default class TodosController {
    async index({view, auth }: HttpContext) {
        if (!(await auth.check())) {
          return view.render('pages/home')
        } else {
          const todos = await Todo.query().where('userId', auth.user!.id).orderBy('id', 'desc')

          for (const todo of todos) {
            todo.deadline = DateTime.fromISO(todo.deadline)
          }

          return view.render('pages/home', { todos })
        }
    }
    
    async store({ request, response, auth }: HttpContext) {
        const { title, deadline, body } = await request.validateUsing(todoValidator)
        const userId = auth.user!.id
        await Todo.create({ title, deadline, body, userId })

        return response.redirect().toRoute('home')
    }

    async check({ params, response }: HttpContext) {
        const todo = await Todo.findByOrFail('id', params.id)
        if (!todo.isDone) {
          todo.isDone = true
        } else {
          todo.isDone = false
        }
        await todo.save()

        return response.redirect().back()
    }

    async destroy({ params, response }: HttpContext) {
        const todo = await Todo.findByOrFail('id', params.id)

        await todo.delete()
        
        return response.redirect().back()
    }
}