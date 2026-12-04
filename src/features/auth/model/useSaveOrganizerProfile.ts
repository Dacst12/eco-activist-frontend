'use client'

import { useMutation, useQueryClient } from '@tanstack/react-query'
import { authApi, sessionQueryKey } from '@/entities/user'

export function useSaveOrganizerProfile() {
  const client = useQueryClient()

  return useMutation({
    mutationFn: authApi.saveOrganizerProfile,
    onSuccess: (user) => client.setQueryData(sessionQueryKey, user),
  })
}
