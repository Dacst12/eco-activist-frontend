import type { User } from '@/entities/user'
import { routes } from '@/shared/config/routes'
import type { UserLink } from '../model/types'

export function getUserLinks(user: User): UserLink[] {
  switch (user.role) {
    case 'volunteer':
      return [
        { href: routes.account, label: 'Мой кабинет' },
        { href: routes.myEvents, label: 'Активные мероприятия' },
        { href: routes.myEventsHistory, label: 'История мероприятий' },
      ]
    case 'organizer':
      return user.organizerStatus === 'approved'
        ? [
            { href: routes.organizer, label: 'Кабинет организатора' },
            { href: routes.organizerEvents, label: 'Мои мероприятия' },
            { href: routes.newEvent, label: 'Создать мероприятие' },
            { href: routes.organizerEdit, label: 'Редактировать профиль' },
          ]
        : [
            {
              href: routes.organizerPending,
              label:
                user.organizerStatus === 'incomplete'
                  ? 'Завершить регистрацию'
                  : 'Статус заявки',
            },
          ]
    case 'admin':
      return []
  }
}
