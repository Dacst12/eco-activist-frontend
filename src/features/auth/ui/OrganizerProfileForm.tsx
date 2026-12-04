'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import {
  saveOrganizerProfileSchema,
  type SaveOrganizerProfile,
} from '@/entities/user'
import { applyServerErrors } from '@/shared/lib/form'
import { Button, FormError, TextareaField, TextField } from '@/shared/ui'
import { useSaveOrganizerProfile } from '../model/useSaveOrganizerProfile'

type Props = {
  initialValues: SaveOrganizerProfile
  submitLabel: string
}

export function OrganizerProfileForm({ initialValues, submitLabel }: Props) {
  const save = useSaveOrganizerProfile()
  const editing = initialValues.name !== undefined

  const {
    register,
    handleSubmit,
    setError,
    reset,
    formState: { errors, isSubmitting, isDirty },
  } = useForm<SaveOrganizerProfile>({
    resolver: zodResolver(saveOrganizerProfileSchema),
    defaultValues: initialValues,
  })

  const submit = handleSubmit(async (values) => {
    try {
      const user = await save.mutateAsync(values)

      if (editing && user.organizerProfile) {
        reset({ ...user.organizerProfile, name: user.name })
      }
    } catch (error) {
      applyServerErrors(error, setError, ['name', 'contact', 'description'])
    }
  })

  return (
    <form onSubmit={submit} noValidate className="flex flex-col gap-4">
      <FormError message={errors.root?.server?.message} />

      {editing && (
        <TextField
          label="Название организации *"
          required
          readOnly={isSubmitting}
          error={errors.name?.message}
          {...register('name')}
        />
      )}

      <TextareaField
        label="Контакт для проверки *"
        rows={2}
        required
        readOnly={isSubmitting}
        error={errors.contact?.message}
        {...register('contact')}
      />

      <TextareaField
        label="Описание *"
        required
        readOnly={isSubmitting}
        error={errors.description?.message}
        {...register('description')}
      />

      <Button
        type="submit"
        disabled={isSubmitting || (editing && !isDirty)}
        className="mt-2 w-full"
      >
        {isSubmitting ? 'Сохраняем…' : submitLabel}
      </Button>

      {editing && save.isSuccess && !isDirty && (
        <p role="status">Изменения сохранены</p>
      )}
    </form>
  )
}
