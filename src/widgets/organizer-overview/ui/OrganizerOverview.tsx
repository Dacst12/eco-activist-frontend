'use client'

import Link from 'next/link'
import {
  listHref,
  OrganizerEventCard,
  useOrganizerEvents,
} from '@/entities/event'
import { useSession } from '@/entities/user'
import { organizerEventRoutes, routes } from '@/shared/config/routes'
import { Button, buttonClass } from '@/shared/ui'
import { OrganizerEventsTable } from '@/widgets/organizer-events/ui/OrganizerEventsTable'
import { SectionHeading } from '@/shared/ui/SectionHeading'
import { formatDateTime } from '@/shared/lib/date'

export function OrganizerOverview() {
  const { data: user } = useSession()

  const ongoing = useOrganizerEvents(user?.id, {
    section: 'ongoing',
    pageSize: 1,
  })
  const upcoming = useOrganizerEvents(user?.id, {
    section: 'upcoming',
    pageSize: 4,
  })
  const history = useOrganizerEvents(user?.id, {
    section: 'history',
    pageSize: 3,
  })

  const queries = [ongoing, upcoming, history]
  const failed = queries.filter((query) => query.isError)

  const current = ongoing.data?.items[0]
  const future = upcoming.data?.items ?? []
  const featured = current ?? future[0]
  const nextEvents = future
    .filter((event) => event.id !== featured?.id)
    .slice(0, 3)

  return (
    <div className="space-y-8">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-title font-semibold">Кабинет организатора</h1>
          <p className="text-muted mt-2">{user?.name}</p>
        </div>

        <div className="flex flex-wrap gap-2">
          <Link
            href={routes.organizerEdit}
            className={buttonClass('secondary')}
          >
            Редактировать профиль
          </Link>
          <Link href={routes.newEvent} className={buttonClass('primary')}>
            Создать мероприятие
          </Link>
        </div>
      </header>

      {failed.length > 0 ? (
        <div>
          <p role="alert">Не удалось загрузить обзор.</p>
          <Button
            variant="secondary"
            onClick={() => failed.forEach((query) => void query.refetch())}
          >
            Повторить
          </Button>
        </div>
      ) : queries.some((query) => query.isPending) ? (
        <p role="status">Загружаем мероприятия…</p>
      ) : (
        <>
          <section>
            <SectionHeading
              title="Активные мероприятия"
              href={routes.organizerEvents}
              linkLabel="Мои мероприятия"
            />

            <div
              className={
                nextEvents.length
                  ? 'mt-6 grid items-start gap-4 lg:grid-cols-[3fr_2fr]'
                  : 'mt-6'
              }
            >
              {featured ? (
                <OrganizerEventCard
                  event={featured}
                  ongoing={Boolean(current)}
                />
              ) : (
                <p>Запланированных мероприятий пока нет.</p>
              )}

              {nextEvents.length > 0 && (
                <aside className="bg-surface border-line rounded-control space-y-4 border p-4 sm:p-6">
                  <h3 className="text-lg font-semibold">
                    Ещё в вашем расписании
                  </h3>

                  <ul className="divide-line divide-y">
                    {nextEvents.map((event) => (
                      <li key={event.id} className="py-2">
                        <Link
                          href={organizerEventRoutes.applications(event.id)}
                          className="text-primary font-medium wrap-anywhere hover:underline"
                        >
                          {event.title}
                        </Link>
                        <p className="text-muted text-sm">
                          {formatDateTime(event.startsAt)}
                        </p>
                      </li>
                    ))}
                  </ul>
                </aside>
              )}
            </div>

            {(ongoing.data?.total ?? 0) > 1 && (
              <Link
                href={listHref('ongoing')}
                className="text-primary mt-3 inline-block hover:underline"
              >
                Все проходящие →
              </Link>
            )}
          </section>

          <section>
            <SectionHeading
              title="Последние записи в истории"
              href={routes.organizerEventsHistory}
              linkLabel="Вся история"
            />

            <div className="mt-6">
              {history.data?.items.length ? (
                <OrganizerEventsTable
                  section="history"
                  items={history.data.items}
                  asOf={history.dataUpdatedAt}
                />
              ) : (
                <p>История мероприятий пока пуста.</p>
              )}
            </div>
          </section>
        </>
      )}
    </div>
  )
}
