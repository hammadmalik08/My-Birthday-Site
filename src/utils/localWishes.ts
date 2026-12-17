export type Wish = {
  id: string
  name: string
  message: string
  createdAt: string
}

const KEY = 'hm_birthday_wishes_v1'
const MAX_NAME = 60
const MAX_MESSAGE = 500
const MAX_WISHES = 80

function safeParse(raw: string | null): Wish[] {
  if (!raw) return []
  try {
    const data = JSON.parse(raw)
    if (!Array.isArray(data)) return []
    return data
      .filter(
        (w: unknown) =>
          w &&
          typeof w === 'object' &&
          typeof (w as Wish).id === 'string' &&
          typeof (w as Wish).name === 'string' &&
          typeof (w as Wish).message === 'string' &&
          typeof (w as Wish).createdAt === 'string',
      )
      .slice(0, MAX_WISHES)
      .map((w) => ({
        id: (w as Wish).id.slice(0, 60),
        name: (w as Wish).name.slice(0, MAX_NAME),
        message: (w as Wish).message.slice(0, MAX_MESSAGE),
        createdAt: (w as Wish).createdAt.slice(0, 40),
      }))
  } catch {
    return []
  }
}

export function loadWishes(): Wish[] {
  if (typeof window === 'undefined') return []
  return safeParse(window.localStorage.getItem(KEY))
}

export function saveWishes(wishes: Wish[]): void {
  window.localStorage.setItem(KEY, JSON.stringify(wishes.slice(0, MAX_WISHES)))
}

export function addWish(name: string, message: string): Wish {
  const wish: Wish = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
    name: name.trim().slice(0, MAX_NAME),
    message: message.trim().slice(0, MAX_MESSAGE),
    createdAt: new Date().toISOString(),
  }
  const wishes = [wish, ...loadWishes()].slice(0, MAX_WISHES)
  saveWishes(wishes)
  return wish
}

export function removeWish(id: string): Wish[] {
  const next = loadWishes().filter((w) => w.id !== id)
  saveWishes(next)
  return next
}

export function clearWishes(): void {
  window.localStorage.removeItem(KEY)
}

export const WISH_LIMITS = { MAX_NAME, MAX_MESSAGE, MAX_WISHES }
