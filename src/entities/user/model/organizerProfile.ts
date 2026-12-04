import { z } from 'zod'

export const organizerProfileSchema = z.object({
  contact: z.string().trim().min(1, 'Укажите контакт для проверки'),
  description: z.string().trim().min(1, 'Добавьте описание'),
})

export type OrganizerProfile = z.infer<typeof organizerProfileSchema>
