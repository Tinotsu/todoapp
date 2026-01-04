import Todo from '#models/todo'
import User from '#models/user'
import { BaseSeeder } from '@adonisjs/lucid/seeders'

export default class extends BaseSeeder {
  async run() {

    const users = await User.all()

    for (const user of users) {
      await Todo.createMany([
        {
          userId: user.id,
          title: 'Make a ToDo',
          body: 'Create a to do with a title, a description and a deadline.',
          isDone: false
        },
        {
          userId: user.id,
          title: 'Set goals for 2026',
          body: "Setting three goals I want to achieve in 2026, how to achieve them and a penalty if I don't make it.",
          isDone: false
        },
        {
          userId: user.id,
          title: "Finish the book I'm reading",
          body: "Finish the book I'm reading and write some notes of my favorite passages.",
          isDone: false
        },
      ])
    }
  }
}
