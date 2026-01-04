/*
|--------------------------------------------------------------------------
| Routes file
|--------------------------------------------------------------------------
|
| The routes file is used for defining the HTTP routes.
|
*/

import router from '@adonisjs/core/services/router'

import RegisterController from '#controllers/auth/register_controller'
import LoginController from '#controllers/auth/login_controller'
import LogoutController from '#controllers/auth/logout_controller'
import { middleware } from './kernel.js'
import TodosController from '#controllers/todos_controller'
import auth from '@adonisjs/auth/services/main'

router.get('/', [TodosController, 'index']).as('home')

router
    .group(() => {
        router.get('/register', [RegisterController, 'show']).as('register.show').use(middleware.guest())
        router.post('/register', [RegisterController, 'store']).as('register.store').use(middleware.guest())

        router.get('/login', [LoginController, 'show']).as('login.show').use(middleware.guest())
        router.post('/login', [LoginController, 'store']).as('login.store').use(middleware.guest())

        router.post('/logout', [LogoutController, 'handle']).as('logout').use(middleware.auth())
    })
    .prefix('/auth')
    .as('auth')

router
    .group(() => {
        router.get('/get', [TodosController, 'index']).as('index').use(middleware.auth())
        router.post('/post', [TodosController, 'store']).as('store').use(middleware.auth())
        router.put('/:id/put', [TodosController, 'check']).as('check').use(middleware.auth())
        router.delete('/:id/delete', [TodosController, 'destroy']).as('destroy').use(middleware.auth())
    })
    .as('todo')
    .use(middleware.auth())

router
    .group(() => {
        router.get('/', async (ctx) => {
            return `You are here Mr ${ctx.auth.user?.fullName}!`
        }).as('index')
    })
    .prefix('/admin')
    .as('admin')
    .use(middleware.auth())