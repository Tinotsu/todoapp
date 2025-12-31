import type { HttpContext } from '@adonisjs/core/http'
import User from '#models/user'
import { loginValidator } from '#validators/auth'

export default class LoginController {
    async show({view}: HttpContext) {
        return view.render('pages/auth/login')
    }
    
    async store({ request, response }: HttpContext) {
        console.log('register store')
        const data = await request.validateUsing(loginValidator)
        console.log({data})

        return response.redirect().toRoute('home')
    }
}