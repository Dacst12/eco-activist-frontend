'use client'

import { useMutation, useQueryClient } from '@tanstack/react-query'
import { authApi, startSession } from '@/entities/user'

export function useLogin() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: authApi.login,
    onSuccess: (data) => {
      startSession(queryClient, data)
    },
  })
}
