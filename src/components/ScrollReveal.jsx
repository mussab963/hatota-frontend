import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { useLocation } from 'react-router'

gsap.registerPlugin(ScrollTrigger, useGSAP)

export default function ScrollReveal() {
    const { pathname } = useLocation()

    useGSAP((context, contextSafe) => {
        const reducedMotion = window.matchMedia(
            '(prefers-reduced-motion: reduce)'
        )

        const elements = gsap.utils
            .toArray('#root section, #root article')
            .filter(element =>
                !element.closest('nav, aside, footer') &&
                !element.parentElement?.closest('section, article')
            )

        elements.forEach(element => {
            let animation

            const stopAnimation = () => {
                animation?.revert()
                animation = null
            }

            const reveal = contextSafe(direction => {
                stopAnimation()

                if (
                    reducedMotion.matches ||
                    element.contains(document.activeElement)
                ) return

                animation = gsap.from(element, {
                    opacity: 0,
                    y: direction * 30,
                    duration: 1.4,
                    ease: 'power2.out',
                    onComplete: stopAnimation
                })
            })

            ScrollTrigger.create({
                trigger: element,
                start: 'top bottom',
                end: 'bottom top',

                onEnter: () => reveal(1),
                onEnterBack: () => reveal(-1),

                onLeave: stopAnimation,
                onLeaveBack: stopAnimation
            })
        })
    }, {
        dependencies: [pathname],
        revertOnUpdate: true
    })

    return null
}