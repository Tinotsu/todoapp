import type { HttpContext } from '@adonisjs/core/http'
import Todo from "#models/todo"
import { todoValidator } from "#validators/todo"

export default class TodosController {
    async index({view, auth }: HttpContext) {
        if (!(await auth.check())) {
          return view.render('pages/home')
        } else {
          const todos = await Todo.query().where('userId', auth.user!.id).orderBy('id', 'desc')

          return view.render('pages/home', { todos })
        }
    }
    
    async store({ request, response, auth }: HttpContext) {
        const { title, deadline, body } = await request.all()
        const userId = auth.user!.id
        await Todo.create({ title, deadline, body, userId })

        return response.redirect().toRoute('home')
    }

    async check({}: HttpContext) {

    }

    async destroy({ params, response }: HttpContext) {
        console.log('btn hit')
        console.log(`paramas ID: ${params.id}`)
        const todo = await Todo.findByOrFail('id', params.id)

        await todo.delete()
        
        return response.redirect().back()
    }
}