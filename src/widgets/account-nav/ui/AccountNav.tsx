'use client'

import Link from 'next/link'
import { routes } from '@/shared/config/routes'
import { Route } from 'next'

type Props = {
  mainRoute?: {
    href: Route
    name: string
  }
  secondRoute: {
    href: Route
    name: string
  }
  showSecondRoute: boolean
  hideRoutes: boolean
}

export function AccountNav({
  mainRoute = { href: routes.account, name: 'В кабинет' },
  secondRoute,
  showSecondRoute,
  hideRoutes,
}: Props) {
  if (hideRoutes) return null

  return (
    <nav
      aria-label="Разделы кабинета"
      className="border-line text-primary flex flex-wrap items-center justify-between gap-x-4 border-b font-medium"
    >
      <Link
        href={mainRoute.href}
        className="inline-flex min-h-11 items-center hover:underline"
      >
        ← {mainRoute.name}
      </Link>

      {showSecondRoute && (
        <Link
          href={secondRoute.href}
          className="inline-flex min-h-11 items-center hover:underline"
        >
          {secondRoute.name} →
        </Link>
      )}
    </nav>
  )
}
