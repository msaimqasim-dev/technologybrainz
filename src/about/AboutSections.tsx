import { useState, type CSSProperties } from 'react'
import { ChapterLabel } from '../ChapterUI'
import { brands } from '../content'
import { Gallery } from '../Gallery'
import { stock } from '../media/stockManifest'
import { Action, Arrow, Burst, Dialog, Roll, delay } from '../ui'
import { Keep, StatCount, WordText, photoSources } from './AboutParts'
import { aboutStats, brandNotes, reviewStat, specialistRoles, teamDepartments, teamFacts } from './content'

/* Same structure as the Services, Portfolio and Contact heroes: label, two-line headline, lead with actions,
   pictures. The round badge is the homepage's showreel button. */
export function AboutHero() {
  const [playing, setPlaying] = useState(false)
  const left = stock('7495106')
  const main = stock('7495292')
  const right = stock('7495409')

  return (
    <section id="home" className="about-hero" tabIndex={-1} aria-label="About Technology Brainz">
      <div className="site-width">
        <p className="agency-line about-hero-eyebrow"><Burst />About us</p>
        <h1 className="about-hero-title">
          <span className="hero-line"><span>Built for</span></span>{' '}
          <span className="hero-line about-hero-blue"><span>real results.<Burst /></span></span>
        </h1>
        <div className="about-hero-body">
          <p className="about-hero-lead">
            <Keep>Since 2012, Technology Brainz has helped brands build strong, modern, and result-driven digital experiences through web design, development, and digital marketing.</Keep>
          </p>
          <div className="about-hero-actions">
            <Action href="#about" tone="blue" angle={90}>Discover who we are</Action>
            <a href="/portfolio" className="about-text-link"><Roll>Explore our work</Roll><Arrow angle={-45} /></a>
          </div>
        </div>
        <div className="about-hero-band">
          <figure className="about-frame about-hero-photo">
            <div className="about-parallax" data-parallax="0.09">
              <img {...photoSources(left)} sizes="(max-width: 640px) 60vw, 30vw" alt={left.alt} style={{ objectPosition: left.objectPosition }} />
            </div>
          </figure>
          <figure className="about-frame about-hero-photo about-hero-photo-main">
            <div className="about-parallax" data-parallax="0.05">
              <img {...photoSources(main)} sizes="(max-width: 640px) 110vw, 56vw" alt={main.alt} style={{ objectPosition: main.objectPosition }} fetchPriority="high" />
            </div>
          </figure>
          <figure className="about-frame about-hero-photo">
            <div className="about-parallax" data-parallax="0.09">
              <img {...photoSources(right)} sizes="(max-width: 640px) 60vw, 30vw" alt={right.alt} style={{ objectPosition: right.objectPosition }} />
            </div>
          </figure>
          <button type="button" className="about-reel" onClick={() => setPlaying(true)} aria-label="Play showreel" aria-haspopup="dialog">
            <svg className="about-reel-letters" viewBox="0 0 120 120" aria-hidden="true">
              <defs><path id="about-reel-path" d="M60 60m-48 0a48 48 0 1 1 96 0a48 48 0 1 1-96 0" /></defs>
              <text id="about-reel-text"><textPath href="#about-reel-path" startOffset="5%">PLAY SHOWREEL</textPath></text>
              <use href="#about-reel-text" transform="rotate(180 60 60)" />
              <circle cx="8" cy="60" r="2.3" /><circle cx="112" cy="60" r="2.3" />
            </svg>
            <span className="about-reel-disc" aria-hidden="true">
              <svg viewBox="0 0 20 20" fill="currentColor"><path d="M5 3.4q0-1.8 1.55-.96l12 6.5q1.53.94 0 1.94l-12 6.7Q5 18.5 5 16.7Z" /></svg>
            </span>
          </button>
        </div>
        <div className="about-hero-foot">
          <span className="about-hero-folio">12+ years of experience <i aria-hidden="true" /> 3 offices</span>
          <a href="#about" className="scroll-hint">
            <span><Arrow angle={90} /></span><Roll>Scroll to explore</Roll>
          </a>
        </div>
      </div>
      {playing && (
        <Dialog label="Showreel" className="media-dialog" close={() => setPlaying(false)}>
          <video
            autoPlay muted controls playsInline poster="/media/cover.webp" width="1280" height="720"
            aria-label="Technology Brainz showreel: a silent montage of branding, web design, e-commerce, development, marketing and AI automation"
          >
            <source src="/media/agency-reel.mp4" type="video/mp4" />
            <source src="/media/agency-reel.webm" type="video/webm" />
          </video>
        </Dialog>
      )}
    </section>
  )
}

