import type { Route } from 'next'
import Link from 'next/link'

type Props = {
  title: string
  href: Route
  linkLabel: string
}

export function SectionHeading({ title, href, linkLabel }: Props) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-x-4">
      <h2 className="text-xl font-semibold">{title}</h2>

      <Link
        href={href}
        className="text-primary ml-auto inline-flex min-h-11 items-center font-medium hover:underline"
      >
        {linkLabel} →
      </Link>
    </div>
  )
}
