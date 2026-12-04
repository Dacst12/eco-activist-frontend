'use client'

import type { Route } from 'next'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'
import { useSession } from '@/entities/user'
import { routes } from '@/shared/config/routes'
import { organizerPendingHref } from '../lib/role'

export function useRedirectIfAuthenticated(next: Route) {
  const { data: user, isPending } = useSession()
  const router = useRouter()

  useEffect(() => {
    if (isPending || !user) return

    const resume =
      user.role === 'organizer' && user.organizerStatus === 'incomplete'
    const onRegistration = next.split(/[?#]/)[0] === routes.organizerPending

    router.replace(
      resume && !onRegistration ? organizerPendingHref(next) : next
    )
  }, [isPending, user, next, router])
}
