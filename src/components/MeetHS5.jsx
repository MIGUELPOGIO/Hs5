import { useState } from 'react'
import './MeetHS5.css'

const CLIPS = [
  { file: 'hs5video.mp4', duration: '0:32' },
  { file: 'hs5video2.mp4', duration: '0:43' },
  { file: 'hs5video3.mp4', duration: '0:31' },
]

export default function MeetHS5() {
  const [activeClip, setActiveClip] = useState(0)
  const baseUrl = import.meta.env.BASE_URL

  return (
    <section className="meet-hs5" id="meet-hs5">
      <div className="meet-hs5__inner">
        <div className="meet-hs5__copy">
          <p className="section-kicker">COME FIND YOUR MOMENT</p>
          <h2>Step inside<br/><em>HS5.</em></h2>
          <p>Watch the store showcase for a look at HS5 Korean Store.</p>
          <div className="meet-hs5__clips" role="group" aria-label="Choose a store video">
            {CLIPS.map((clip, index) => (
              <button
                type="button"
                key={clip.file}
                aria-pressed={activeClip === index}
                aria-controls="hs5-showcase-video"
                onClick={() => setActiveClip(index)}
              >
                Clip {index + 1} <span>{clip.duration}</span>
              </button>
            ))}
          </div>
          <a href="https://www.tiktok.com/@hs5koreanstore" target="_blank" rel="noreferrer">SEE MORE ON TIKTOK ↗</a>
        </div>
        <div className="meet-hs5__video-wrap">
          <video
            id="hs5-showcase-video"
            key={activeClip}
            aria-label={`HS5 store showcase, clip ${activeClip + 1} of ${CLIPS.length}`}
            src={`${baseUrl}videos/${CLIPS[activeClip].file}`}
            poster={`${baseUrl}images/storefront-exterior.webp`}
            controls
            playsInline
            preload="none"
            width={720}
            height={1280}
          />
        </div>
      </div>
    </section>
  )
}
