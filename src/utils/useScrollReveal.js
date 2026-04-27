import { useEffect } from 'react'

/**
 * useScrollReveal
 * Observes all elements with class "reveal" in the current page
 * and adds "visible" when they enter the viewport.
 * Import and call once at the top of any page/section component.
 */
export function useScrollReveal() {
  useEffect(() => {
    const reveals = document.querySelectorAll('.reveal')
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add('visible')
        })
      },
      { threshold: 0.12 }
    )
    reveals.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])
}
