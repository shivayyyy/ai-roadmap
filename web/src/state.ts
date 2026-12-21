import { useCallback, useEffect, useState } from 'react'
import { allDayNumbers, type Day } from './roadmap'

const STORAGE_KEY = 'ai-roadmap-progress-v1'

function readProgress(): Set<number> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    const parsed: unknown = raw ? JSON.parse(raw) : []
    return new Set(Array.isArray(parsed) ? parsed.filter((n): n is number => typeof n === 'number') : [])
  } catch {
    return new Set()
  }
}

/** Completed day numbers, persisted in localStorage. */
export function useProgress() {
  const [done, setDone] = useState<Set<number>>(readProgress)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...done].sort((a, b) => a - b)))
  }, [done])

  const isDone = useCallback((d: Day) => {
    for (let n = d.start; n <= d.end; n++) if (!done.has(n)) return false
    return true
  }, [done])

  const toggle = useCallback((d: Day) => {
    setDone((prev) => {
      const next = new Set(prev)
      const complete = Array.from({ length: d.end - d.start + 1 }, (_, i) => d.start + i).every((n) => prev.has(n))
      for (let n = d.start; n <= d.end; n++) {
        if (complete) next.delete(n)
        else next.add(n)
      }
      return next
    })
  }, [])

  const reset = useCallback(() => setDone(new Set()), [])

  const nextDay = allDayNumbers.find((n) => !done.has(n))

  return { done, isDone, toggle, reset, nextDay }
}

export type Route =
  | { name: 'home' }
  | { name: 'phase'; phase: number }
  | { name: 'day'; day: number }

function parseHash(hash: string): Route {
  const phase = hash.match(/^#\/phase\/(\d+)/)
  if (phase) return { name: 'phase', phase: Number(phase[1]) }
  const day = hash.match(/^#\/day\/(\d+)/)
  if (day) return { name: 'day', day: Number(day[1]) }
  return { name: 'home' }
}

/** Tiny hash router so the site works from any static host without server config. */
export function useRoute(): Route {
  const [route, setRoute] = useState<Route>(() => parseHash(window.location.hash))
  useEffect(() => {
    const onChange = () => {
      setRoute(parseHash(window.location.hash))
      window.scrollTo({ top: 0 })
    }
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])
  return route
}

export const href = {
  home: '#/',
  phase: (n: number) => `#/phase/${n}`,
  day: (n: number) => `#/day/${n}`,
}
