import type {
  EventDetails,
  OrganizerEventsParams,
  OrganizerEventsPage,
} from '@/entities/event'
import { events, toSummary } from '../data/events'
import { syncApplications } from './applications'

function effectiveStatus(event: EventDetails, now: number) {
  if (event.status === 'published' && now >= Date.parse(event.endsAt)) {
    return 'completed'
  }

  return event.status
}

function sectionOf(event: EventDetails, now: number) {
  if (event.status === 'draft') return 'draft'
  if (effectiveStatus(event, now) !== 'published') return 'history'

  return now < Date.parse(event.startsAt) ? 'upcoming' : 'ongoing'
}

export function listOrganizerEvents(
  organizerId: string,
  { section, status, page = 1, pageSize = 10 }: OrganizerEventsParams,
  now = Date.now()
): OrganizerEventsPage {
  const filtered = events.filter((event) => {
    if (event.organizer.id !== organizerId) return false

    const group = sectionOf(event, now)

    return (
      (!section || section === group) &&
      (!status || status === effectiveStatus(event, now))
    )
  })

  filtered.sort((a, b) => {
    const order =
      section === 'history'
        ? Date.parse(b.endsAt) - Date.parse(a.endsAt)
        : Date.parse(a.startsAt) - Date.parse(b.startsAt)

    return order || a.id.localeCompare(b.id)
  })

  const items = filtered
    .slice((page - 1) * pageSize, page * pageSize)
    .map((event) => {
      const rows = syncApplications(event, now)

      return {
        ...toSummary(event),
        meetingPoint: event.meetingPoint,
        status: effectiveStatus(event, now),
        confirmedCount: event.confirmedCount,
        pendingCount: event.pendingCount,
        attendedCount: rows.filter(
          (row) => row.status === 'confirmed' && row.attendedAt
        ).length,
      }
    })

  return { items, total: filtered.length, page, pageSize }
}
