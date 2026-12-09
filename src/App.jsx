import React, { useEffect, useState } from 'react'
import wholeWithHuskImg from './images/Whole Mature Coconut - With Husk.jpeg'
import wholeDehuskedImg from './images/Whole Mature Coconut-Dehusked.jpeg'
import maraChekkuOilImg from './images/Mara Chekku Coconut Oil.jpeg'
import machineOilImg from './images/Machine-Extracted Coconut Oil.jpeg'
import oilCakeImg from './images/Coconut Oil Cake (Punnakku).jpeg'
import saplingsImg from './images/Coconut Saplings.jpeg'
import edibleCopraImg from './images/Packaged Edible Copra.jpeg'
import huskImg from './images/Coconut Husk.jpeg'
import shellImg from './images/Coconut Shell.jpeg'

function HomeIcon({ name, className = 'kas-icon' }) {
    const props = {
        className,
        viewBox: '0 0 24 24',
        fill: 'none',
        stroke: 'currentColor',
        strokeWidth: '1.85',
        strokeLinecap: 'round',
        strokeLinejoin: 'round',
        'aria-hidden': 'true',
    }

    switch (name) {
        case 'pin':
            return (
                <svg {...props}>
                    <path d="M12 21s-6-5.4-6-10.5a6 6 0 1 1 12 0C18 15.6 12 21 12 21Z" />
                    <circle cx="12" cy="10.5" r="2.2" />
                </svg>
            )
        case 'leaf':
            return (
                <svg {...props}>
                    <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.5 19 2c1 2 2 4.2 2 8 0 5.5-4.8 10-10 10Z" />
                    <path d="M2 21c0-3 1.9-5.4 5.1-6C9.5 14.5 12 13 13 12" />
                </svg>
            )
        case 'bag':
            return (
                <svg {...props}>
                    <path d="M6 7h12l1 13H5L6 7Z" />
                    <path d="M9 7a3 3 0 0 1 6 0" />
                </svg>
            )
        case 'layers':
            return (
                <svg {...props}>
                    <path d="m12 3 9 4.5-9 4.5-9-4.5L12 3Z" />
                    <path d="m3 12 9 4.5 9-4.5" />
                    <path d="m3 16.5 9 4.5 9-4.5" />
                </svg>
            )
        case 'products':
            return (
                <svg {...props}>
                    <path d="M12 2.5C9.5 6.2 7 9.4 7 13a5 5 0 0 0 10 0c0-3.6-2.5-6.8-5-10.5Z" />
                    <path d="M10 14.5a2.5 2.5 0 0 0 2.5 2.5" />
                </svg>
            )
        case 'story':
            return (
                <svg {...props}>
                    <path d="M12 21V11" />
                    <path d="M12 13c0-4-3.5-7-8-7 0 4.5 3 7 8 7Z" />
                    <path d="M12 11c0-3.5 3-6 7.5-6 0 4-3 6-7.5 6Z" />
                </svg>
            )
        case 'process':
            return (
                <svg {...props}>
                    <path d="M12 3 4.5 6.2v5.3c0 5 3.2 9.4 7.5 10.5 4.3-1.1 7.5-5.5 7.5-10.5V6.2L12 3Z" />
                    <path d="m9 12.2 2 2 4.2-4.2" />
                </svg>
            )
        case 'check':
            return (
                <svg {...props}>
                    <circle cx="12" cy="12" r="9" />
                    <path d="m8.8 12.2 2.2 2.2 4.2-4.4" />
                </svg>
            )
        case 'phone':
            return (
                <svg {...props}>
                    <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.4 2.1L8.1 10a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.9.6 2.9.7A2 2 0 0 1 22 16.9Z" />
                </svg>
            )
        case 'mail':
            return (
                <svg {...props}>
                    <rect x="3" y="5" width="18" height="14" rx="2" />
                    <path d="m3 7 9 6 9-6" />
                </svg>
            )
        case 'instagram':
            return (
                <svg {...props}>
                    <rect x="3" y="3" width="18" height="18" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="17.5" cy="6.5" r=".8" fill="currentColor" stroke="none" />
                </svg>
            )
        case 'globe':
            return (
                <svg {...props}>
                    <circle cx="12" cy="12" r="9" />
                    <path d="M3 12h18" />
                    <path d="M12 3a14 14 0 0 1 0 18 14 14 0 0 1 0-18Z" />
                </svg>
            )
        case 'user':
            return (
                <svg {...props}>
                    <circle cx="12" cy="8.5" r="3.8" />
                    <path d="M5 20a7 7 0 0 1 14 0" />
                </svg>
            )
        case 'send':
            return (
                <svg {...props}>
                    <path d="M22 2 11 13" />
                    <path d="m22 2-7 20-4-9-9-4 20-7Z" />
                </svg>
            )
        default:
            return null
    }
}

