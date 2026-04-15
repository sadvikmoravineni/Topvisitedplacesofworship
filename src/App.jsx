import { useEffect, useRef, useState } from 'react'
import { Link, Navigate, Route, Routes, useParams } from 'react-router-dom'
import './App.css'
import { faithFilters, getPlaceById, routeMoments, worshipPlaces } from './data/places'

function Reveal({
  as: Tag = 'div',
  className = '',
  delay = 0,
  children,
  style,
  ...props
}) {
  const ref = useRef(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const node = ref.current

    if (!node) {
      return undefined
    }

    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')

    if (mediaQuery.matches) {
      setIsVisible(true)
      return undefined
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.unobserve(entry.target)
        }
      },
      { threshold: 0.2, rootMargin: '0px 0px -10% 0px' },
    )

    observer.observe(node)

    return () => observer.disconnect()
  }, [])

  const revealClassName = [className, 'reveal', isVisible ? 'revealed' : '']
    .filter(Boolean)
    .join(' ')

  return (
    <Tag
      ref={ref}
      className={revealClassName}
      style={{ '--reveal-delay': `${delay}ms`, ...style }}
      {...props}
    >
      {children}
    </Tag>
  )
}

function HomePage() {
  const [activeFaith, setActiveFaith] = useState('All')
  const [visitorCount, setVisitorCount] = useState(null)
  const [counterStatus, setCounterStatus] = useState('loading')

  useEffect(() => {
    let isActive = true
    const namespace = 'top-places-of-worship-in-india'
    const key = 'homepage-visits'
    const sessionKey = `${namespace}-${key}-session`
    const shouldIncrement = !window.sessionStorage.getItem(sessionKey)
    const endpoint = shouldIncrement
      ? `https://api.countapi.xyz/hit/${namespace}/${key}`
      : `https://api.countapi.xyz/get/${namespace}/${key}`

    async function loadVisitorCount() {
      try {
        const response = await fetch(endpoint)

        if (!response.ok) {
          throw new Error('Counter request failed')
        }

        const data = await response.json()

        if (!isActive) {
          return
        }

        if (shouldIncrement) {
          window.sessionStorage.setItem(sessionKey, 'counted')
        }

        setVisitorCount(data.value)
        setCounterStatus('ready')
      } catch {
        if (!isActive) {
          return
        }

        setCounterStatus('unavailable')
      }
    }

    loadVisitorCount()

    return () => {
      isActive = false
    }
  }, [])

  const visiblePlaces =
    activeFaith === 'All'
      ? worshipPlaces
      : worshipPlaces.filter((place) => place.faith === activeFaith)

  const spotlight = visiblePlaces[0] ?? worshipPlaces[0]

  return (
    <main className="page-shell">
      <Reveal as="header" className="page-header" delay={40}>
        <div className="header-copy">
          <p className="page-kicker">Sacred journeys across India</p>
          <h1 className="page-title">Most visited places of worship in India</h1>
        </div>
        <div className="visitor-card" aria-live="polite">
          <span className="visitor-label">Website visitors</span>
          <strong className="visitor-value">
            {counterStatus === 'ready'
              ? visitorCount.toLocaleString('en-IN')
              : counterStatus === 'loading'
                ? '...'
                : 'N/A'}
          </strong>
        </div>
      </Reveal>

      <section className="hero-panel">
        <Reveal className="hero-copy depth-panel" delay={80}>
          <div className="panel-glow panel-glow-one" />
          <div className="panel-glow panel-glow-two" />
          <p className="eyebrow">Majestic spiritual destinations</p>
          <h2 className="hero-heading">Explore India&apos;s sacred landmarks through a dramatic visual journey.</h2>
          <p className="hero-text">
            Explore India&apos;s best-known pilgrimage destinations through rich visuals,
            layered depth, visitor-led highlights, seasonal cues, and a dynamic faith filter.
          </p>
          <div className="hero-actions">
            <a href="#destinations" className="primary-link">
              Explore destinations
            </a>
            <a href="#routes" className="secondary-link">
              View pilgrim routes
            </a>
          </div>
        </Reveal>

        <Reveal as="article" className="spotlight-card depth-panel" delay={180}>
          <div className="spotlight-image-wrap">
            <img src={spotlight.image} alt={spotlight.name} className="spotlight-image" />
          </div>
          <div className="spotlight-body">
            <p className="mini-label">Current spotlight</p>
            <h2>{spotlight.name}</h2>
            <p>{spotlight.location}</p>
            <div className="spotlight-stats">
              <div>
                <span className="stat-value">{spotlight.annualVisitors}</span>
                <span className="stat-label">estimated yearly visitors</span>
              </div>
              <div>
                <span className="stat-value">{spotlight.faith}</span>
                <span className="stat-label">spiritual tradition</span>
              </div>
            </div>
            <p className="spotlight-note">{spotlight.description}</p>
          </div>
        </Reveal>
      </section>

      <Reveal
        as="section"
        className="insight-strip depth-panel"
        delay={120}
        aria-label="Site highlights"
      >
        <div>
          <span className="strip-number">7</span>
          <span className="strip-label">major pilgrimage destinations</span>
        </div>
        <div>
          <span className="strip-number">4</span>
          <span className="strip-label">faith traditions represented</span>
        </div>
        <div>
          <span className="strip-number">In-page</span>
          <span className="strip-label">seamless destination stories and travel details</span>
        </div>
      </Reveal>

      <Reveal as="section" className="filter-section depth-panel" id="destinations" delay={100}>
        <div className="section-heading">
          <p className="eyebrow">Dynamic browsing</p>
          <h2>Browse by faith tradition</h2>
        </div>
        <div className="filter-chips" role="tablist" aria-label="Filter worship places by faith">
          {faithFilters.map((faith) => (
            <button
              key={faith}
              type="button"
              className={faith === activeFaith ? 'chip active' : 'chip'}
              onClick={() => setActiveFaith(faith)}
            >
              {faith}
            </button>
          ))}
        </div>
      </Reveal>

      <section className="destinations-grid">
        {visiblePlaces.map((place, index) => (
          <Reveal
            as={Link}
            className="place-card"
            key={place.id}
            delay={index * 90}
            to={`/place/${place.id}`}
          >
            <span className="place-depth-shadow" />
            <span className="place-aura" />
            <img src={place.image} alt={place.name} className="place-image" />
            <div className="place-overlay" />
            <div className="place-content">
              <div className="place-topline">
                <span>{place.faith}</span>
                <span>{place.annualVisitors}</span>
              </div>
              <h3>{place.name}</h3>
              <p className="place-location">{place.location}</p>
              <p className="place-description">{place.description}</p>
              <div className="place-meta">
                <div>
                  <span className="meta-label">Atmosphere</span>
                  <span className="meta-value">{place.vibe}</span>
                </div>
                <div>
                  <span className="meta-label">Open detail</span>
                  <span className="meta-value">View destination story</span>
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </section>

      <Reveal as="section" className="route-section depth-panel" id="routes" delay={100}>
        <div className="section-heading route-copy">
          <p className="eyebrow">Suggested journeys</p>
          <h2>Route ideas for a more majestic pilgrimage-inspired journey</h2>
          <p>
            Each destination card now opens its full story in the same flow, while the landing
            page leans into richer depth, warmer light, and a more ceremonial visual rhythm.
          </p>
        </div>
        <div className="route-list">
          {routeMoments.map((route, index) => (
            <Reveal
              as="article"
              className="route-card"
              key={route.title}
              delay={index * 110 + 120}
            >
              <p className="mini-label">{route.title}</p>
              <p>{route.text}</p>
            </Reveal>
          ))}
        </div>
      </Reveal>
    </main>
  )
}

function PlaceDetailPage() {
  const { id } = useParams()
  const place = getPlaceById(id)

  if (!place) {
    return <Navigate to="/" replace />
  }

  return (
    <main className="detail-shell">
      <section className="detail-hero depth-panel">
        <div className="detail-hero-image">
          <img src={place.image} alt={place.name} className="detail-image" />
        </div>
        <div className="detail-hero-copy">
          <p className="eyebrow">{place.faith} destination</p>
          <h1 className="detail-title">{place.name}</h1>
          <p className="detail-location">{place.location}</p>
          <p className="detail-description">{place.description}</p>
          <div className="detail-actions">
            <Link to="/" className="primary-link">
              Back to homepage
            </Link>
            <span className="detail-pill">{place.vibe}</span>
          </div>
        </div>
      </section>

      <section className="detail-grid">
        <article className="detail-card depth-panel">
          <p className="mini-label">Why it matters</p>
          <p className="detail-copy">{place.significance}</p>
        </article>

        <article className="detail-card depth-panel">
          <p className="mini-label">Visitor snapshot</p>
          <div className="detail-stats">
            <div>
              <span className="stat-value">{place.annualVisitors}</span>
              <span className="stat-label">estimated yearly visitors</span>
            </div>
            <div>
              <span className="stat-value">{place.timing}</span>
              <span className="stat-label">suggested season</span>
            </div>
          </div>
        </article>

        <article className="detail-card depth-panel">
          <p className="mini-label">Highlights</p>
          <ul className="detail-list">
            {place.highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>

        <article className="detail-card depth-panel">
          <p className="mini-label">Travel notes</p>
          <ul className="detail-list">
            {place.travelNotes.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>
      </section>
    </main>
  )
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/place/:id" element={<PlaceDetailPage />} />
    </Routes>
  )
}

export default App
