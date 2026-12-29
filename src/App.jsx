import { useEffect, useState } from 'react'
import './App.css'

function Icon({ name, size = 20 }) {
  const paths = {
    arrow: <path d="M5 12h14M13 6l6 6-6 6"/>,
    chevron: <path d="m9 18 6-6-6-6"/>,
    menu: <path d="M3 7h18M3 12h18M3 17h18"/>,
    close: <path d="M5 5l14 14M19 5 5 19"/>,
    phone: <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.9.33 1.78.63 2.63a2 2 0 0 1-.45 2.11L8.01 9.73a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.85.3 1.73.51 2.63.63A2 2 0 0 1 22 16.92z"/>,
    mail: <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></>,
    pin: <><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0z"/><circle cx="12" cy="10" r="2.5"/></>,
    clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
  }
  return <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>
}

function getRoute() {
  const hash = window.location.hash.slice(1) || '/'
  if (hash.startsWith('/product/')) return { page: 'product', id: hash.replace('/product/', '') }
  if (hash === '/about') return { page: 'about' }
  if (hash === '/contact') return { page: 'contact' }
  return { page: 'home' }
}

function Header({ brand, navigate }) {
  const [open, setOpen] = useState(false)
  const go = (path) => { navigate(path); setOpen(false) }
  return (
    <header className="header">
      <button className="brand" onClick={() => go('/')}>
        <img src={brand.logo} alt="" />
        <span><strong>{brand.name}</strong><small>{brand.subname}</small></span>
      </button>
      <nav className={open ? 'nav open' : 'nav'} aria-label="Main navigation">
        <button onClick={() => go('/')}>Home</button>
        <button onClick={() => go('/#collection')}>Collection</button>
        <button onClick={() => go('/about')}>About</button>
        <button onClick={() => go('/contact')}>Contact</button>
      </nav>
      <div className="header-end">
        <span>24/7 Studio</span>
        <button className="menu-button" onClick={() => setOpen(!open)} aria-label="Toggle menu"><Icon name={open ? 'close' : 'menu'} /></button>
      </div>
    </header>
  )
}

function Footer({ data, navigate }) {
  const { brand } = data
  return (
    <footer className="footer">
      <div className="footer-main">
        <div className="footer-mark"><img src={brand.logo} alt={brand.name}/><p>{brand.tagline}</p></div>
        <div><h4>Discover</h4><button onClick={() => navigate('/')}>Home</button><button onClick={() => navigate('/#collection')}>Collection</button><button onClick={() => navigate('/about')}>Our story</button><button onClick={() => navigate('/contact')}>Contact</button></div>
        <div><h4>Visit</h4><a href={`tel:${brand.phoneLink}`}>{brand.phone}</a>{brand.secondaryPhone && <a href={`tel:${brand.secondaryPhoneLink}`}>{brand.secondaryPhone}</a>}<span>{brand.availability}</span>{brand.gstin && <span>GSTIN: {brand.gstin}</span>}</div>
        <div className="footer-note"><p>Considered pieces for<br/>beautiful everyday spaces.</p><a href={brand.whatsapp} target="_blank" rel="noreferrer">WhatsApp <Icon name="arrow" size={16}/></a></div>
      </div>
      <div className="footer-bottom"><span>© 2026 {brand.name} {brand.subname}</span><span>All rights reserved</span></div>
    </footer>
  )
}

