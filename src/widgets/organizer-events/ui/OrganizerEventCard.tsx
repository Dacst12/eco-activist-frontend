import Link from 'next/link'
import { attendanceClosesAt } from '@/entities/application'
import { eventStatusConfig, type OrganizerEventItem } from '@/entities/event'
import { CITY_TIMEZONE_LABEL } from '@/shared/config/locale'
import { organizerEventRoutes } from '@/shared/config/routes'
import { formatDateTime } from '@/shared/lib/date'
import { Badge } from '@/shared/ui'
import type { Section } from '../model/list'

type Props = {
  event: OrganizerEventItem
  section: Section
  asOf: number
}

export function OrganizerEventCard({ event, section, asOf }: Props) {
  const { id, status } = event
  const badge = eventStatusConfig[status]
  const draft = status === 'draft'
  const closesAt = attendanceClosesAt(event.endsAt)

  return (
    <article className="bg-surface border-line rounded-card space-y-3 border p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-xl font-semibold wrap-anywhere">{event.title}</h2>
        <Badge tone={badge.tone}>{badge.label}</Badge>
      </div>

      <p>
        {formatDateTime(event.startsAt)} — {formatDateTime(event.endsAt)} (
        {CITY_TIMEZONE_LABEL})
      </p>
      <p className="text-muted wrap-anywhere">{event.address}</p>

      {status === 'published' && (
        <p>
          Подтверждено: {event.confirmedCount} из {event.capacity} · Ожидают
          решения: {event.pendingCount}
        </p>
      )}

      {status === 'completed' && (
        <div>
          <p>
            Пришли {event.attendedCount} из {event.confirmedCount}{' '}
            подтверждённых
          </p>
          {asOf < closesAt && (
            <p className="text-muted">
              Отметка открыта до{' '}
              {formatDateTime(new Date(closesAt).toISOString())} (
              {CITY_TIMEZONE_LABEL})
            </p>
          )}
        </div>
      )}

      <Link
        className="text-primary inline-flex min-h-11 items-center underline"
        href={
          draft
            ? organizerEventRoutes.edit(id)
            : organizerEventRoutes.applications(id)
        }
      >
        {draft
          ? 'Продолжить редактирование'
          : section === 'ongoing'
            ? 'Отметить явку'
            : 'Заявки и участники'}
      </Link>
    </article>
  )
}
