import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import ClosingScene from './components/ClosingScene'
import FloatingDecorations from './components/FloatingDecorations'
import Gallery from './components/Gallery'
import HeroScene from './components/HeroScene'
import InsideJokes from './components/InsideJokes'
import LoveLetter from './components/LoveLetter'
import MemoryTimeline from './components/MemoryTimeline'
import MusicToggle from './components/MusicToggle'
import OpeningGate from './components/OpeningGate'
import { birthdayContent } from './data/content'
import { usePrefersReducedMotion } from './hooks/usePrefersReducedMotion'
import { animationConfig } from './utils/animationConfig'

gsap.registerPlugin(ScrollTrigger)

function App() {
  const [hasEntered, setHasEntered] = useState(false)
  const mainRef = useRef(null)
  const prefersReducedMotion = usePrefersReducedMotion()

  useEffect(() => {
    if (!hasEntered || prefersReducedMotion || !mainRef.current) return

    gsap.fromTo(
      mainRef.current,
      { autoAlpha: 0, y: 28 },
      {
        autoAlpha: 1,
        y: 0,
        duration: animationConfig.durations.long,
        ease: animationConfig.ease.soft,
      },
    )
  }, [hasEntered, prefersReducedMotion])

  const handleReplay = () => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' })
    window.setTimeout(() => setHasEntered(false), prefersReducedMotion ? 0 : 250)
  }

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#fffaf6] text-[#392a2d]">
      <FloatingDecorations isActive={hasEntered} />

      {!hasEntered && (
        <OpeningGate
          content={birthdayContent}
          onOpen={() => setHasEntered(true)}
          prefersReducedMotion={prefersReducedMotion}
        />
      )}

      {hasEntered && <MusicToggle audioPath={birthdayContent.audioPath} />}

      {hasEntered && (
        <main ref={mainRef} className="relative z-10 opacity-0">
          <HeroScene
            title={birthdayContent.heroTitle}
            subtitle={birthdayContent.heroSubtitle}
            prefersReducedMotion={prefersReducedMotion}
          />
          <MemoryTimeline
            section={birthdayContent.timelineSection}
            items={birthdayContent.timeline}
            prefersReducedMotion={prefersReducedMotion}
          />
          <Gallery
            section={birthdayContent.gallerySection}
            items={birthdayContent.gallery}
            prefersReducedMotion={prefersReducedMotion}
          />
          <LoveLetter
            letter={birthdayContent.loveLetter}
            prefersReducedMotion={prefersReducedMotion}
          />
          <InsideJokes
            section={birthdayContent.insideJokesSection}
            items={birthdayContent.insideJokes}
            prefersReducedMotion={prefersReducedMotion}
          />
          <ClosingScene
            title={birthdayContent.closingTitle}
            message={birthdayContent.closingMessage}
            buttonText={birthdayContent.closingButtonText}
            onReplay={handleReplay}
            prefersReducedMotion={prefersReducedMotion}
          />
        </main>
      )}
    </div>
  )
}

export default App
