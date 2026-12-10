import { useRef, useState } from 'react'
import './MeetHS5.css'

const CLIPS = [
  { file: 'hs5video.mp4', duration: '0:32', poster: 'hs5-friends.webp' },
  { file: 'hs5video2.mp4', duration: '0:43', poster: 'hs5-shopping.webp' },
  { file: 'hs5video3.mp4', duration: '0:31', poster: 'hs5-meal.webp' },
]

export default function MeetHS5() {
  const [activeClip, setActiveClip] = useState(0)
  const [muted, setMuted] = useState(false)

  return (
    <section className="meet-hs5" id="meet-hs5">
      <div className="meet-hs5__inner">
        <div className="meet-hs5__copy">
          <p className="section-kicker">COME FIND YOUR MOMENT</p>
          <h2>Step inside<br/><em>HS5.</em></h2>
          <p>Watch the store showcase for a look at HS5 Korean Store.</p>
          <a href="https://www.tiktok.com/@hs5koreanstore" target="_blank" rel="noreferrer">See more on TikTok</a>
        </div>
        <img className="meet-hs5__storefront" src={`${import.meta.env.BASE_URL}images/storefront-exterior.webp`} alt="The orange HS5 Korean Store storefront" loading="lazy" />
        <div className="meet-hs5__video-wrap">
          <ShowcasePlayer
            key={activeClip}
            clip={CLIPS[activeClip]}
            clipNumber={activeClip + 1}
            muted={muted}
            onToggleMute={() => setMuted(current => !current)}
          />
          <div className="meet-hs5__carousel" role="group" aria-label="Showcase video navigation">
            <button type="button" aria-label="Previous video" aria-controls="hs5-showcase-player" onClick={() => setActiveClip(current => (current - 1 + CLIPS.length) % CLIPS.length)}><span aria-hidden="true" /></button>
            <span aria-live="polite">{activeClip + 1} of {CLIPS.length} · {CLIPS[activeClip].duration}</span>
            <button type="button" aria-label="Next video" aria-controls="hs5-showcase-player" onClick={() => setActiveClip(current => (current + 1) % CLIPS.length)}><span aria-hidden="true" /></button>
          </div>
        </div>
      </div>
    </section>
  )
}

function ShowcasePlayer({ clip, clipNumber, muted, onToggleMute }) {
  const videoRef = useRef(null)
  const [playing, setPlaying] = useState(false)
  const [duration, setDuration] = useState(0)
  const [currentTime, setCurrentTime] = useState(0)
  const [playbackError, setPlaybackError] = useState('')
  const progress = duration ? (currentTime / duration) * 100 : 0
  const baseUrl = import.meta.env.BASE_URL

  async function togglePlayback() {
    const video = videoRef.current
    if (!video.paused) {
      video.pause()
      return
    }

    setPlaybackError('')
    try {
      await video.play()
    } catch (error) {
      if (error.name !== 'AbortError') setPlaybackError('This clip could not play. Try again or choose another clip.')
    }
  }

  function updateDuration(event) {
    const length = event.currentTarget.duration
    setDuration(Number.isFinite(length) ? length : 0)
  }

  function seek(event) {
    const time = Number(event.currentTarget.value)
    videoRef.current.currentTime = time
    setCurrentTime(time)
  }

  return (
    <div id="hs5-showcase-player" className={`meet-hs5__player${playing ? ' is-playing' : ''}`}>
      <video
        ref={videoRef}
        aria-label={`HS5 store showcase, clip ${clipNumber} of ${CLIPS.length}`}
        src={`${baseUrl}videos/${clip.file}`}
        poster={`${baseUrl}images/${clip.poster}`}
        muted={muted}
        playsInline
        preload="none"
        onPlaying={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)}
        onError={() => {
          setPlaying(false)
          setPlaybackError('This clip could not load. Choose another clip to keep watching.')
        }}
        onDurationChange={updateDuration}
        onTimeUpdate={event => setCurrentTime(event.currentTarget.currentTime)}
      />
      <button type="button" className="meet-hs5__play" aria-label={playing ? 'Pause video' : 'Play video'} onClick={togglePlayback}>
        <span aria-hidden="true" className={playing ? 'meet-hs5__pause-icon' : 'meet-hs5__play-icon'} />
      </button>
      <div className="meet-hs5__controls">
        <button type="button" className="meet-hs5__mute" aria-label={muted ? 'Unmute video' : 'Mute video'} onClick={onToggleMute}>
          {muted ? 'Unmute' : 'Mute'}
        </button>
        <input
          className="meet-hs5__progress"
          type="range"
          aria-label="Video progress in seconds"
          min={0}
          max={duration || 1}
          step="any"
          value={Math.min(currentTime, duration)}
          disabled={!duration}
          style={{ '--video-progress': `${progress}%` }}
          onChange={seek}
        />
      </div>
      {playbackError && <p className="meet-hs5__video-error" role="status">{playbackError}</p>}
    </div>
  )
}