function StatValue({ amount, suffix }: { amount: number; suffix: string }) {
  return (
    <p className="about-stat-value">
      <span className="sr-only">{amount}{suffix}</span>
      <span aria-hidden="true"><StatCount amount={amount} />{suffix && <span className="about-stat-suffix">{suffix}</span>}</span>
    </p>
  )
}

function StatCard({ index }: { index: number }) {
  const { amount, suffix, label, note } = aboutStats[index]
  return (
    <div className="about-stat" data-step={index} style={{ '--step': index } as CSSProperties}>
      <p className="about-stat-label">{label}</p>
      <div>
        <StatValue amount={amount} suffix={suffix} />
        <p className="about-stat-note"><Keep>{note}</Keep></p>
      </div>
    </div>
  )
}

export function AboutWho() {
  const photo = stock('7495111')

  return (
    <section id="about" className="about-who" tabIndex={-1} aria-labelledby="about-who-heading">
      <div className="site-width about-wrap">
        <div className="about-grid about-head">
          <ChapterLabel index="01">Who we are</ChapterLabel>
          <WordText
            id="about-who-heading"
            className="about-title"
            text="We create digital ideas that help brands stand out and grow online."
            highlight="grow online."
          />
          <p className="about-copy" data-reveal="rise">
            Our team focuses on clean design, smooth performance, and smart digital strategy so every project looks great, works perfectly, and helps your brand reach the right audience.
          </p>
        </div>
        <div className="about-grid about-stairs" data-about-scene="stairs">
          <div className="about-column">
            <StatCard index={0} />
            <div className="about-who-more" data-reveal="rise">
              <p className="about-copy">
                <Keep>We create custom website design, e-commerce solutions, SEO services, social media marketing, and online marketing strategies that support real business growth.</Keep>
              </p>
              <a href="/services" className="about-text-link"><Roll>See our services</Roll><Arrow angle={-45} /></a>
            </div>
          </div>
          <StatCard index={1} />
          <StatCard index={2} />
          <div className="about-column">
            <figure className="about-frame about-who-photo" data-reveal="image">
              <div className="about-parallax" data-parallax="0.08">
                <img
                  {...photoSources(photo)} sizes="(max-width: 960px) 90vw, 30vw"
                  alt={photo.alt} loading="lazy" decoding="async" style={{ objectPosition: photo.objectPosition }}
                />
              </div>
            </figure>
            <div className="about-stat about-stat-review" data-reveal="card">
              <StatValue amount={reviewStat.amount} suffix={reviewStat.suffix} />
              <p className="about-stat-label">{reviewStat.label}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function RoleTile({ role }: { role: (typeof specialistRoles)[number] }) {
  const photo = stock(role.image)
  return (
    <a href={role.href} className="about-tile about-tile-photo">
      <span className="about-parallax" data-parallax="0.05">
        <img
          {...photoSources(photo)} sizes="(max-width: 767px) 60vw, 30vw"
          alt={photo.alt} loading="lazy" decoding="async" style={{ objectPosition: photo.objectPosition }}
        />
      </span>
      <span className="about-tile-arrow" aria-hidden="true"><Arrow angle={-45} /></span>
      <span className="about-tile-title"><Keep>{role.title}</Keep></span>
      <span className="about-tile-note">{role.focus}</span>
    </a>
  )
}

function FactTile({ fact, tone }: { fact: (typeof teamFacts)['people']; tone: 'blue' | 'yellow' }) {
  return (
    <div className="about-tile about-tile-fact" data-tone={tone}>
      <Burst />
      <h3 className="about-tile-title">{fact.label}</h3>
      <div>
        <p className="about-tile-figure">
          <span className="sr-only">{fact.amount}{fact.suffix}</span>
          <span aria-hidden="true"><StatCount amount={fact.amount} /><b>{fact.suffix}</b></span>
        </p>
        <p className="about-tile-note">{fact.note}</p>
      </div>
    </div>
  )
}

/* Everything mirrors around the centre line: heading, four equal photographs, then two photographs
   held between the blue and yellow tiles, and the four departments on the same columns. */
export function AboutTeam() {
  const tiles = [
    ...specialistRoles.slice(0, 4).map(role => <RoleTile key={role.title} role={role} />),
    <FactTile key="people" fact={teamFacts.people} tone="blue" />,
    ...specialistRoles.slice(4).map(role => <RoleTile key={role.title} role={role} />),
    <FactTile key="offices" fact={teamFacts.offices} tone="yellow" />,
  ]

  return (
    <section id="team" className="about-team" tabIndex={-1} aria-labelledby="team-heading">
      <div className="site-width">
        <div className="about-team-head">
          <ChapterLabel index="03">Our team</ChapterLabel>
          <WordText
            id="team-heading"
            className="about-title"
            text="Meet the skilled team behind every digital success."
            highlight="digital success."
          />
          <p className="about-copy" data-reveal="rise">
            Strategists, designers, developers and marketers who plan, build and grow brands online.
          </p>
        </div>
        <ul className="about-team-grid" role="list">
          {/* Inner columns first, then the outer pair. */}
          {tiles.map((tile, i) => <li key={tile.key} data-reveal="card" style={delay([1, 0, 0, 1][i % 4])}>{tile}</li>)}
        </ul>
        <ul className="about-team-grid about-departments" role="list" aria-label="Our departments">
          {teamDepartments.map((team, i) => (
            <li key={team.title} data-reveal="rise" style={delay(i)}><strong>{team.title}</strong><span>{team.role}</span></li>
          ))}
        </ul>
        <div className="about-team-cta" data-reveal="rise">
          <Action href="#contact" tone="blue">Start a project</Action>
        </div>
      </div>
    </section>
  )
}

export function AboutBrands() {
  const [viewing, setViewing] = useState<number | null>(null)

  return (
    <section id="brands" className="about-brands" tabIndex={-1} aria-labelledby="brands-heading">
      <div className="site-width about-wrap">
        <div className="about-brand-head">
          <div>
            <ChapterLabel index="05">Selected brands</ChapterLabel>
            <WordText id="brands-heading" className="about-title" text="Brands in our work." highlight="our work." />
          </div>
          <p className="about-copy" data-reveal="rise">
            Websites, identities and campaigns from our portfolio. Open a card to see the artwork.
          </p>
        </div>
        <ul className="about-brand-grid" role="list">
          {brands.map((brand, i) => (
            <li key={brand.preview} data-reveal="card" style={delay(i % 3)}>
              <button type="button" className="about-brand" aria-haspopup="dialog" onClick={() => setViewing(i)}>
                <img className="about-brand-art" src={`/images/work/${brand.preview}-760.webp`} alt="" loading="lazy" decoding="async" />
                <span className="about-brand-name"><span className="sr-only">View artwork: </span>{brand.title}</span>
                <img className={`about-brand-mark about-brand-${brand.preview}`} src={`/images/brands/${brand.mark}`} width={brand.width} height={brand.height} alt="" loading="lazy" />
                <span className="about-brand-note">{brandNotes[brand.preview]}</span>
                <span className="about-brand-arrow" aria-hidden="true"><Arrow angle={-45} /></span>
              </button>
            </li>
          ))}
          <li data-reveal="card" style={delay(2)}>
            <a href="/contact" className="about-brand about-brand-next">
              <span className="about-brand-name">Your brand next?</span>
              <Burst />
              <span className="about-brand-note">Tell us what you&apos;re building.<Arrow angle={-45} /></span>
            </a>
          </li>
        </ul>
      </div>
      {viewing !== null && <Gallery items={brands} initial={viewing} kind="brand" close={() => setViewing(null)} />}
    </section>
  )
}
