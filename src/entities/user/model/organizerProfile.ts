import { z } from 'zod'

export const organizerProfileSchema = z.object({
  contact: z.string().trim().min(1, 'Укажите контакт для проверки'),
  description: z.string().trim().min(1, 'Добавьте описание'),
})

export type OrganizerProfile = z.infer<typeof organizerProfileSchema>

export const saveOrganizerProfileSchema = organizerProfileSchema.extend({
  name: z
    .string()
    .trim()
    .min(1, 'Введите название организации')
    .max(100, 'Максимум 100 символов')
    .optional(),
})

export type SaveOrganizerProfile = z.infer<typeof saveOrganizerProfileSchema>
