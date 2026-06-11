import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { animationConfig } from '../utils/animationConfig'

const decorations = [
  { symbol: '♡', className: 'left-[7%] top-[14%] text-[#d77a8a]' },
  { symbol: '✦', className: 'left-[19%] top-[76%] text-[#d7a84f]' },
  { symbol: '✿', className: 'left-[78%] top-[20%] text-[#e3a1ad]' },
  { symbol: '♡', className: 'left-[90%] top-[64%] text-[#d77a8a]' },
  { symbol: '✦', className: 'left-[54%] top-[9%] text-[#d7a84f]' },
  { symbol: '✿', className: 'left-[9%] top-[48%] text-[#d8b0bd]' },
  { symbol: '♡', className: 'left-[70%] top-[84%] text-[#c9a45b]' },
]

function FloatingDecorations({ isActive }) {
  const layerRef = useRef(null)

  useGSAP(
    () => {
      if (!isActive) return

      gsap.to('.floating-decoration', {
        y: 'random(-18, 18)',
        x: 'random(-10, 10)',
        rotation: 'random(-10, 10)',
        duration: 'random(3.4, 5.5)',
        repeat: -1,
        yoyo: true,
        ease: animationConfig.ease.gentle,
        stagger: 0.12,
      })
    },
    { scope: layerRef, dependencies: [isActive] },
  )

  return (
    <div
      ref={layerRef}
      className={`pointer-events-none fixed inset-0 z-0 overflow-hidden transition-opacity duration-700 ${
        isActive ? 'opacity-70' : 'opacity-0'
      }`}
      aria-hidden="true"
    >
      {decorations.map((item) => (
        <span
          key={`${item.symbol}-${item.className}`}
          className={`floating-decoration absolute select-none text-3xl md:text-5xl ${item.className}`}
        >
          {item.symbol}
        </span>
      ))}
    </div>
  )
}

export default FloatingDecorations