function Home({ data, navigate }) {
  const [category, setCategory] = useState('All')
  const visible = category === 'All' ? data.products : data.products.filter(p => p.category === category)
  useEffect(() => {
    if (window.location.hash.includes('collection')) setTimeout(() => document.getElementById('collection')?.scrollIntoView({ behavior: 'smooth' }), 80)
  }, [])
  return (
    <main>
      <section className="hero">
        <div className="hero-copy" data-reveal="left">
          <p className="eyebrow"><span/> {data.home.eyebrow}</p>
          <h1>{data.home.title}<br/><em>{data.home.italicTitle}</em></h1>
          <p className="hero-description">{data.home.description}</p>
          <div className="hero-actions">
            <button className="button-dark" onClick={() => navigate('/#collection')}>{data.home.primaryButton}<Icon name="arrow"/></button>
            <button className="button-link" onClick={() => navigate('/about')}>{data.home.secondaryButton}<Icon name="chevron" size={16}/></button>
          </div>
        </div>
        <div className="hero-visual" data-reveal="right">
          <div className="hero-frame"><img src={data.home.heroImage} alt={`${data.products[0].name} ${data.products[0].subtitle}`}/></div>
          <div className="hero-inset"><img src={data.home.heroDetailImage} alt="Handcrafted wooden detail"/></div>
          <div className="edition"><span>CRAFT</span><strong>01</strong><span>EDGE</span></div>
        </div>
      </section>

      <section className="manifesto" data-reveal>
        <p>Designed for a life well lived</p>
        <h2>Natural materials.<br/><em>Exceptional hands.</em></h2>
        <div className="manifesto-items"><span><b>01</b> Bespoke thinking</span><span><b>02</b> Honest materials</span><span><b>03</b> Enduring finish</span></div>
      </section>

      <section className="collection" id="collection">
        <div className="section-head">
          <div><p className="eyebrow">Made to be found</p><h2>Our collection</h2><p className="collection-intro">Hand-finished favorites for serving, sharing and styling.</p></div>
          <div className="collection-controls">
            <div className="filters" aria-label="Filter products by category">{data.categories.map(c => <button className={category === c ? 'active' : ''} aria-pressed={category === c} onClick={() => setCategory(c)} key={c}>{c}</button>)}</div>
          </div>
        </div>
        <div className="product-grid" role="region" aria-label="Product collection">
          {visible.map((product, index) => (
            <article className="product-card" key={product.id} aria-label={`${product.name}, ${product.subtitle}`} aria-roledescription="slide" data-reveal={index % 2 === 0 ? 'left' : 'right'} style={{ '--reveal-delay': `${(index % 3) * 90}ms` }}>
              <button className="product-image" onClick={() => navigate(`/product/${product.id}`)}>
                <img src={product.image} alt={`${product.name} ${product.subtitle}`} loading="lazy" decoding="async"/>
                {index === 0 && <span className="product-number">{String(data.products.findIndex(item => item.id === product.id) + 1).padStart(2, '0')} / {String(data.products.length).padStart(2, '0')}</span>}
                <span className="product-view">View piece <Icon name="arrow" size={17}/></span>
              </button>
              <div className="product-meta"><div><span>{product.category}</span><button onClick={() => navigate(`/product/${product.id}`)}>{product.name}<small>{product.subtitle}</small></button></div><p>{product.material}</p></div>
            </article>
          ))}
        </div>
      </section>

      <section className="story-feature">
        <div className="story-image" data-reveal="left"><img src={data.story.image} alt="Hand-finished wooden serving tray set"/></div>
        <div className="story-copy" data-reveal="right"><p className="eyebrow">{data.story.eyebrow}</p><h2>{data.story.title}<br/><em>{data.story.italicTitle}</em></h2><p>{data.story.description}</p><button className="button-light" onClick={() => navigate('/about')}>Discover our story <Icon name="arrow"/></button></div>
      </section>

      <section className="contact-banner" data-reveal>
        <p className="eyebrow">Made for your space</p>
        <h2>Have a piece in mind?</h2>
        <button className="button-dark" onClick={() => navigate('/contact')}>Begin a conversation <Icon name="arrow"/></button>
      </section>
    </main>
  )
}

function About({ navigate }) {
  return (
    <main className="inner-page">
      <section className="page-title" data-reveal><p className="eyebrow">Our story</p><h1>Objects of purpose.<br/><em>Made with feeling.</em></h1></section>
      <section className="about-layout">
        <div className="about-image" data-reveal="left"><img src="/assets/blue-meadow-tea-tray.png" alt="Blue floral wooden serving tray"/></div>
        <div className="about-copy" data-reveal="right"><p className="eyebrow">The studio</p><h2>Little things, made special.</h2><p>Craft Edge pairs the warmth of natural wood with the color and character of hand-painted florals. From serving boards and trays to thoughtful home accents, each design brings a personal touch to everyday rituals.</p><p>Choose a piece for your own table, or give someone a small reminder that the details matter.</p><div className="about-stat"><div><strong>Botanical</strong><span>Inspired by nature</span></div><div><strong>Hand-finished</strong><span>Every detail considered</span></div><div><strong>Everyday</strong><span>Made to be enjoyed</span></div></div><button className="button-dark" onClick={() => navigate('/contact')}>Work with us <Icon name="arrow"/></button></div>
      </section>
    </main>
  )
}

function Contact({ brand }) {
  const coordinates = brand.location
  const hasCoordinates = Number.isFinite(coordinates?.latitude) && Number.isFinite(coordinates?.longitude)
  const mapUrl = hasCoordinates
    ? `https://www.google.com/maps/search/?api=1&query=${coordinates.latitude},${coordinates.longitude}`
    : null
  return (
    <main className="inner-page">
      <section className="page-title contact-title" data-reveal><p className="eyebrow">Studio enquiries</p><h1>Let’s make<br/><em>something lasting.</em></h1></section>
      <section className="contact-layout">
        <div className="contact-details" data-reveal><p className="eyebrow">Contact</p><h2>Begin a conversation.</h2><div className="contact-row"><Icon name="phone"/><div><span>Telephone</span><a href={`tel:${brand.phoneLink}`}>{brand.phone}</a>{brand.secondaryPhone && <a href={`tel:${brand.secondaryPhoneLink}`}>{brand.secondaryPhone}</a>}</div></div>{brand.gstin && <div className="contact-row"><Icon name="mail"/><div><span>GSTIN</span><p>{brand.gstin}</p></div></div>}<div className="contact-row"><Icon name="pin"/><div><span>Address</span><p>{brand.address}</p></div></div><div className="contact-row"><Icon name="clock"/><div><span>Availability</span><p>{brand.availability}</p></div></div><a className="button-dark contact-whatsapp" href={brand.whatsapp} target="_blank" rel="noreferrer">Chat on WhatsApp <Icon name="arrow"/></a></div>
      </section>
      <section className="map-section" data-reveal>
        <div className="map-art" aria-hidden="true"><span className="map-route map-route-one"/><span className="map-route map-route-two"/><span className="map-orbit"><Icon name="pin" size={24}/></span></div>
        <div className="map-card"><p className="eyebrow">Find the studio</p><h2>Come by<br/><em>when you’re nearby.</em></h2><p>{hasCoordinates ? `${coordinates.latitude}, ${coordinates.longitude}` : 'Studio coordinates will be added soon.'}</p>{mapUrl && <a className="button-dark" href={mapUrl} target="_blank" rel="noreferrer">Open in Maps <Icon name="arrow"/></a>}</div>
      </section>
    </main>
  )
}

