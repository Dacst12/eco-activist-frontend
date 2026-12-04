import type { ReactNode } from 'react'

type Props = {
  caption: string
  columns: string[]
  children: ReactNode
}

export function ResponsiveTable({ caption, columns, children }: Props) {
  return (
    <div className="md:border-line md:rounded-control md:overflow-hidden md:border">
      <table className="block w-full text-left md:table md:border-collapse">
        <caption className="sr-only">{caption}</caption>

        <thead className="bg-success-soft hidden md:table-header-group">
          <tr>
            {columns.map((label) => (
              <th key={label} scope="col" className="px-4 py-3 font-medium">
                {label}
              </th>
            ))}
          </tr>
        </thead>

        <tbody className="grid gap-3 md:table-row-group">{children}</tbody>
      </table>
    </div>
  )
}
