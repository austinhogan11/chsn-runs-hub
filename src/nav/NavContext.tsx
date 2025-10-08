// Simple nav context that maps routes to an index and computes a direction
// (left/right/none). Used by the transition wrapper to choose animations.
import { createContext, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'

type Dir = 'left' | 'right' | 'none'

type NavCtx = {
  index: number
  direction: Dir
}

const Ctx = createContext<NavCtx>({ index: 0, direction: 'none' })

// Map routes to an order in the navigator
const routeIndex = (pathname: string) => {
  if (pathname.startsWith('/logs')) return 1
  if (pathname.startsWith('/calc')) return 2
  return 0 // /add default
}

export function NavProvider({ children }: { children: React.ReactNode }) {
  const loc = useLocation()
  const [index, setIndex] = useState(routeIndex(loc.pathname))
  const prev = useRef(index)
  const [direction, setDirection] = useState<Dir>('none')

  useEffect(() => {
    const next = routeIndex(loc.pathname)
    const dir: Dir = next > prev.current ? 'left' : next < prev.current ? 'right' : 'none'
    prev.current = next
    setIndex(next)
    setDirection(dir)
  }, [loc.pathname])

  const value = useMemo(() => ({ index, direction }), [index, direction])
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useNav() {
  return useContext(Ctx)
}
