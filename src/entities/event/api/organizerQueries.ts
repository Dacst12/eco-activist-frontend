'use client'

import { queryOptions, useQuery } from '@tanstack/react-query'
import type { OrganizerEventsParams } from '../model/organizerEvents'
import { organizerEventsApi } from './organizer'

export const organizerEventQueryKey = (id: string) =>
  ['organizer-events', id] as const

export function useOrganizerEvent(id: string) {
  return useQuery({
    queryKey: organizerEventQueryKey(id),
    queryFn: () => organizerEventsApi.get(id),
  })
}

export const organizerEventsOptions = (
  organizerId: string | undefined,
  params: OrganizerEventsParams
) =>
  queryOptions({
    queryKey: ['organizer-events', 'list', organizerId, params] as const,
    queryFn: () => organizerEventsApi.list(params),
    enabled: Boolean(organizerId),
    staleTime: 0,
  })

export function useOrganizerEvents(
  organizerId: string | undefined,
  params: OrganizerEventsParams
) {
  return useQuery(organizerEventsOptions(organizerId, params))
}
