'use client'

import { RequireRole } from '@/features/auth'
import { routes } from '@/shared/config/routes'
import { AccountNav } from '@/widgets/account-nav'
import { usePathname } from 'next/navigation'

export default function AccountLayout({ children }: LayoutProps<'/account'>) {
  const path = usePathname()
  const active = path === routes.myEvents
  const qr = /^\/account\/events\/[^/]+\/qr\/?$/.test(path)

  return (
    <RequireRole roles={['volunteer']}>
      <main className="mx-auto w-full max-w-6xl space-y-6 px-4 py-8">
        <AccountNav
          hideRoutes={!active && path !== routes.myEventsHistory && !qr}
          secondRoute={{
            href: active ? routes.myEventsHistory : routes.myEvents,
            name: active ? 'История мероприятий' : 'Активные мероприятия',
          }}
          showSecondRoute={!qr}
        />
        {children}
      </main>
    </RequireRole>
  )
}
