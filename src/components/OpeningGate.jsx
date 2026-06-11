import { useRef, useState } from 'react'
import { useGSAP } from '@gsap/react'
import { Gift, Heart, Sparkles } from 'lucide-react'
import { gsap } from 'gsap'
import { animationConfig } from '../utils/animationConfig'

const gateDecorations = [
  { label: '✦', className: 'left-[12%] top-[16%] text-[#d7a84f]' },
  { label: '♡', className: 'right-[12%] top-[22%] text-[#d77a8a]' },
  { label: '✿', className: 'left-[16%] bottom-[20%] text-[#cf8f9d]' },
  { label: '✦', className: 'right-[18%] bottom-[18%] text-[#d7a84f]' },
  { label: '♡', className: 'left-[48%] top-[10%] text-[#d77a8a]' },
]

function OpeningGate({ content, onOpen, prefersReducedMotion }) {
  const gateRef = useRef(null)
  const [isLeaving, setIsLeaving] = useState(false)

  useGSAP(
    () => {
      if (prefersReducedMotion) return

      gsap.to('.gate-decor', {
        y: 'random(-18, 18)',
        x: 'random(-10, 10)',
        rotation: 'random(-8, 8)',
        duration: 'random(3.2, 5)',
        ease: animationConfig.ease.gentle,
        repeat: -1,
        yoyo: true,
        stagger: 0.1,
      })
    },
    { scope: gateRef, dependencies: [prefersReducedMotion] },
  )

  const handleOpen = () => {
    if (isLeaving) return
    setIsLeaving(true)

    if (prefersReducedMotion) {
      onOpen()
      return
    }

    gsap.to(gateRef.current, {
      autoAlpha: 0,
      y: -28,
      duration: animationConfig.durations.normal,
      ease: animationConfig.ease.soft,
      onComplete: onOpen,
    })
  }

  return (
    <section
      ref={gateRef}
      className="fixed inset-0 z-50 flex min-h-screen items-center justify-center overflow-hidden soft-page-gradient px-5 py-8"
      aria-label="Pembuka ulang tahun"
    >
      <div className="absolute inset-0 opacity-70" aria-hidden="true">
        {gateDecorations.map((item) => (
          <span
            key={`${item.label}-${item.className}`}
            className={`gate-decor absolute text-4xl md:text-6xl ${item.className}`}
          >
            {item.label}
          </span>
        ))}
      </div>

      <div className="gate-copy relative z-10 mx-auto flex max-w-3xl flex-col items-center text-center">
        <div className="gate-intro-item mb-7 flex items-center gap-3 rounded-full border border-white/75 bg-white/60 px-4 py-2 text-sm font-semibold text-[#8b4d57] shadow-sm">
          <Sparkles size={17} aria-hidden="true" />
          birthday mode kecil
        </div>

        <div className="gate-intro-item mb-8 flex h-20 w-20 items-center justify-center rounded-full border border-white/80 bg-white/75 text-[#b85d70] shadow-soft soft-pulse">
          <Gift size={34} aria-hidden="true" />
        </div>

        <h1 className="gate-intro-item max-w-[20rem] text-balance text-3xl font-black leading-[1.1] text-[#3d2930] sm:text-4xl md:max-w-2xl md:text-7xl">
          {content.heroTitle}
        </h1>

        <p className="gate-intro-item mt-6 max-w-[20rem] text-balance text-base leading-7 text-[#6d4c52] md:max-w-xl md:text-xl md:leading-8">
          {content.heroSubtitle}
        </p>

        <button
          type="button"
          onClick={handleOpen}
          className="mt-10 inline-flex items-center gap-3 rounded-lg bg-[#3d2930] px-6 py-4 text-base font-bold text-white shadow-soft transition hover:-translate-y-0.5 hover:bg-[#53353e] focus:outline-none focus:ring-4 focus:ring-[#f0b6c0]"
          aria-label="Buka website ulang tahun"
        >
          <Heart size={19} fill="currentColor" aria-hidden="true" />
          {content.openingButtonText}
        </button>
      </div>
    </section>
  )
}

export default OpeningGate
