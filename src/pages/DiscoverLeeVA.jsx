import { Link } from 'react-router-dom'
import { siteOrigin } from '../lib/seo.js'

const discoverLeeUrl = 'https://discoverleeva.com/'

function StructuredData({ data }) {
  const json = JSON.stringify(data).replaceAll('<', '\\u003c')

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />
}

const platformFeatures = [
  {
    number: '01',
    title: 'Local Business Directory',
    description: 'Connect directly with hometown diners, mountain cafés, retail shops, and professional services across Jonesville, Pennington Gap, and the rest of Lee County.',
  },
  {
    number: '02',
    title: 'Road Trips & Outdoor Guides',
    description: 'Map out scenic mountain drives, Cumberland Gap overlooks, and outdoor adventures for travelers crossing the Virginia, Kentucky, and Tennessee state lines.',
  },
  {
    number: '03',
    title: 'Community Calendar',
    description: 'Find upcoming festivals, bluegrass and Appalachian music, and public gatherings so visitors and residents can stay connected to local life.',
  },
  {
    number: '04',
    title: 'Appalachian History & Heritage',
    description: 'Follow historic corridors such as the Wilderness Road and connect today’s journey with the people and events that shaped American expansion.',
  },
]

export default function DiscoverLeeVA() {
  const pageUrl = `${siteOrigin}/discover-lee-va/`
  const breadcrumbData = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: `${siteOrigin}/`,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Discover Lee VA',
        item: pageUrl,
      },
    ],
  }
  const articleData = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Discover Lee VA: Exploring Southwest Virginia’s Hidden Appalachian Gem',
    description: 'The story behind Discover Lee VA, a locally built digital portal for Lee County travel, businesses, events, outdoor guides, and Appalachian heritage.',
    datePublished: '2026-11-02',
    dateModified: '2026-11-02',
    mainEntityOfPage: pageUrl,
    image: `${siteOrigin}/OG.png`,
    author: [
      { '@type': 'Organization', name: 'LoveLeeVa', url: siteOrigin },
      { '@type': 'Organization', name: 'Smith Digitals LLC', url: 'https://smithdigitals.com/' },
    ],
    publisher: {
      '@type': 'Organization',
      '@id': `${siteOrigin}/#organization`,
      name: 'LoveLeeVa',
      url: siteOrigin,
      logo: {
        '@type': 'ImageObject',
        url: `${siteOrigin}/android-chrome-512x512.png`,
      },
    },
    about: {
      '@type': 'Place',
      name: 'Lee County, Virginia',
      containedInPlace: { '@type': 'State', name: 'Virginia' },
    },
  }

  return (
    <>
      <StructuredData data={breadcrumbData} />
      <StructuredData data={articleData} />

      <section className="page-hero page-hero--discover-lee-va">
        <div className="page-hero__noise" aria-hidden="true" />
        <div className="discover-hero__ridge" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <div className="page-hero__content discover-hero__content">
          <p className="hero__eyebrow">A Local Partnership With a National Vision</p>
          <h1 className="page-hero__headline">
            <span>Discover Lee VA</span>
            <small className="discover-hero__subhead">Exploring Southwest Virginia&rsquo;s hidden Appalachian gem.</small>
          </h1>
          <p className="page-hero__lede">
            A complete digital portal for mountain getaways, pioneer history,
            small-town businesses, and community life in Virginia&rsquo;s far southwest.
          </p>
          <div className="discover-hero__actions">
            <a
              className="btn btn--primary"
              href={discoverLeeUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Explore Discover Lee VA (opens in a new tab)"
            >
              Explore Discover Lee VA <span aria-hidden="true">↗</span>
            </a>
            <a className="discover-hero__story-link" href="#partnership">Read the story <span aria-hidden="true">↓</span></a>
          </div>
        </div>
      </section>

      <article className="discover-page">
        <section className="discover-intro">
          <div className="discover-page__inner">
            <nav className="breadcrumb" aria-label="Breadcrumb">
              <Link to="/">Home</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">Discover Lee VA</span>
            </nav>

            <div className="discover-intro__grid">
              <div className="discover-intro__copy">
                <p className="section-label">Find the Far Corner of Virginia</p>
                <h2>One portal. A whole county to discover.</h2>
                <p>
                  Whether you are planning a mountain weekend getaway, tracing historic
                  pioneer roots, or searching for the Commonwealth&rsquo;s best small-town
                  stops, Discover Lee VA is a complete digital portal to the far
                  southwestern tip of Virginia.
                </p>
                <p>
                  Located where Virginia meets Kentucky and Tennessee, Lee County brings
                  together rugged mountain landscapes, deep-rooted Appalachian history,
                  and vibrant local community life. Smith Digitals LLC and LoveLeeVa
                  joined forces to bring this hidden gem to a wider audience.
                </p>
              </div>
              <aside className="discover-intro__place" aria-label="Discover Lee VA location">
                <span className="discover-intro__compass" aria-hidden="true">✦</span>
                <p>Where three states meet</p>
                <strong>Virginia</strong>
                <span>Kentucky</span>
                <span>Tennessee</span>
                <small>Southwest Virginia · Appalachian Mountains</small>
              </aside>
            </div>
          </div>
        </section>

        <section className="discover-partnership" id="partnership">
          <div className="discover-page__inner">
            <div className="discover-section-heading">
              <p className="section-label">The Grind &amp; the Partnership</p>
              <h2>How we built this together.</h2>
              <p>
                A useful digital platform does not happen by accident. Discover Lee VA
                grew from countless hours of close collaboration, late-night
                troubleshooting, and creative problem-solving between Smith Digitals LLC
                and LoveLeeVa.
              </p>
            </div>

            <div className="discover-partners">
              <article>
                <span>01 / Build</span>
                <h3>The Technical Engine</h3>
                <p className="discover-partners__name">Smith Digitals LLC</p>
                <p>
                  Smith Digitals engineered the platform from the ground up, focusing on
                  clean architecture, fast performance, intuitive discovery, and robust
                  search optimization.
                </p>
                <a
                  href="https://smithdigitals.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Visit Smith Digitals (opens in a new tab)"
                >
                  Visit Smith Digitals <span aria-hidden="true">↗</span>
                </a>
              </article>
              <article>
                <span>02 / Grow</span>
                <h3>The Heart &amp; Community Drive</h3>
                <p className="discover-partners__name">LoveLeeVa</p>
                <p>
                  LoveLeeVa has been in the trenches every step of the way—handling
                  hands-on troubleshooting, testing user experiences, and driving the
                  community engagement that keeps the platform grounded in real needs.
                </p>
                <Link to="/about/">Meet LoveLeeVa <span aria-hidden="true">→</span></Link>
              </article>
            </div>

            <blockquote className="discover-partnership__statement">
              <p>
                Together, we have worked tirelessly to make this more than another
                directory: a living guide built to serve the region.
              </p>
            </blockquote>
          </div>
        </section>

        <section className="discover-ambition">
          <div className="discover-page__inner discover-ambition__grid">
            <div className="discover-ambition__marker" aria-hidden="true">
              <div className="discover-ambition__word-pair">
                <span>Rooted</span>
                <strong>Locally</strong>
              </div>
              <i />
              <div className="discover-ambition__word-pair">
                <span>Reaching</span>
                <strong>Nationally</strong>
              </div>
            </div>
            <div className="discover-ambition__copy">
              <p className="section-label">Competing Nationally, Rooted Locally</p>
              <h2>A regional travel platform built to punch above its weight.</h2>
              <p>
                We are not simply building a page. We are building Discover Lee VA to
                become a leading destination for regional travel discovery.
              </p>
              <p>
                The platform is competing for valuable travel and search terms across
                the United States. The goal is to prove that a dedicated, hyper-local
                community platform can stand alongside national travel resources and
                show visitors what makes Southwest Virginia so special.
              </p>
              <p>
                When travelers search for Appalachian road trips, hidden travel gems,
                and local small businesses, we want Lee County and Discover Lee VA to be
                part of the answer.
              </p>
            </div>
          </div>
        </section>

        <section className="discover-platform">
          <div className="discover-page__inner">
            <div className="discover-section-heading discover-section-heading--platform">
              <p className="section-label">For Travelers &amp; Locals</p>
              <h2>Exploration made seamless.</h2>
              <p>
                Discover Lee VA connects curious visitors with the people, places, and
                stories that make up the heartbeat of Lee County.
              </p>
            </div>
            <div className="discover-platform__grid">
              {platformFeatures.map((feature) => (
                <article key={feature.title}>
                  <span>{feature.number}</span>
                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="discover-cta">
          <div className="discover-page__inner discover-cta__inner">
            <div>
              <p className="section-label">Start Exploring Lee County Today</p>
              <h2>Experience a destination that rewards curiosity.</h2>
              <p>
                Search local listings, plan your next Appalachian road trip, and support
                the heartbeat of Southwest Virginia.
              </p>
            </div>
            <div className="discover-cta__actions">
              <a
                className="btn btn--primary"
                href={discoverLeeUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit DiscoverLeeVA.com (opens in a new tab)"
              >
                Visit DiscoverLeeVA.com <span aria-hidden="true">↗</span>
              </a>
              <Link to="/southwest-virginia-road-trip-guide/">
                Read the road trip guide <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </section>
      </article>
    </>
  )
}
