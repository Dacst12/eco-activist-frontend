import type { Metadata } from 'next'
import { getSafeNext, OrganizerRegistration } from '@/features/auth'

export const metadata: Metadata = {
  title: 'Регистрация организатора — Эко Активист',
}

export default async function OrganizerPendingPage({
  searchParams,
}: PageProps<'/register/pending'>) {
  const next = getSafeNext((await searchParams).next)

  return (
    <main className="mx-auto max-w-7xl px-4 py-12">
      <OrganizerRegistration next={next} />
    </main>
  )
}
