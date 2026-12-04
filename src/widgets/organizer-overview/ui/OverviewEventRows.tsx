import Link from 'next/link'
import { attendanceClosesAt } from '@/entities/application'
import type { OrganizerEventItem } from '@/entities/event'
import { CITY_TIMEZONE_LABEL } from '@/shared/config/locale'
import { organizerEventRoutes } from '@/shared/config/routes'
import { formatDateTime } from '@/shared/lib/date'

type Props = {
  items: OrganizerEventItem[]
  asOf: number
}

export function OverviewEventRows({ items, asOf }: Props) {
  return (
    <ul className="bg-surface divide-line rounded-card divide-y px-5">
      {items.map((event) => {
        const closesAt = attendanceClosesAt(event.endsAt)

        return (
          <li key={event.id} className="space-y-1 py-4">
            <Link
              href={organizerEventRoutes.applications(event.id)}
              className="text-primary font-semibold wrap-anywhere hover:underline"
            >
              {event.title}
            </Link>

            <p className="text-muted text-sm">
              {formatDateTime(event.startsAt)} ({CITY_TIMEZONE_LABEL})
            </p>

            {event.status === 'cancelled' && <p>Отменено</p>}

            {event.status === 'completed' && (
              <>
                <p>
                  Пришли {event.attendedCount} из {event.confirmedCount}{' '}
                  подтверждённых
                </p>

                {asOf < closesAt && (
                  <p className="text-muted text-sm">
                    Отметка открыта до{' '}
                    {formatDateTime(new Date(closesAt).toISOString())} (
                    {CITY_TIMEZONE_LABEL})
                  </p>
                )}
              </>
            )}
          </li>
        )
      })}
    </ul>
  )
}
