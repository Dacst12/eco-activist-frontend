import type { ReactNode } from 'react'
import { routes } from '@/shared/config/routes'
import { SectionHeading } from '@/shared/ui/SectionHeading'

type Props = {
  active: ReactNode
  history: ReactNode
}

export function VolunteerOverview({ active, history }: Props) {
  return (
    <div className="space-y-8">
      <h1 className="text-title font-semibold">Кабинет волонтёра</h1>

      <section>
        <SectionHeading
          title="Активные мероприятия"
          href={routes.myEvents}
          linkLabel="Все активные"
        />
        {active}
      </section>

      <section>
        <SectionHeading
          title="Последние записи в истории"
          href={routes.myEventsHistory}
          linkLabel="Вся история"
        />
        {history}
      </section>
    </div>
  )
}
