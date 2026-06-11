import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { Image, Sparkles } from 'lucide-react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { animationConfig } from '../utils/animationConfig'

gsap.registerPlugin(ScrollTrigger)

function Gallery({ section, items, prefersReducedMotion }) {
  const sectionRef = useRef(null)

  useGSAP(
    () => {
      if (prefersReducedMotion) return

      gsap.from('.gallery-card', {
        opacity: 0,
        y: 28,
        scale: 0.97,
        duration: animationConfig.durations.normal,
        ease: animationConfig.ease.soft,
        immediateRender: false,
        stagger: animationConfig.stagger.default,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 72%',
          toggleActions: animationConfig.scroll.toggleActions,
        },
      })
    },
    { scope: sectionRef, dependencies: [prefersReducedMotion] },
  )

  return (
    <section ref={sectionRef} className="bg-[#fff2f4] px-5 py-20 md:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/70 px-4 py-2 text-sm font-bold text-[#9a5362]">
              <Image size={16} aria-hidden="true" />
              {section.eyebrow}
            </div>
            <h2 className="text-4xl font-black leading-tight text-[#392a2d] md:text-5xl">
              {section.title}
            </h2>
            {section.subtitle && (
              <p className="mt-4 text-base leading-8 text-[#6c5055] md:text-lg">{section.subtitle}</p>
            )}
          </div>
          <Sparkles className="hidden text-[#d4a24a] md:block" size={44} aria-hidden="true" />
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item, index) => (
            <figure
              key={item.src}
              className="gallery-card group rounded-lg border border-white/80 bg-white/75 p-3 floating-card-shadow transition duration-300 hover:-translate-y-1 hover:shadow-soft"
            >
              <div className="overflow-hidden rounded-lg bg-[#f7d9df]">
                <img
                  src={item.src}
                  alt={item.alt}
                  className={`aspect-[4/5] w-full object-cover transition duration-500 group-hover:scale-105 ${
                    index % 2 ? 'group-hover:rotate-1' : 'group-hover:-rotate-1'
                  }`}
                  loading={index < 2 ? 'eager' : 'lazy'}
                />
              </div>
              <figcaption className="px-1 pb-1 pt-4">
                {item.title && (
                  <h3 className="text-base font-black leading-tight text-[#422c31]">{item.title}</h3>
                )}
                <p className="mt-2 text-sm font-semibold leading-6 text-[#6c5055]">{item.caption}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Gallery
