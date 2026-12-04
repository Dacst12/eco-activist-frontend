import type { OrganizerEventsSection } from '@/entities/event'
import { routes } from '@/shared/config/routes'

export type Section = OrganizerEventsSection | 'drafts'

export const sections = {
  upcoming: 'Предстоящие',
  ongoing: 'Сейчас проходят',
  drafts: 'Черновики',
  history: 'История',
} satisfies Record<Section, string>

export function parseSection(value: unknown): Section {
  return value === 'ongoing' || value === 'drafts' || value === 'history'
    ? value
    : 'upcoming'
}

export function listHref(section: Section, page = 1) {
  return `${routes.organizerEvents}?section=${section}&page=${page}` as const
}
