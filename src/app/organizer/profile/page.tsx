import type { Metadata } from 'next'
import { OrganizerProfileEditor } from '@/features/auth'

export const metadata: Metadata = {
  title: 'Профиль организации — Эко Активист',
}

export default function OrganizerProfilePage() {
  return (
    <main className="mx-auto flex w-full max-w-7xl flex-col items-center px-4 py-12">
      <h1 className="text-title font-semibold">Профиль организации</h1>
      <p className="text-muted mt-2">Редактирование профиля</p>

      <section className="bg-surface rounded-card mt-8 w-full max-w-2xl p-6 sm:p-8">
        <OrganizerProfileEditor />
      </section>
    </main>
  )
}
