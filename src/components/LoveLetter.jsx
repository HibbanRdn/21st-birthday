import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { Heart, MessageCircle, Sparkles } from 'lucide-react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { animationConfig } from '../utils/animationConfig'

gsap.registerPlugin(ScrollTrigger)

function LoveLetter({ letter, prefersReducedMotion }) {
  const sectionRef = useRef(null)

  useGSAP(
    () => {
      if (prefersReducedMotion) return

      gsap.from('.letter-reveal', {
        opacity: 0,
        y: 24,
        duration: animationConfig.durations.normal,
        ease: animationConfig.ease.soft,
        immediateRender: false,
        stagger: animationConfig.stagger.default,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 74%',
          toggleActions: animationConfig.scroll.toggleActions,
        },
      })
    },
    { scope: sectionRef, dependencies: [prefersReducedMotion] },
  )

  return (
    <section ref={sectionRef} className="relative overflow-hidden bg-[#fffaf6] px-5 py-20 md:py-28">
      <div className="mx-auto max-w-4xl">
        <div className="letter-reveal mb-5 inline-flex items-center gap-2 rounded-full bg-[#ffe6ec] px-4 py-2 text-sm font-bold text-[#9a5362]">
          <MessageCircle size={16} aria-hidden="true" />
          {letter.eyebrow}
        </div>

        <article className="rounded-lg border border-[#f2d5d8] bg-white/78 p-5 shadow-soft md:p-10">
          <div className="letter-reveal mb-8 flex items-center justify-between gap-4">
            <Heart className="text-[#c86f82]" fill="currentColor" size={28} aria-hidden="true" />
            <Sparkles className="text-[#d4a24a]" size={28} aria-hidden="true" />
          </div>

          <h2 className="letter-reveal text-3xl font-black leading-tight text-[#392a2d] md:text-5xl">
            <span className={prefersReducedMotion ? '' : 'typing-line'}>{letter.title}</span>
          </h2>

          <div className="mt-9 grid gap-5">
            {letter.paragraphs.map((paragraph) => (
              <p
                key={paragraph}
                className="letter-reveal text-base leading-8 text-[#62484e] md:text-lg md:leading-9"
              >
                {paragraph}
              </p>
            ))}
          </div>

          {letter.comfortNote && (
            <div className="letter-reveal mt-9 rounded-lg border border-[#f3d1d8] bg-[#fff7f0] p-5">
              <h3 className="text-xl font-black leading-tight text-[#422c31]">
                {letter.comfortNote.title}
              </h3>
              <p className="mt-3 text-base leading-8 text-[#62484e]">{letter.comfortNote.text}</p>
            </div>
          )}
        </article>
      </div>
    </section>
  )
}

export default LoveLetter
