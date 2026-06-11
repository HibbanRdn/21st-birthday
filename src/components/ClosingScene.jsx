import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { Heart, RotateCcw, Sparkles } from 'lucide-react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { animationConfig } from '../utils/animationConfig'

gsap.registerPlugin(ScrollTrigger)

const petals = Array.from({ length: 12 }, (_, index) => ({
  id: index,
  left: `${8 + ((index * 17) % 84)}%`,
  delay: `${(index % 5) * 0.45}s`,
  duration: `${7 + (index % 4)}s`,
}))

function ClosingScene({ title, message, buttonText, onReplay, prefersReducedMotion }) {
  const sectionRef = useRef(null)

  useGSAP(
    () => {
      if (prefersReducedMotion) return

      gsap.from('.closing-reveal', {
        opacity: 0,
        y: 28,
        duration: animationConfig.durations.long,
        ease: animationConfig.ease.soft,
        immediateRender: false,
        stagger: animationConfig.stagger.default,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 72%',
          toggleActions: 'play none none none',
        },
      })
    },
    { scope: sectionRef, dependencies: [prefersReducedMotion] },
  )

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-[88svh] items-center overflow-hidden px-5 py-20 soft-page-gradient"
    >
      <div className="absolute inset-0" aria-hidden="true">
        {petals.map((petal) => (
          <span
            key={petal.id}
            className="petal-float absolute bottom-8 text-2xl text-[#d77a8a]"
            style={{ left: petal.left, animationDelay: petal.delay, animationDuration: petal.duration }}
          >
            {petal.id % 3 === 0 ? '♡' : petal.id % 3 === 1 ? '✦' : '✿'}
          </span>
        ))}
      </div>

      <div className="relative z-10 mx-auto max-w-3xl text-center">
        <div className="closing-reveal mx-auto mb-7 flex h-16 w-16 items-center justify-center rounded-full border border-white/80 bg-white/75 text-[#c86f82] shadow-soft">
          <Heart size={30} fill="currentColor" aria-hidden="true" />
        </div>

        <div className="closing-reveal mb-5 inline-flex items-center gap-2 rounded-full bg-white/70 px-4 py-2 text-sm font-bold text-[#9a5362]">
          <Sparkles size={16} aria-hidden="true" />
          ending manis
        </div>

        <h2 className="closing-reveal mx-auto max-w-[20rem] text-balance text-3xl font-black leading-[1.1] text-[#392a2d] sm:text-4xl md:max-w-3xl md:text-7xl">
          {title}
        </h2>

        <p className="closing-reveal mx-auto mt-7 max-w-[20rem] text-balance text-base leading-7 text-[#674b51] md:max-w-2xl md:text-xl md:leading-8">
          {message}
        </p>

        <button
          type="button"
          onClick={onReplay}
          className="closing-reveal mt-10 inline-flex items-center gap-3 rounded-lg bg-[#3d2930] px-6 py-4 text-base font-bold text-white shadow-soft transition hover:-translate-y-0.5 hover:bg-[#53353e] focus:outline-none focus:ring-4 focus:ring-[#f0b6c0]"
        >
          <RotateCcw size={18} aria-hidden="true" />
          {buttonText}
        </button>
      </div>
    </section>
  )
}

export default ClosingScene
