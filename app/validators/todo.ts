import vine from '@vinejs/vine'

export const todoValidator = vine.compile(
    vine.object({
        userId: vine.number().nullable(),
        deadline: vine.date(),
        isDone: vine.boolean().nullable(),
        title: vine.string().trim(),
        body: vine.string().trim()
    })
)