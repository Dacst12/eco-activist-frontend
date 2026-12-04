import { http, HttpResponse } from 'msw'
import {
  saveOrganizerProfileSchema,
  type LoginRequest,
  type RegisterRequest,
  type User,
} from '@/entities/user'
import { MOCK_PASSWORD, users } from '../data/users'
import {
  clearRefreshCookie,
  createAccessToken,
  readAccessToken,
  readRefreshToken,
  REFRESH_COOKIE,
  setRefreshCookie,
} from '../lib/tokens'
import { events } from '../data/events'

const passwords = new Map(users.map((user) => [user.id, MOCK_PASSWORD]))
const normalize = (login: string) => login.trim().toLowerCase()
const findByLogin = (login: string) =>
  users.find((u) => normalize(u.login) === normalize(login))

const authResponse = (user: User, status = 200) =>
  HttpResponse.json(
    { accessToken: createAccessToken(user.id), user },
    { status, headers: { 'Set-Cookie': setRefreshCookie(user.id) } }
  )

export const authHandlers = [
  http.post('*/api/auth/login', async ({ request }) => {
    const { login, password } = (await request.json()) as LoginRequest
    const user = findByLogin(login)

    if (!user || password !== passwords.get(user.id)) {
      return HttpResponse.json(
        { title: 'Неверный логин или пароль', status: 401 },
        { status: 401 }
      )
    }
    return authResponse(user)
  }),

  http.post('*/api/auth/register', async ({ request }) => {
    const data = (await request.json()) as RegisterRequest

    if (findByLogin(data.login)) {
      return HttpResponse.json(
        {
          title: 'Ошибка валидации',
          status: 409,
          errors: {
            login: ['Пользователь с таким email или телефоном уже есть'],
          },
        },
        { status: 409 }
      )
    }

    const user: User = {
      id: `u${users.length + 1}`,
      name: data.name,
      login: data.login,
      role: data.role,
      ...(data.role === 'organizer' && {
        organizerStatus: 'incomplete' as const,
      }),
    }
    users.push(user)
    passwords.set(user.id, data.password)
    return authResponse(user, 201)
  }),

  http.post('*/api/auth/refresh', ({ cookies }) => {
    const userId = readRefreshToken(cookies[REFRESH_COOKIE])
    const user = users.find((u) => u.id === userId)

    if (!user) return new HttpResponse(null, { status: 401 })
    return HttpResponse.json(
      { accessToken: createAccessToken(user.id) },
      { headers: { 'Set-Cookie': setRefreshCookie(user.id) } }
    )
  }),

  http.post(
    '*/api/auth/logout',
    () =>
      new HttpResponse(null, {
        status: 204,
        headers: { 'Set-Cookie': clearRefreshCookie() },
      })
  ),

  http.put('*/api/auth/me/organizer-profile', async ({ request }) => {
    const id = readAccessToken(request.headers.get('Authorization'))
    const user = users.find((item) => item.id === id)

    if (!user) return new HttpResponse(null, { status: 401 })
    if (user.role !== 'organizer')
      return new HttpResponse(null, { status: 403 })

    const parsed = saveOrganizerProfileSchema.safeParse(
      await request.json().catch(() => null)
    )

    if (!parsed.success) {
      return HttpResponse.json(
        {
          title: 'Проверьте поля профиля',
          errors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      )
    }

    const { name, contact, description } = parsed.data

    if (name !== undefined && user.organizerStatus !== 'approved') {
      return HttpResponse.json(
        { title: 'Название можно изменить после одобрения' },
        { status: 409 }
      )
    }

    if (user.organizerStatus === 'pending' && user.organizerProfile) {
      const current = user.organizerProfile

      if (
        current.contact === parsed.data.contact &&
        current.description === parsed.data.description
      ) {
        return HttpResponse.json(user)
      }
    }

    if (
      user.organizerStatus !== 'incomplete' &&
      user.organizerStatus !== 'approved'
    ) {
      return HttpResponse.json(
        { title: 'Профиль недоступен для изменения' },
        { status: 409 }
      )
    }

    if (name !== undefined && name !== user.name) {
      user.name = name

      for (const event of events) {
        if (event.organizer.id === user.id) {
          event.organizer.name = name
        }
      }
    }

    user.organizerProfile = { contact, description }

    if (user.organizerStatus === 'incomplete') {
      user.organizerStatus = 'pending'
    }

    return HttpResponse.json(user)
  }),

  http.get('*/api/auth/me', ({ request }) => {
    const userId = readAccessToken(request.headers.get('Authorization'))
    const user = users.find((u) => u.id === userId)
    return user
      ? HttpResponse.json(user)
      : new HttpResponse(null, { status: 401 })
  }),
]
