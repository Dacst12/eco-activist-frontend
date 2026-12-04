'use client'

import { useSession } from '@/entities/user'
import { OrganizerProfileForm } from './OrganizerProfileForm'

export function OrganizerProfileEditor() {
  const { data: user } = useSession()
  if (!user) return null

  return (
    <OrganizerProfileForm
      key={user.id}
      initialValues={{
        name: user.name,
        contact: user.organizerProfile?.contact ?? user.login,
        description: user.organizerProfile?.description ?? '',
      }}
      submitLabel="Сохранить изменения"
    />
  )
}
