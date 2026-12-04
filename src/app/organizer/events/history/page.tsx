import { OrganizerEventsList } from '@/widgets/organizer-events/ui/OrganizerEventsList'

export default async function HistoryPage({
  searchParams,
}: PageProps<'/organizer/events/history'>) {
  const page = Number((await searchParams).page)

  return (
    <section className="space-y-6">
      <h1 className="text-title font-semibold">История мероприятий</h1>
      <OrganizerEventsList
        section="history"
        page={Number.isSafeInteger(page) && page > 0 ? page : 1}
      />
    </section>
  )
}
