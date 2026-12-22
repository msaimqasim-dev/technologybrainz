import { useState, type CSSProperties } from 'react'
import { ChapterLabel } from '../ChapterUI'
import { Burst, number } from '../ui'
import { Keep, ValueMark, WordText } from './AboutParts'
import { coreValues, directions, marqueeWords } from './content'

const index = (n: number) => ({ '--n': n } as CSSProperties)

/* The four core values are the sides of one cube. useAboutMotion turns it with the scroll;
   on short screens and with reduced motion the same markup lies flat as four cards. */
export function AboutValues() {
  const [paused, setPaused] = useState(false)

  return (
    <section
      id="values" className="about-values" tabIndex={-1} aria-labelledby="values-heading"
      data-about-scene="cube" data-pin="" data-paused={paused || undefined}
    >
      <div className="about-values-stage">
        <div className="site-width about-values-head">
          <div>
            <ChapterLabel index="02">Our core values</ChapterLabel>
            <WordText id="values-heading" className="about-title" text="What guides us." highlight="guides" />
          </div>
          <button
            type="button" className="motion-switch" onClick={() => setPaused(!paused)}
            aria-label={`${paused ? 'Resume' : 'Pause'} motion of the background words`}
          >
            <svg aria-hidden="true" viewBox="0 0 20 20" fill="currentColor">{paused ? <path d="m6 3 11 7-11 7z" /> : <path d="M5 3h3v14H5zm7 0h3v14h-3z" />}</svg>
            <span>{paused ? 'Resume motion' : 'Pause motion'}</span>
          </button>
        </div>
        <div className="about-values-scene">
          <div className="about-marquee" data-film="marquee" aria-hidden="true">
            <div className="about-marquee-track">
              {[0, 1].map(half => (
                <div key={half}>
                  {marqueeWords.map(word => <span key={word}>{word}<Burst /></span>)}
                </div>
              ))}
            </div>
          </div>
          <div className="about-cube-view">
            <div className="about-cube">
              {coreValues.map((value, i) => (
                <article key={value.title} className="about-face" data-tone={value.tone} style={index(i)}>
                  <div className="about-face-top">
                    <ValueMark name={value.mark} />
                    <span aria-hidden="true">{number(i)}</span>
                  </div>
                  <div>
                    <h3>{value.title}</h3>
                    <p>{value.description}</p>
                  </div>
                </article>
              ))}
              <div className="about-face about-face-cap" data-cap="top" aria-hidden="true"><Burst /></div>
              <div className="about-face about-face-cap" data-cap="bottom" aria-hidden="true"><Burst /></div>
            </div>
          </div>
        </div>
        <div className="site-width about-grid about-value-tabs" role="group" aria-label="Go to a core value">
          {coreValues.map((value, i) => (
            <button key={value.title} type="button" data-about-seek="cube" data-index={i} aria-current={i === 0 ? 'true' : undefined}>
              <span className="about-tab-number" aria-hidden="true">{number(i)}</span>
              <span className="about-tab-title">{value.title}</span>
              <span className="about-tab-note">{value.subtitle}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}

/* Mission, vision and belief: each card swings up and lands on the one before it. */
export function AboutDirection() {
  return (
    <section
      id="mission" className="about-direction" tabIndex={-1} aria-labelledby="mission-heading"
      data-about-scene="deck" data-pin=""
    >
      <div className="about-direction-stage">
        <div className="site-width about-wrap">
          <div className="about-grid about-head">
            <ChapterLabel index="04">Mission &amp; vision</ChapterLabel>
            <WordText id="mission-heading" className="about-title" text="What we're here to do." highlight="here to do." />
            <p className="about-copy" data-reveal="rise">
              We turn smart strategy, creative design, and quality development into simple digital solutions that help businesses grow online.
            </p>
          </div>
          <div className="about-grid about-deck-row">
            <div className="about-deck-index" role="group" aria-label="Go to a statement">
              {directions.map((item, i) => (
                <button key={item.key} type="button" data-about-seek="deck" data-index={i} aria-current={i === 0 ? 'true' : undefined}>
                  <Burst />{item.label}
                </button>
              ))}
            </div>
            <div className="about-deck">
              {directions.map((item, i) => (
                <article key={item.key} className="about-card" style={index(i)}>
                  <div className="about-card-face">
                    <div className="about-card-image">
                      <img
                        src={`/images/about/${item.key}-640.webp`}
                        srcSet={`/images/about/${item.key}-640.webp 640w, /images/about/${item.key}.webp 1100w`}
                        sizes="(max-width: 960px) 90vw, 36vw" width="1100" height="1100" alt={item.alt} loading="lazy" decoding="async"
                      />
                    </div>
                    <div className="about-card-body">
                      <h3 className="fine-label">{item.label}</h3>
                      <p className="about-card-statement">{item.statement}</p>
                      <p className="about-card-fact"><span>{item.term}</span><strong><Keep>{item.detail}</Keep></strong></p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
