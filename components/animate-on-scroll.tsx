"use client"

import { useEffect, useRef, type ReactNode } from "react"

interface AnimateOnScrollProps {
  children: ReactNode
  threshold?: number
  delay?: number
}

export default function AnimateOnScroll({ children, threshold = 0.1, delay = 0 }: AnimateOnScrollProps) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            entry.target.classList.add("visible")
          }, delay)
          observer.unobserve(entry.target)
        }
      },
      {
        threshold,
      },
    )

    const currentRef = ref.current
    if (currentRef) {
      observer.observe(currentRef)
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef)
      }
    }
  }, [threshold, delay])

  return (
    <div ref={ref} className="animate-on-scroll">
      {children}
    </div>
  )
}