const navigation = [
    { id: 'home', label: 'Home' },
    { id: 'products', label: 'Our Product' },
    { id: 'story', label: 'Our Story' },
    { id: 'process', label: 'Our Process' },
    { id: 'contact', label: 'Contact Us' },
]

const homeOverviews = [
    {
        id: 'products',
        number: '01',
        kicker: 'Our Product',
        title: 'One coconut. Many possibilities.',
        summary: 'From farm-fresh whole mature coconuts and Mara Chekku wood-pressed oil to edible copra, oil cake, saplings, husk, and shell — value from every part of the coconut.',
        highlights: ['9 Pure Coconut Products', 'Traditional & Clean Extraction'],
        cta: 'View Our Product',
    },
    {
        id: 'story',
        number: '02',
        kicker: 'Our Story',
        title: 'From a simple natural resource.',
        summary: 'Born with a vision to reduce post-harvest wastage and inconsistent quality, KAS Coconuts connects responsible farming with market trust and transparency.',
        highlights: ['Responsible Sourcing', 'Trust & Transparency'],
        cta: 'View Our Story',
    },
    {
        id: 'process',
        number: '03',
        kicker: 'Our Process',
        title: 'Quality in every single step.',
        summary: 'Every batch follows a careful 5-stage journey — sourcing mature coconuts, sorting, hygienic processing, quality inspection, and custom-tailored packaging.',
        highlights: ['5-Step Quality Workflow', 'Consistent Delivery'],
        cta: 'View Our Process',
    },
]

const products = [
    ['01', 'Whole Mature Coconut', 'With Husk', 'Naturally matured coconuts direct from our farm.', wholeWithHuskImg],
    ['02', 'Whole Mature Coconut', 'Dehusked', 'Husk removed, keeping the coconut intact and fresh.', wholeDehuskedImg],
    ['03', 'Mara Chekku Coconut Oil', 'Traditional Extraction', 'Traditionally wood-pressed for natural purity and richness.', maraChekkuOilImg],
    ['04', 'Machine-Extracted Coconut Oil', 'Clean & Versatile', 'Hygienically extracted to deliver pure, versatile coconut oil.', machineOilImg],
    ['05', 'Coconut Oil Cake', 'Punnakku', 'A nutrient-rich natural by-product ideal for agricultural use.', oilCakeImg],
    ['06', 'Coconut Saplings', 'Healthy Stock', 'Farm-raised saplings for sustainable coconut farming.', saplingsImg],
    ['07', 'Packaged Edible Copra', 'Carefully Dried', 'Carefully dried coconut kernels suitable for edible purposes.', edibleCopraImg],
    ['08', 'Coconut Husk', 'Natural Fibre', 'Useful for coir, horticulture and value-added applications.', huskImg],
    ['09', 'Coconut Shell', 'Eco-Friendly', 'Durable shells with multiple industrial and household uses.', shellImg],
]

const storyChapters = [
    ['01', 'The Beginning', 'The journey of KAS Coconuts begins with a vision to bring the goodness of coconuts to people through quality products and responsible practices.'],
    ['02', 'The Problem We Saw', 'Inconsistent quality, post-harvest wastage, traditional processing methods and limited market access often reduce the value of this natural resource.'],
    ['03', 'Our Approach', 'We bridge this gap through careful sourcing, quality selection, proper processing and reliable packaging, making better use of every part of the coconut.'],
    ['04', 'Our Mission', 'To deliver quality coconut products, create value from natural resources and build lasting relationships through trust and transparency.'],
]

