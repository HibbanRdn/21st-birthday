import { useRef, useState } from 'react'
import { Music, Pause, Play, VolumeX } from 'lucide-react'

function MusicToggle({ audioPath }) {
  const audioRef = useRef(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [isUnavailable, setIsUnavailable] = useState(!audioPath)

  const toggleMusic = async () => {
    if (!audioRef.current || isUnavailable) return

    if (isPlaying) {
      audioRef.current.pause()
      setIsPlaying(false)
      return
    }

    try {
      await audioRef.current.play()
      setIsPlaying(true)
    } catch {
      setIsUnavailable(true)
      setIsPlaying(false)
    }
  }

  return (
    <div className="fixed bottom-4 right-4 z-40">
      {audioPath && (
        <audio
          ref={audioRef}
          src={audioPath}
          loop
          preload="none"
          onEnded={() => setIsPlaying(false)}
          onError={() => {
            setIsUnavailable(true)
            setIsPlaying(false)
          }}
        />
      )}

      <button
        type="button"
        onClick={toggleMusic}
        disabled={isUnavailable}
        className="inline-flex items-center gap-2 rounded-lg border border-white/80 bg-white/86 px-4 py-3 text-sm font-bold text-[#583942] shadow-soft backdrop-blur transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60"
        aria-label={isUnavailable ? 'Musik belum tersedia' : isPlaying ? 'Pause musik' : 'Putar musik'}
      >
        {isUnavailable ? (
          <VolumeX size={17} aria-hidden="true" />
        ) : isPlaying ? (
          <Pause size={17} fill="currentColor" aria-hidden="true" />
        ) : (
          <Play size={17} fill="currentColor" aria-hidden="true" />
        )}
        <Music size={16} aria-hidden="true" />
        {isUnavailable ? 'musik nanti' : isPlaying ? 'pause' : 'musik'}
      </button>
    </div>
  )
}

export default MusicToggle
