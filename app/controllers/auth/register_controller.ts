import type { HttpContext } from '@adonisjs/core/http'
import User from '#models/user'
import { registerValidator } from '#validators/auth'

export default class RegisterController {
    async show({view}: HttpContext) {
        return view.render('pages/auth/register')
    }
    
    async store({ request, response }: HttpContext) {
        console.log('register store')
        const data = await request.validateUsing(registerValidator)
        const user = await User.create(data)

        return response.redirect().toRoute('home')
    }
}