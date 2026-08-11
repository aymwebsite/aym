'use client'

import { useEffect, useRef } from 'react'
import Lenis from 'lenis'

let globalLenisInstance: Lenis | null = null

export const useSmoothScroll = () => {
  const lenisRef = useRef<Lenis | null>(null)

  useEffect(() => {
    if (!globalLenisInstance) {
      globalLenisInstance = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
      })

      const raf = (time: number) => {
        globalLenisInstance?.raf(time)
        requestAnimationFrame(raf)
      }
      requestAnimationFrame(raf)
    }

    lenisRef.current = globalLenisInstance

    return () => {
      // Don't destroy on unmount, keep global instance
    }
  }, [])

  const scrollTo = (target: string | number | HTMLElement, options?: object) => {
    globalLenisInstance?.scrollTo(target, {
      offset: 0,
      duration: 1.5,
      ...options,
    })
  }

  const scrollToTop = () => {
    globalLenisInstance?.scrollTo(0, { duration: 1.5 })
  }

  return { scrollTo, scrollToTop, lenis: lenisRef.current }
}

export default useSmoothScroll