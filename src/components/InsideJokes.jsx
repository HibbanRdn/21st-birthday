import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { Heart, Sparkles } from 'lucide-react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { animationConfig } from '../utils/animationConfig'

gsap.registerPlugin(ScrollTrigger)

function InsideJokes({ section, items, prefersReducedMotion }) {
  const sectionRef = useRef(null)

  useGSAP(
    () => {
      if (prefersReducedMotion) return

      gsap.from('.joke-card', {
        opacity: 0,
        y: 26,
        duration: animationConfig.durations.normal,
        ease: animationConfig.ease.soft,
        immediateRender: false,
        stagger: animationConfig.stagger.tight,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 76%',
          toggleActions: animationConfig.scroll.toggleActions,
        },
      })
    },
    { scope: sectionRef, dependencies: [prefersReducedMotion] },
  )

  return (
    <section ref={sectionRef} className="bg-[#fff2f4] px-5 py-20 md:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 max-w-2xl">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/75 px-4 py-2 text-sm font-bold text-[#9a5362]">
            <Sparkles size={16} aria-hidden="true" />
            {section.eyebrow}
          </div>
          <h2 className="text-4xl font-black leading-tight text-[#392a2d] md:text-5xl">
            {section.title}
          </h2>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <article
              key={item.title}
              className="joke-card rounded-lg border border-white/80 bg-white/78 p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-soft"
            >
              <div className="mb-5 flex h-10 w-10 items-center justify-center rounded-full bg-[#ffe1e8] text-[#bd6377]">
                <Heart size={18} fill="currentColor" aria-hidden="true" />
              </div>
              <h3 className="text-xl font-black leading-tight text-[#422c31]">{item.title}</h3>
              <p className="mt-3 text-sm leading-7 text-[#6c5055]">{item.caption}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default InsideJokes
