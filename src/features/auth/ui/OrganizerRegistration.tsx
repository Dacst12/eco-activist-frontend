'use client'

import type { Route } from 'next'
import Link from 'next/link'
import { useSession } from '@/entities/user'
import { routes } from '@/shared/config/routes'
import { Button, buttonClass } from '@/shared/ui'
import { organizerPendingHref } from '../lib/role'
import { AccessDenied } from './AccessDenied'
import { LoginRequired } from './LoginRequired'
import { OrganizerPending } from './OrganizerPending'
import { OrganizerProfileForm } from './OrganizerProfileForm'

export function OrganizerRegistration({ next }: { next: Route }) {
  const session = useSession()

  if (session.isPending) {
    return <p role="status">Загружаем профиль…</p>
  }

  if (session.isError) {
    return (
      <div>
        <p role="alert">Не удалось загрузить профиль.</p>
        <Button onClick={() => session.refetch()}>Повторить</Button>
      </div>
    )
  }

  const user = session.data

  if (!user) return <LoginRequired next={organizerPendingHref(next)} />
  if (user.role !== 'organizer') return <AccessDenied />

  switch (user.organizerStatus) {
    case 'incomplete':
      return (
        <>
          <header>
            <h1 className="text-title font-semibold">Профиль организации</h1>
            <p className="text-muted mt-2">
              Регистрация организатора · Шаг 2 из 2
            </p>
          </header>

          <div className="mt-8 grid items-start gap-6 lg:grid-cols-2">
            <section className="bg-surface rounded-card p-6 sm:p-8">
              <OrganizerProfileForm
                key={user.id}
                initialValues={{ contact: user.login, description: '' }}
                submitLabel="Отправить на проверку"
              />
            </section>

            <aside className="flex flex-col gap-4">
              <section className="bg-surface rounded-card p-6 sm:p-8">
                <h2 className="text-subtitle font-semibold">До одобрения</h2>
                <p className="text-muted mt-2">
                  После отправки администратор проверит профиль организации.
                  Статус заявки можно посмотреть на этой странице.
                </p>
              </section>

              <section className="bg-surface rounded-card p-6 sm:p-8">
                <h2 className="text-subtitle font-semibold">После одобрения</h2>
                <p className="text-muted mt-2">
                  Вы сможете создавать и публиковать мероприятия, принимать
                  заявки и отмечать посещение.
                </p>
              </section>
            </aside>
          </div>
        </>
      )

    case 'pending':
      return (
        <section className="bg-surface rounded-card max-w-2xl p-6 sm:p-8">
          <OrganizerPending
            next={next.startsWith('/organizer') ? routes.catalog : next}
          />
        </section>
      )

    case 'approved':
      return (
        <Link href={routes.organizerEvents} className={buttonClass('primary')}>
          В кабинет организатора
        </Link>
      )

    case 'rejected':
      return <p>Заявка организатора отклонена.</p>

    default:
      return <p>Статус профиля пока недоступен.</p>
  }
}
