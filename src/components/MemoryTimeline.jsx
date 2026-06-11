import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { Calendar, Heart } from 'lucide-react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { animationConfig } from '../utils/animationConfig'

gsap.registerPlugin(ScrollTrigger)

function MemoryTimeline({ section, items, prefersReducedMotion }) {
  const sectionRef = useRef(null)

  useGSAP(
    () => {
      if (prefersReducedMotion) return

      const cards = sectionRef.current.querySelectorAll('.timeline-card')
      cards.forEach((card) => {
        gsap.from(card, {
          opacity: 0,
          y: 34,
          duration: animationConfig.durations.normal,
          ease: animationConfig.ease.soft,
          immediateRender: false,
          scrollTrigger: {
            trigger: card,
            start: animationConfig.scroll.start,
            toggleActions: animationConfig.scroll.toggleActions,
          },
        })
      })
    },
    { scope: sectionRef, dependencies: [prefersReducedMotion] },
  )

  return (
    <section ref={sectionRef} className="relative bg-[#fffaf6] px-5 py-20 md:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 max-w-2xl">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-[#ffe6ec] px-4 py-2 text-sm font-bold text-[#9a5362]">
            <Calendar size={16} aria-hidden="true" />
            {section.eyebrow}
          </div>
          <h2 className="text-4xl font-black leading-tight text-[#392a2d] md:text-5xl">
            {section.title}
          </h2>
          {section.subtitle && (
            <p className="mt-4 text-base leading-8 text-[#6c5055] md:text-lg">{section.subtitle}</p>
          )}
        </div>

        <div className="relative grid gap-6 md:gap-8">
          <div className="absolute left-4 top-2 hidden h-[calc(100%-1rem)] w-px bg-[#efd1b1] md:block" />

          {items.map((item, index) => (
            <article
              key={item.title}
              className="timeline-card relative grid gap-5 rounded-lg border border-[#f3d7dd] bg-white/82 p-4 shadow-soft md:grid-cols-[220px_1fr] md:gap-7 md:pl-12"
            >
              <div className="absolute -left-1 top-7 hidden h-10 w-10 items-center justify-center rounded-full border border-[#efd1b1] bg-[#fffaf6] text-[#c46d7e] md:flex">
                <Heart size={17} fill="currentColor" aria-hidden="true" />
              </div>

              <div className="overflow-hidden rounded-lg bg-[#fde8ed]">
                <img
                  src={item.image}
                  alt={item.alt}
                  className="aspect-[4/3] h-full w-full object-cover transition duration-500 hover:scale-105"
                  loading={index === 0 ? 'eager' : 'lazy'}
                />
              </div>

              <div className="flex flex-col justify-center">
                <p className="mb-2 text-sm font-bold uppercase text-[#b58342]">{item.label}</p>
                <h3 className="text-2xl font-black leading-tight text-[#422c31]">{item.title}</h3>
                <p className="mt-4 max-w-2xl text-base leading-8 text-[#6c5055]">{item.caption}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default MemoryTimeline
