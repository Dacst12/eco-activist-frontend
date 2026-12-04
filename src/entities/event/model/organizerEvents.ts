import type { EventStatus, EventSummary } from './types'

export type OrganizerEventsSection = 'upcoming' | 'ongoing' | 'history'

export type OrganizerEventsParams = {
  section?: OrganizerEventsSection
  status?: EventStatus
  page?: number
  pageSize?: number
}

export type OrganizerEventItem = EventSummary & {
  meetingPoint?: string
  confirmedCount: number
  pendingCount: number
  attendedCount: number
}

export type OrganizerEventsPage = {
  items: OrganizerEventItem[]
  total: number
  page: number
  pageSize: number
}
