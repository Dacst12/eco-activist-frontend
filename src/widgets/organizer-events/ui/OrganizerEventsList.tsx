'use client'

import Link from 'next/link'
import {
  useOrganizerEvents,
  listHref,
  sections,
  type Section,
} from '@/entities/event'
import { useSession } from '@/entities/user'
import { Button, buttonClass } from '@/shared/ui'
import { OrganizerEventsTable } from '@/widgets/organizer-events/ui/OrganizerEventsTable'

const empty: Record<Section, string> = {
  upcoming: 'Предстоящих мероприятий пока нет.',
  ongoing: 'Сейчас у вас нет проходящих мероприятий.',
  drafts: 'Сохранённых черновиков пока нет.',
  history: 'История мероприятий пока пуста.',
}

type Props = {
  section: Section
  page: number
}

export function OrganizerEventsList({ section, page }: Props) {
  const { data: user } = useSession()
  const query = useOrganizerEvents(
    user?.id,
    section === 'drafts' ? { status: 'draft', page } : { section, page }
  )

  const data = query.data
  const pages = data ? Math.max(1, Math.ceil(data.total / data.pageSize)) : 1

  return (
    <div className="space-y-5">
      {section !== 'history' && (
        <nav aria-label="Разделы мероприятий" className="flex flex-wrap gap-2">
          {(Object.keys(sections) as Section[])
            .filter((key) => key !== 'history')
            .map((key) => (
              <Link
                key={key}
                href={listHref(key)}
                aria-current={section === key ? 'page' : undefined}
                className={buttonClass(
                  section === key ? 'primary' : 'secondary',
                  'px-4 lg:min-w-0'
                )}
              >
                {sections[key]}
              </Link>
            ))}
        </nav>
      )}

      {query.isPending && <p role="status">Загружаем мероприятия…</p>}

      {query.isError && (
        <div>
          <p role="alert">Не удалось загрузить мероприятия.</p>
          <Button variant="secondary" onClick={() => query.refetch()}>
            Повторить
          </Button>
        </div>
      )}

      {data && (
        <>
          {data.items.length === 0 && (
            <p>
              {page > 1 ? 'На этой странице нет мероприятий.' : empty[section]}
            </p>
          )}

          {data.items.length > 0 && (
            <OrganizerEventsTable
              items={data.items}
              section={section}
              asOf={query.dataUpdatedAt}
            />
          )}

          {(pages > 1 || page > 1) && (
            <nav
              aria-label="Страницы мероприятий"
              className="flex flex-wrap items-center gap-4"
            >
              {page > 1 && (
                <Link
                  className="text-primary underline"
                  href={listHref(section, Math.min(page - 1, pages))}
                >
                  Назад
                </Link>
              )}

              {page <= pages && (
                <span>
                  Страница {page} из {pages}
                </span>
              )}

              {page < pages && (
                <Link
                  className="text-primary underline"
                  href={listHref(section, page + 1)}
                >
                  Далее
                </Link>
              )}
            </nav>
          )}
        </>
      )}
    </div>
  )
}
