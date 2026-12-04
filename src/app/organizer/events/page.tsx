import Link from 'next/link'
import { routes } from '@/shared/config/routes'
import { buttonClass } from '@/shared/ui'
import { listHref, parseSection } from '@/entities/event'
import { OrganizerEventsList } from '@/widgets/organizer-events/ui/OrganizerEventsList'
import { redirect } from 'next/navigation'

export default async function OrganizerEventsPage({
  searchParams,
}: PageProps<'/organizer/events'>) {
  const params = await searchParams
  const page = typeof params.page === 'string' ? Number(params.page) : 1

  if (params.section === 'history') {
    redirect(
      listHref('history', Number.isSafeInteger(page) && page > 0 ? page : 1)
    )
  }

  return (
    <section className="space-y-6">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-title font-semibold">Мои мероприятия</h1>
        <Link href={routes.newEvent} className={buttonClass('primary')}>
          Создать мероприятие
        </Link>
      </header>

      <OrganizerEventsList
        section={parseSection(params.section)}
        page={Number.isSafeInteger(page) && page > 0 ? page : 1}
      />
    </section>
  )
}
