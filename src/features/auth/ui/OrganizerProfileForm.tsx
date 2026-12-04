'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { organizerProfileSchema, type OrganizerProfile } from '@/entities/user'
import { applyServerErrors } from '@/shared/lib/form'
import { Button, FormError, TextareaField } from '@/shared/ui'
import { useSaveOrganizerProfile } from '../model/useSaveOrganizerProfile'

type Props = {
  initialValues: OrganizerProfile
  submitLabel: string
}

export function OrganizerProfileForm({ initialValues, submitLabel }: Props) {
  const save = useSaveOrganizerProfile()

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<OrganizerProfile>({
    resolver: zodResolver(organizerProfileSchema),
    defaultValues: initialValues,
  })

  const submit = handleSubmit(async (values) => {
    try {
      await save.mutateAsync(values)
    } catch (error) {
      applyServerErrors(error, setError, ['contact', 'description'])
    }
  })

  return (
    <form onSubmit={submit} noValidate className="flex flex-col gap-4">
      <FormError message={errors.root?.server?.message} />

      <TextareaField
        label="Контакт для проверки *"
        rows={2}
        required
        error={errors.contact?.message}
        {...register('contact')}
      />

      <TextareaField
        label="Описание *"
        required
        error={errors.description?.message}
        {...register('description')}
      />

      <Button type="submit" disabled={isSubmitting} className="mt-2 w-full">
        {isSubmitting ? 'Сохраняем…' : submitLabel}
      </Button>
    </form>
  )
}
