import Link from 'next/link'
import { canShowQr, type MyEventItem } from '@/entities/application'
import {
  ApplicationStatusBlock,
  CancelParticipation,
} from '@/features/event-registration'

import { Badge, buttonClass } from '@/shared/ui'
import { useSession } from '@/entities/user'
import { volunteerEventRoutes } from '@/shared/config/routes'
import { EventFacts } from '@/entities/event/ui/EventFacts'

type Props = {
  item: MyEventItem
  asOf: number
}

export function ActiveEventCard({ item, asOf }: Props) {
  const { event, application } = item

  const { data: user } = useSession()

  const started = Date.parse(event.startsAt) <= asOf

  return (
    <article className="bg-surface border-line rounded-control space-y-5 border p-4 sm:p-6">
      <div className="flex flex-wrap items-center gap-2">
        <h3 className="text-xl font-semibold wrap-anywhere">
          <Link
            className="hover:underline"
            href={`/events/${encodeURIComponent(event.id)}`}
          >
            {event.title}
          </Link>
        </h3>

        {started && <Badge tone="neutral">Уже идёт</Badge>}
      </div>

      <EventFacts event={event} />

      <ApplicationStatusBlock
        status={application.status}
        registrationEndsAt={event.registrationEndsAt}
      />

      <div className="flex gap-2">
        {application.attendedAt ? (
          <Badge tone="success">Посещение отмечено</Badge>
        ) : (
          canShowQr(item, asOf) && (
            <Link
              href={volunteerEventRoutes.qr(event.id)}
              className={buttonClass('primary', 'w-full sm:w-auto')}
            >
              Показать QR
            </Link>
          )
        )}

        {!started &&
          user?.role === 'volunteer' &&
          event.status === 'published' &&
          (application.status === 'pending' ||
            application.status === 'confirmed') && (
            <CancelParticipation
              key={application.id}
              eventId={event.id}
              userId={user.id}
              title={event.title}
              className="w-full sm:w-auto"
            />
          )}
      </div>
    </article>
  )
}
