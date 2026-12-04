'use client'

import { RequireRole } from '@/features/auth'
import { routes } from '@/shared/config/routes'
import { AccountNav } from '@/widgets/account-nav'
import { usePathname } from 'next/navigation'

export default function OrganizerLayout({
  children,
}: LayoutProps<'/organizer'>) {
  const path = usePathname()
  const active = path === routes.organizerEvents
  const history = path === routes.organizerEventsHistory

  return (
    <RequireRole roles={['organizer']}>
      <main className="mx-auto w-full max-w-6xl space-y-6 px-4 py-8">
        <AccountNav
          hideRoutes={path === routes.newEvent || path === routes.organizer}
          showSecondRoute={active || history}
          mainRoute={{ href: routes.organizer, name: 'В кабинет' }}
          secondRoute={{
            href: active
              ? routes.organizerEventsHistory
              : routes.organizerEvents,
            name: active ? 'История мероприятий' : 'Активные мероприятия',
          }}
        />
        {children}
      </main>
    </RequireRole>
  )
}