const processSteps = [
    ['01', 'Sourcing the Best Coconuts', 'We source carefully selected coconuts from reliable farmers and suppliers, focusing on maturity and quality.', '/images/process-sourcing.jpg'],
    ['02', 'Sorting & Selection', 'Coconuts are inspected and sorted by size, maturity and intended purpose to ensure suitable product selection.', '/images/process-sorting.jpg'],
    ['03', 'Processing with Care', 'Coconuts are processed into mature coconuts, copra, coconut oil and other coconut-based products.', '/images/process-processing.jpg'],
    ['04', 'Quality Inspection', 'We maintain attention to handling, cleanliness and packaging requirements at every stage.', '/images/process-inspection.jpg'],
    ['05', 'Packaging & Delivery', 'Our products are packed according to customer and market requirements for safe, reliable delivery.', '/images/process-packaging.jpg'],
]

const validPageIds = new Set(navigation.map((item) => item.id))

function getInitialPage() {
    const hash = window.location.hash.replace('#', '')
    return validPageIds.has(hash) ? hash : 'home'
}

export default function App() {
    const [menuOpen, setMenuOpen] = useState(false)
    const [activePage, setActivePage] = useState(getInitialPage)
    const [scrolled, setScrolled] = useState(false)
    const [inquiry, setInquiry] = useState({
        name: '',
        contact: '',
        product: '',
        message: '',
    })
    const [inquirySent, setInquirySent] = useState(false)

    const handleInquirySubmit = (event) => {
        event.preventDefault()
        const selectedProduct = inquiry.product || 'Not specified'
        const subject = encodeURIComponent(
            inquiry.product ? `KAS Coconuts Inquiry: ${inquiry.product}` : 'KAS Coconuts Inquiry'
        )
        const body = encodeURIComponent(
            `Name: ${inquiry.name}\nPhone / Email: ${inquiry.contact}\nProduct Interest: ${selectedProduct}\n\nMessage:\n${inquiry.message}`
        )
        setInquirySent(true)
        window.location.href = `mailto:kascoconuts.official@gmail.com?subject=${subject}&body=${body}`
    }

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 10)
        onScroll()
        window.addEventListener('scroll', onScroll, { passive: true })
        return () => window.removeEventListener('scroll', onScroll)
    }, [])

    useEffect(() => {
        const onHashChange = () => {
            const hash = window.location.hash.replace('#', '')
            if (validPageIds.has(hash)) {
                setActivePage(hash)
                window.scrollTo({ top: 0, behavior: 'auto' })
            }
        }
        window.addEventListener('hashchange', onHashChange)
        return () => window.removeEventListener('hashchange', onHashChange)
    }, [])

    const navigateTo = (id) => {
        setActivePage(id)
        setMenuOpen(false)
        if (window.location.hash !== `#${id}`) {
            window.history.pushState(null, '', `#${id}`)
        }
        window.scrollTo({ top: 0, behavior: 'smooth' })
    }

    const scrollToOverview = () => {
        document.getElementById('home-overview')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }

    return (
        <main>
            <header className={activePage !== 'home' || scrolled || menuOpen ? 'kas-header kas-header-solid' : 'kas-header'}>
                <button className="kas-brand" onClick={() => navigateTo('home')} aria-label="KAS Coconuts home">
                    <img src="/kas-logo.png" alt="KAS Coconuts" />
                </button>

                <nav className="kas-desktop-nav" aria-label="Main navigation">
                    {navigation.map((item) => (
                        <button
                            key={item.id}
                            className={activePage === item.id ? 'active' : ''}
                            onClick={() => navigateTo(item.id)}
                        >{item.label}</button>
                    ))}
                </nav>

                <button
                    className={menuOpen ? 'kas-menu-toggle open' : 'kas-menu-toggle'}
                    onClick={() => setMenuOpen((open) => !open)}
                    aria-label="Toggle navigation"
                    aria-expanded={menuOpen}
                ><span /><span /></button>
            </header>

            <nav className={menuOpen ? 'kas-mobile-nav open' : 'kas-mobile-nav'} aria-label="Mobile navigation">
                <p>Navigation</p>
                {navigation.map((item, index) => (
                    <button
                        key={item.id}
                        className={activePage === item.id ? 'active' : ''}
                        onClick={() => navigateTo(item.id)}
                    >
                        <span className="kas-mobile-num">0{index + 1}</span>
                        <strong>{item.label}</strong>
                        <b>↗</b>
                    </button>
                ))}
            </nav>

            {activePage === 'home' && (
                <>
                    <section className="kas-section kas-home" id="home">
                        <div className="kas-home-photo"><img src="/images/hero-oil-v3.jpg" alt="Pure golden coconut oil, whole coconut, and split coconut with palm fronds" /></div>
                        <div className="kas-home-shade" />
                        <div className="kas-home-content">
                            <h1>Pure Goodness.<br /><em>Naturally Yours.</em></h1>
                            <p>One coconut. Endless possibilities. Quality coconut products shaped by responsible sourcing and careful processing.</p>
                            <span className="kas-home-rule" aria-hidden="true" />
                            <div className="kas-home-actions">
                                <button className="kas-primary" onClick={() => navigateTo('products')}>
                                    <HomeIcon name="bag" className="kas-btn-icon" />
                                    Explore Our Products
                                    <span className="kas-arrow">→</span>
                                </button>
                                <button className="kas-secondary" onClick={scrollToOverview}>
                                    <HomeIcon name="layers" className="kas-btn-icon" />
                                    Explore Overview
                                    <span className="kas-arrow">↓</span>
                                </button>
                            </div>
                            <p className="kas-home-location">
                                <HomeIcon name="pin" className="kas-loc-icon" />
                                <span>Rooted in Chengapalli, Tamil Nadu</span>
                                <i aria-hidden="true">·</i>
                                <HomeIcon name="leaf" className="kas-loc-icon leaf" />
                                <span>One Coconut. Endless Possibilities.</span>
                            </p>
                        </div>
                    </section>

                    <section className="kas-overview" id="home-overview">
                        <div className="kas-section-title">
                            <p><HomeIcon name="leaf" className="kas-kicker-icon" /> Overview</p>
                            <h2>Rooted in nature.<br /><em>Built on quality.</em></h2>
                        </div>

                        <div className="kas-overview-grid">
                            {homeOverviews.map((item) => (
                                <article className="kas-overview-card" key={item.id}>
                                    <div className="kas-overview-top">
                                        <div className="kas-overview-badge">
                                            <span className="kas-overview-icon">
                                                <HomeIcon name={item.id} />
                                            </span>
                                            <span className="kas-overview-num">{item.number}</span>
                                        </div>
                                        <span className="kas-overview-kicker">{item.kicker}</span>
                                    </div>
                                    <h3>{item.title}</h3>
                                    <p>{item.summary}</p>
                                    <div className="kas-overview-tags">
                                        {item.highlights.map((tag) => (
                                            <span key={tag}>
                                                <HomeIcon name="check" className="kas-tag-icon" />
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                    <button className="kas-overview-cta" onClick={() => navigateTo(item.id)}>
                                        {item.cta} <span>→</span>
                                    </button>
                                </article>
                            ))}
                        </div>
                    </section>
                </>
            )}

            {activePage === 'products' && (
                <section className="kas-section kas-products" id="products">
                    <div className="kas-section-title">
                        <p>Our Product</p>
                        <h2>One coconut.<br /><em>Many possibilities.</em></h2>
                    </div>

                    <div className="kas-product-grid">
                        {products.map(([num, name, short, description, image]) => (
                            <article key={name + short}>
                                <div className="kas-product-photo">
                                    <img src={image} alt={`${name} - ${short}`} loading="lazy" />
                                </div>
                                <div className="kas-product-body">
                                    <div className="kas-product-meta">
                                        <p>{short}</p>
                                        <span>{num}</span>
                                    </div>
                                    <h3>{name}</h3>
                                    <span className="kas-product-description">{description}</span>
                                </div>
                            </article>
                        ))}
                    </div>
                </section>
            )}

            {activePage === 'story' && (
                <section className="kas-section kas-story" id="story">
                    <div className="kas-story-media">
                        <img src="/images/story-farm.jpg" alt="Sunlit coconut plantation and harvested coconuts in Tamil Nadu" />
                        <div className="kas-story-caption">
                            <span>Chengapalli · Tamil Nadu</span>
                            <strong>Rooted in responsible coconut farming &amp; honest craft.</strong>
                        </div>
                    </div>

                    <div className="kas-story-content">
                        <div className="kas-story-header">
                            <p className="kas-story-kicker">Our Story</p>
                            <h2>From a simple<br /><em>natural resource.</em></h2>
                            <p className="kas-story-lead">
                                Rooted in Tamil Nadu’s coconut heartland, KAS Coconuts turns a timeless crop into pure, dependable products — honoring every part of the coconut from farm to customer.
                            </p>
                        </div>

                        <div className="kas-story-block">
                            {storyChapters.map(([num, title, text]) => (
                                <article key={num}>
                                    <div className="kas-story-card-head">
                                        <span>{title}</span>
                                        <b>{num}</b>
                                    </div>
                                    <p>{text}</p>
                                </article>
                            ))}
                        </div>

                        <div className="kas-mission-line">
                            <div>
                                <span>Our Promise</span>
                                <p>KAS Coconuts <b>—</b> One Coconut. Endless Possibilities.</p>
                            </div>
                            <button className="kas-story-next" onClick={() => navigateTo('process')}>
                                Explore Our Process <span>→</span>
                            </button>
                        </div>
                    </div>
                </section>
            )}

            {activePage === 'process' && (
                <section className="kas-section kas-process" id="process">
                    <div className="kas-process-header">
                        <div className="kas-section-title process-title">
                            <h2>Quality in every<br /><em>single step.</em></h2>
                        </div>

                        <div className="kas-process-intro">
                            <span>Our Process</span>
                            <p>From carefully sourcing coconuts to delivering quality products, every step is guided by our commitment to quality, consistency and customer satisfaction.</p>
                        </div>
                    </div>

                    <div className="kas-process-list">
                        {processSteps.map(([num, title, description, image], index) => (
                            <article key={title}>
                                <div className="kas-process-photo">
                                    <img src={image} alt={title} loading="lazy" />
                                    <span className="kas-process-badge">Step {index + 1}</span>
                                </div>
                                <div className="kas-process-body">
                                    <div className="kas-process-meta">
                                        <span>Stage {num}</span>
                                    </div>
                                    <h3>{title}</h3>
                                    <p>{description}</p>
                                </div>
                            </article>
                        ))}
                    </div>

                    <div className="kas-commitment">
                        <span className="kas-commitment-pill">Our Commitment</span>
                        <p>Quality begins with sourcing and continues through every stage of processing, packaging and delivery.</p>
                    </div>
                </section>
            )}

            {activePage === 'contact' && (
                <section className="kas-section kas-contact" id="contact">
                    <div className="kas-contact-header">
                        <div className="kas-section-title contact-title">
                            <h2>Let’s build a<br /><em>natural future.</em></h2>
                        </div>

                        <div className="kas-contact-intro">
                            <span><HomeIcon name="phone" className="kas-kicker-icon" /> Contact Us</span>
                            <p>Partner with us for farm-fresh mature coconuts, Mara Chekku wood-pressed oil, edible copra, and agricultural coconut by-products from Chengapalli.</p>
                        </div>
                    </div>

                    <div className="kas-contact-layout">
                        <div className="kas-contact-left">
                            <div className="kas-contact-grid">
                                <article>
                                    <div className="kas-contact-card-head">
                                        <span className="kas-contact-icon"><HomeIcon name="pin" /></span>
                                        <span className="kas-contact-label">Location</span>
                                    </div>
                                    <p>Chengapalli, Tiruppur,<br />Tamil Nadu, India</p>
                                </article>
                                <article>
                                    <div className="kas-contact-card-head">
                                        <span className="kas-contact-icon"><HomeIcon name="phone" /></span>
                                        <span className="kas-contact-label">Phone</span>
                                    </div>
                                    <a href="tel:+919962666608">+91 9962666608</a>
                                </article>
                                <article>
                                    <div className="kas-contact-card-head">
                                        <span className="kas-contact-icon"><HomeIcon name="mail" /></span>
                                        <span className="kas-contact-label">Email</span>
                                    </div>
                                    <a href="mailto:kascoconuts.official@gmail.com">kascoconuts.official@gmail.com</a>
                                </article>
                                <article>
                                    <div className="kas-contact-card-head">
                                        <span className="kas-contact-icon"><HomeIcon name="instagram" /></span>
                                        <span className="kas-contact-label">Instagram</span>
                                    </div>
                                    <a href="https://instagram.com/kas_coconuts" target="_blank" rel="noreferrer">@kas_coconuts</a>
                                </article>
                                <article>
                                    <div className="kas-contact-card-head">
                                        <span className="kas-contact-icon"><HomeIcon name="globe" /></span>
                                        <span className="kas-contact-label">Website</span>
                                    </div>
                                    <a href="https://kascoconuts.in" target="_blank" rel="noreferrer">kascoconuts.in</a>
                                </article>
                                <article>
                                    <div className="kas-contact-card-head">
                                        <span className="kas-contact-icon"><HomeIcon name="user" /></span>
                                        <span className="kas-contact-label">Founder</span>
                                    </div>
                                    <p>KABINESH M</p>
                                </article>
                            </div>

                            <div className="kas-contact-banner">
                                <img src="/images/process-sourcing.jpg" alt="Fresh coconuts sourced at KAS Coconuts farm" />
                                <div className="kas-contact-banner-overlay">
                                    <span><HomeIcon name="leaf" className="kas-banner-icon" /> Direct Farm Supply</span>
                                    <p>Bulk &amp; wholesale orders tailored to market quality, grading, and delivery schedules.</p>
                                    <a href="tel:+919962666608" className="kas-contact-call">
                                        <HomeIcon name="phone" className="kas-btn-icon" />
                                        Call +91 9962666608
                                        <span className="kas-arrow">→</span>
                                    </a>
                                </div>
                            </div>
                        </div>

                        <form className="kas-contact-form" onSubmit={handleInquirySubmit}>
                            <div className="kas-contact-form-head">
                                <span><HomeIcon name="mail" className="kas-kicker-icon" /> Quick Inquiry</span>
                                <h3>Send us a message</h3>
                            </div>

                            <label>
                                <span>Your Name</span>
                                <input
                                    type="text"
                                    required
                                    placeholder="Enter your name"
                                    value={inquiry.name}
                                    onChange={(e) => {
                                        setInquirySent(false)
                                        setInquiry((prev) => ({ ...prev, name: e.target.value }))
                                    }}
                                />
                            </label>

                            <label>
                                <span>Phone or Email</span>
                                <input
                                    type="text"
                                    required
                                    placeholder="+91 ... or email address"
                                    value={inquiry.contact}
                                    onChange={(e) => {
                                        setInquirySent(false)
                                        setInquiry((prev) => ({ ...prev, contact: e.target.value }))
                                    }}
                                />
                            </label>

                            <label>
                                <span>Product Interest</span>
                                <select
                                    value={inquiry.product}
                                    onChange={(e) => {
                                        setInquirySent(false)
                                        setInquiry((prev) => ({ ...prev, product: e.target.value }))
                                    }}
                                >
                                    <option value="">-- Select --</option>
                                    {products.map(([, name, short]) => (
                                        <option key={name + short} value={`${name} (${short})`}>
                                            {name} — {short}
                                        </option>
                                    ))}
                                    <option value="Bulk / Custom Supply">Bulk / Custom Supply</option>
                                </select>
                            </label>

                            <label>
                                <span>Message</span>
                                <textarea
                                    rows="4"
                                    required
                                    placeholder="Share required quantity, packaging preference, or delivery location..."
                                    value={inquiry.message}
                                    onChange={(e) => {
                                        setInquirySent(false)
                                        setInquiry((prev) => ({ ...prev, message: e.target.value }))
                                    }}
                                />
                            </label>

                            <button type="submit" className="kas-contact-submit">
                                <HomeIcon name="send" className="kas-btn-icon" />
                                Send Inquiry
                                <span className="kas-arrow">→</span>
                            </button>

                            {inquirySent && (
                                <p className="kas-contact-sent">
                                    Opening your email app addressed to kascoconuts.official@gmail.com. You can also call +91 9962666608 directly.
                                </p>
                            )}
                        </form>
                    </div>
                </section>
            )}

            <footer className="kas-page-footer">
                <img src="/kas-logo.png" alt="KAS Coconuts" />
                <div className="kas-page-footer-actions">
                    {activePage !== 'contact' ? (
                        <button onClick={() => navigateTo('contact')}>Contact Us →</button>
                    ) : (
                        <button onClick={() => navigateTo('home')}>Back to home →</button>
                    )}
                    <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>Back to top ↑</button>
                </div>
            </footer>
        </main>
    )
}
