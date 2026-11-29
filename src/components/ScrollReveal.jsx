import { useEffect } from 'react'

export default function ScrollReveal() {
    useEffect(() => {
        const root = document.getElementById('root')

        if (
            !root ||
            !('IntersectionObserver' in window) ||
            !('animate' in Element.prototype)
        ) return

        const reducedMotion = window.matchMedia(
            '(prefers-reduced-motion: reduce)'
        )

        const observedElements = new WeakSet()
        const animations = new Map()

        const observer = new IntersectionObserver(
            entries => {
                entries.forEach(entry => {
                    const element = entry.target

                    animations.get(element)?.cancel()
                    animations.delete(element)

                    if (
                        !entry.isIntersecting ||
                        reducedMotion.matches ||
                        element.contains(document.activeElement)
                    ) return

                    const fromTop =
                        entry.boundingClientRect.top <
                        (entry.rootBounds?.top ?? 0)

                    const animation = element.animate(
                        [
                            {
                                opacity: 0,
                                translate: fromTop
                                    ? '0 -20px'
                                    : '0 20px'
                            },
                            {
                                opacity: 1,
                                translate: '0 0'
                            }
                        ],
                        {
                           
    duration: 4000,
    easing: 'cubic-bezier(0.22, 1, 0.36, 1)'

                        }
                    )

                    animations.set(element, animation)

                    animation.onfinish = () => {
                        if (animations.get(element) === animation) {
                            animations.delete(element)
                        }
                    }
                })
            },
            {
                threshold: 0,
                rootMargin: '-20px 0px -20px 0px'
            }
        )

        const observeElements = () => {
            root.querySelectorAll('section, article')
                .forEach(element => {
                    if (
                        observedElements.has(element) ||
                        element.closest('nav, aside, footer') ||
                        element.parentElement?.closest('section, article')
                    ) return

                    observedElements.add(element)
                    observer.observe(element)
                })
        }

        observeElements()

        const mutationObserver = new MutationObserver(observeElements)

        mutationObserver.observe(root, {
            childList: true,
            subtree: true
        })

        return () => {
            observer.disconnect()
            mutationObserver.disconnect()

            animations.forEach(animation => animation.cancel())
            animations.clear()
        }
    }, [])

    return null
}