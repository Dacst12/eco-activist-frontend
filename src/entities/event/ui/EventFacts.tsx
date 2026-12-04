import { CITY_TIMEZONE_LABEL } from '@/shared/config/locale'
import {
  formatDateTime,
  formatEventDate,
  toCityDateKey,
} from '@/shared/lib/date'
import type { EventDetails } from '../model/types'

type Facts = Pick<
  EventDetails,
  'startsAt' | 'endsAt' | 'address' | 'meetingPoint'
>

export function EventFacts({ event }: { event: Facts }) {
  const sameDay = toCityDateKey(event.startsAt) === toCityDateKey(event.endsAt)

  const schedule = sameDay
    ? formatEventDate(event.startsAt, event.endsAt)
    : `${formatDateTime(event.startsAt)} — ${formatDateTime(event.endsAt)}`

  return (
    <dl className="grid gap-3 sm:grid-cols-2">
      <div>
        <dt className="text-muted text-sm">Когда</dt>
        <dd>
          {schedule} ({CITY_TIMEZONE_LABEL})
        </dd>
      </div>

      <div>
        <dt className="text-muted text-sm">Где</dt>
        <dd className="wrap-anywhere">{event.address}</dd>
      </div>

      {event.meetingPoint && (
        <div className="sm:col-span-2">
          <dt className="text-muted text-sm">Место встречи</dt>
          <dd>{event.meetingPoint}</dd>
        </div>
      )}
    </dl>
  )
}
