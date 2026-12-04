import Link from 'next/link'
import { attendanceClosesAt } from '@/entities/application/model/attendance'
import { CITY_TIMEZONE_LABEL } from '@/shared/config/locale'
import { organizerEventRoutes } from '@/shared/config/routes'
import { formatDateTime } from '@/shared/lib/date'
import { Badge } from '@/shared/ui'
import { ResponsiveTable } from '@/shared/ui/ResponsiveTable'
import type { Section } from '../../../entities/event/model/organizerEventList'
import type { OrganizerEventItem } from '../../../entities/event/model/organizerEvents'
import { eventStatusConfig } from '../../../entities/event/model/status'

type Props = {
  items: OrganizerEventItem[]
  section: Section
  asOf: number
}

export function OrganizerEventsTable({ items, section, asOf }: Props) {
  const history = section === 'history'
  const drafts = section === 'drafts'
  const metric = history ? 'Посещаемость' : 'Заявки'
  const columns = [
    'Мероприятие',
    `Дата начала (${CITY_TIMEZONE_LABEL})`,
    'Статус',
  ]

  if (!drafts) columns.push(metric)

  return (
    <ResponsiveTable caption="Мероприятия организатора" columns={columns}>
      {items.map((event) => {
        const status = eventStatusConfig[event.status]
        const deadline = attendanceClosesAt(event.endsAt)

        return (
          <tr
            key={event.id}
            className="bg-surface border-line rounded-control grid gap-2 border p-4 md:table-row md:border-x-0 md:border-b-0"
          >
            <th scope="row" className="font-medium md:px-4 md:py-3">
              <Link
                className="text-primary wrap-anywhere hover:underline"
                href={
                  drafts
                    ? organizerEventRoutes.edit(event.id)
                    : organizerEventRoutes.applications(event.id)
                }
              >
                {event.title}
              </Link>
            </th>

            <td className="text-muted text-sm md:px-4 md:py-3">
              <span className="md:hidden">Когда · </span>
              <time dateTime={event.startsAt}>
                {formatDateTime(event.startsAt)}
              </time>
              <span className="md:hidden"> ({CITY_TIMEZONE_LABEL})</span>
            </td>

            <td className="md:px-4 md:py-3">
              <Badge tone={status.tone}>
                {section === 'ongoing' ? 'Уже идёт' : status.label}
              </Badge>
            </td>

            {!drafts && (
              <td className="md:px-4 md:py-3">
                <span className="text-muted block text-sm md:hidden">
                  {metric}
                </span>

                {history
                  ? event.status === 'cancelled'
                    ? '—'
                    : `Пришли ${event.attendedCount} из ${event.confirmedCount}`
                  : `Подтверждено: ${event.confirmedCount} · Ожидают: ${event.pendingCount}`}

                {history && event.status === 'completed' && asOf < deadline && (
                  <small className="text-muted block">
                    Отметка открыта до{' '}
                    {formatDateTime(new Date(deadline).toISOString())} (
                    {CITY_TIMEZONE_LABEL})
                  </small>
                )}
              </td>
            )}
          </tr>
        )
      })}
    </ResponsiveTable>
  )
}
