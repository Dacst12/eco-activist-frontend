import Link from 'next/link'
import { organizerEventRoutes } from '@/shared/config/routes'
import { Badge, buttonClass } from '@/shared/ui'
import type { OrganizerEventItem } from '../../../entities/event/model/organizerEvents'
import { EventFacts } from '../../../entities/event/ui/EventFacts'

type Props = {
  event: OrganizerEventItem
  ongoing: boolean
}

export function OrganizerEventCard({ event, ongoing }: Props) {
  return (
    <article className="bg-surface border-line rounded-control space-y-5 border p-4 sm:p-6">
      <div className="flex flex-wrap items-center gap-2">
        <h3 className="text-xl font-semibold wrap-anywhere">{event.title}</h3>
        {ongoing && <Badge tone="neutral">Уже идёт</Badge>}
      </div>

      <EventFacts event={event} />

      <p>
        Подтверждено: {event.confirmedCount} из {event.capacity} · Ожидают
        решения: {event.pendingCount}
      </p>

      <Link
        href={organizerEventRoutes.applications(event.id)}
        className={buttonClass('primary', 'w-full sm:w-auto')}
      >
        {ongoing ? 'Отметить явку' : 'Заявки и участники'}
      </Link>
    </article>
  )
}