function ProductDetail({ id, data, navigate }) {
  const product = data.products.find(p => p.id === id) || data.products[0]
  const whatsapp = `${data.brand.whatsapp}?text=${encodeURIComponent(`Hello, I am interested in ${product.name} — ${product.subtitle}. Please share details and availability.`)}`
  return (
    <main className="inner-page">
      <section className="breadcrumbs"><button onClick={() => navigate('/')}>Home</button><Icon name="chevron" size={14}/><button onClick={() => navigate('/#collection')}>Collection</button><Icon name="chevron" size={14}/><span>{product.name}</span></section>
      <section className="product-detail">
        <div className="detail-image" data-reveal="left"><img src={product.image} alt={`${product.name} ${product.subtitle}`}/></div>
        <div className="detail-copy" data-reveal="right"><p className="eyebrow">{product.category}</p><h1>{product.name}<br/><em>{product.subtitle}</em></h1><p className="detail-intro">{product.description}</p><dl><div><dt>Material</dt><dd>{product.material}</dd></div><div><dt>Food Safety</dt><dd>Safe for serving and cutting food</dd></div><div><dt>Finish</dt><dd>{product.finish}</dd></div><div><dt>Order</dt><dd>Made to requirement</dd></div></dl><a className="button-dark" href={whatsapp} target="_blank" rel="noreferrer">Enquire on WhatsApp <Icon name="arrow"/></a><button className="button-link" onClick={() => navigate('/#collection')}>Return to collection <Icon name="chevron" size={16}/></button></div>
      </section>
    </main>
  )
}

export default function App() {
  const [data, setData] = useState(null)
  const [loadError, setLoadError] = useState(false)
  const [route, setRoute] = useState(getRoute())
  useEffect(() => {
    fetch('/site.json')
      .then((response) => {
        if (!response.ok) throw new Error(`Failed to load site data (${response.status})`)
        return response.json()
      })
      .then(setData)
      .catch((error) => {
        console.error(error)
        setLoadError(true)
      })
  }, [])
  useEffect(() => {
    const change = () => setRoute(getRoute())
    window.addEventListener('hashchange', change)
    return () => window.removeEventListener('hashchange', change)
  }, [])
  useEffect(() => {
    const observer = 'IntersectionObserver' in window
      ? new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible')
              observer.unobserve(entry.target)
            }
          })
        }, { threshold: 0.12, rootMargin: '0px 0px -36px 0px' })
      : null
    const observeElements = (node) => {
      if (node.nodeType !== Node.ELEMENT_NODE) return
      const elements = []
      if (node.matches('[data-reveal]')) elements.push(node)
      elements.push(...node.querySelectorAll('[data-reveal]'))
      elements.forEach((element) => {
        if (observer) observer.observe(element)
        else element.classList.add('is-visible')
      })
    }
    observeElements(document.getElementById('root'))
    const mutations = new MutationObserver((records) => {
      records.forEach((record) => record.addedNodes.forEach(observeElements))
    })
    mutations.observe(document.getElementById('root'), { childList: true, subtree: true })
    return () => {
      observer?.disconnect()
      mutations.disconnect()
    }
  }, [route.page, data])
  const navigate = (path) => {
    window.location.hash = path
    setRoute(getRoute())
    if (path === '/#collection') {
      setTimeout(() => document.getElementById('collection')?.scrollIntoView({ behavior: 'smooth' }), 80)
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }
  if (loadError) return <div className="loading">Unable to load the website</div>
  if (!data) return <div className="loading">{data?.brand?.name || 'CHOTHU PAINTER'}</div>
  return <div className="site-shell"><Header brand={data.brand} navigate={navigate}/>{route.page === 'home' && <Home data={data} navigate={navigate}/>}{route.page === 'about' && <About navigate={navigate}/>}{route.page === 'contact' && <Contact brand={data.brand}/>}{route.page === 'product' && <ProductDetail id={route.id} data={data} navigate={navigate}/>}<Footer data={data} navigate={navigate}/></div>
}
