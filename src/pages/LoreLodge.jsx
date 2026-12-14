import { Link } from 'react-router-dom'
import { siteOrigin } from '../lib/seo.js'
import './LoreLodge.css'

const rooms = [
  {
    slug: 'lore',
    eyebrow: 'Tales from the hills',
    title: 'The LoveLEE Lore Room',
    description: 'Part parlor, part story archive, this room draws on local history and Appalachian tales with a feral, collected-over-time spirit.',
  },
  {
    slug: 'dolls',
    eyebrow: 'Sweet dreams, maybe',
    title: 'DolLEE Woods',
    description: 'A vivid, uncanny woodland of color, character, and delightfully creepy doll lore—playful enough to invite you in, strange enough to stay with you.',
  },
  {
    slug: 'crypt',
    eyebrow: 'Something moved outside',
    title: 'The Crypt',
    description: 'A shadowy hideout built around Mothman, Sasquatch, and the regional legends that make every rustle beyond the window feel a little more interesting.',
  },
]

const lodgeEssentials = [
  {
    title: 'Kitchenette + Living Space',
    description: 'A comfortable place to make a simple bite, compare clues, and let the day settle in.',
    icon: 'cup',
  },
  {
    title: 'An Upstairs Arrival',
    description: 'The stair hall begins the transition from an ordinary trip into the Lore Lodge story.',
    icon: 'key',
  },
  {
    title: 'The Stay Essentials',
    description: 'A dedicated bathroom and the practical comforts needed for an immersive short-term stay.',
    icon: 'moon',
  },
]

function StructuredData({ data }) {
  const json = JSON.stringify(data).replaceAll('<', '\\u003c')

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />
}

function LodgeIllustration() {
  return (
    <svg className="lore-hero__illustration" viewBox="0 0 760 660" aria-hidden="true">
      <defs>
        <radialGradient id="lore-moon-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#f7dfa1" stopOpacity=".62" />
          <stop offset=".48" stopColor="#d4a45d" stopOpacity=".18" />
          <stop offset="1" stopColor="#d4a45d" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="lore-mountain" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#243d32" />
          <stop offset="1" stopColor="#101c18" />
        </linearGradient>
        <linearGradient id="lore-house" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#263329" />
          <stop offset="1" stopColor="#121914" />
        </linearGradient>
        <filter id="lore-window-glow" x="-80%" y="-80%" width="260%" height="260%">
          <feGaussianBlur stdDeviation="12" />
        </filter>
      </defs>

      <circle cx="565" cy="126" r="118" fill="url(#lore-moon-glow)" />
      <circle cx="565" cy="126" r="59" fill="#f0d798" />
      <circle cx="545" cy="108" r="10" fill="#d2b979" opacity=".48" />
      <circle cx="590" cy="142" r="15" fill="#d2b979" opacity=".34" />
      <circle cx="569" cy="83" r="6" fill="#d2b979" opacity=".38" />

      <g className="lore-hero__stars" fill="#f8e6b7">
        <circle cx="95" cy="92" r="2.4" />
        <circle cx="180" cy="51" r="1.7" />
        <circle cx="272" cy="116" r="2" />
        <circle cx="375" cy="62" r="1.5" />
        <circle cx="688" cy="68" r="2" />
        <path d="M325 154h16M333 146v16" stroke="#f8e6b7" strokeWidth="2" />
      </g>

      <path d="M0 366 113 245l64 53 96-114 102 121 83-87 92 101 76-60 134 119v282H0Z" fill="url(#lore-mountain)" />
      <path d="m0 424 128-89 92 65 119-119 102 102 117-91 202 142v226H0Z" fill="#172721" opacity=".92" />

      <g className="lore-hero__moth" transform="translate(660 204)">
        <path d="M0 14C-22-8-46-4-47 16c0 15 17 24 42 17M0 14C22-8 46-4 47 16c0 15-17 24-42 17" fill="none" stroke="#d4a45d" strokeWidth="3" />
        <path d="M0 6v39M-6 1 0 7 6 1" fill="none" stroke="#d4a45d" strokeWidth="3" strokeLinecap="round" />
      </g>

      <g className="lore-hero__lodge">
        <path d="M137 381 371 229l235 152v242H137Z" fill="url(#lore-house)" stroke="#8e6844" strokeWidth="3" />
        <path d="M91 397 371 205l280 192" fill="none" stroke="#ba7e4f" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M263 326 371 259l108 67v117H263Z" fill="#1b251e" stroke="#8e6844" strokeWidth="3" />
        <path d="m243 339 128-83 128 83" fill="none" stroke="#ba7e4f" strokeWidth="9" strokeLinecap="round" />

        <g fill="#dca95d" opacity=".42" filter="url(#lore-window-glow)">
          <rect x="298" y="330" width="146" height="105" rx="3" />
          <rect x="180" y="431" width="96" height="106" rx="3" />
          <rect x="471" y="431" width="96" height="106" rx="3" />
        </g>
        <g fill="#e6bd71" stroke="#6e4c32" strokeWidth="4">
          <rect x="303" y="334" width="136" height="96" rx="2" />
          <rect x="185" y="436" width="86" height="96" rx="2" />
          <rect x="476" y="436" width="86" height="96" rx="2" />
        </g>
        <g stroke="#6e4c32" strokeWidth="4">
          <path d="M371 334v96M303 382h136M228 436v96M185 484h86M519 436v96M476 484h86" />
        </g>

        <rect x="329" y="450" width="84" height="173" rx="3" fill="#111813" stroke="#8e6844" strokeWidth="4" />
        <circle cx="394" cy="538" r="4" fill="#dca95d" />
        <path d="M130 553h482M112 584h518M96 623h550" fill="none" stroke="#75543c" strokeWidth="5" strokeLinecap="round" />

        <g fill="#0a110e">
          <path d="m102 621 20-96 20 96Zm-38 0 18-77 18 77Zm531 0 23-110 23 110Zm52 0 17-82 17 82Z" />
        </g>
      </g>

      <g className="lore-hero__fog" fill="none" stroke="#c1c7ad" strokeLinecap="round">
        <path d="M8 587c105-24 175-8 256 1s177 10 263-8 147-15 225 4" strokeWidth="12" opacity=".17" />
        <path d="M-8 627c91-22 162-18 242-4s167 17 252 2 178-20 283 2" strokeWidth="18" opacity=".1" />
      </g>
    </svg>
  )
}

function RoomGlyph({ room }) {
  if (room === 'dolls') {
    return (
      <svg viewBox="0 0 160 160" aria-hidden="true">
        <path d="M51 47c-15-26 7-38 29-20 22-18 44-6 29 20" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
        <path d="M47 66c0-27 15-42 33-42s33 15 33 42v14c0 25-14 45-33 45S47 105 47 80Z" fill="none" stroke="currentColor" strokeWidth="5" />
        <circle cx="66" cy="75" r="5" fill="currentColor" />
        <circle cx="94" cy="75" r="5" fill="currentColor" />
        <path d="M67 98c8 7 18 7 26 0M80 84v5" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
        <path d="M52 126c-21 7-27 20-29 29M108 126c21 7 27 20 29 29" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      </svg>
    )
  }

  if (room === 'crypt') {
    return (
      <svg viewBox="0 0 160 160" aria-hidden="true">
        <path d="M80 38C58 12 24 21 25 49c1 24 23 32 49 27M80 38c22-26 56-17 55 11-1 24-23 32-49 27" fill="none" stroke="currentColor" strokeWidth="5" />
        <path d="M80 31v83M70 24l10 9 10-9M65 87l15 29 15-29" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M50 134h60M58 145h44" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 160 160" aria-hidden="true">
      <path d="M30 133c14-19 18-46 15-82 24 8 38 1 46-20 8 25 22 38 42 40-16 16-22 39-18 68" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M54 133c15-23 23-51 24-85M102 134c-10-25-10-49 1-73M39 98c20 1 34 9 43 25M82 86c17-2 30 4 39 18" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
      <circle cx="80" cy="35" r="8" fill="currentColor" />
    </svg>
  )
}

function EssentialIcon({ icon }) {
  if (icon === 'key') {
    return (
      <svg viewBox="0 0 56 56" aria-hidden="true">
        <circle cx="19" cy="20" r="9" />
        <path d="m26 27 20 20m-7-7 5-5m-11-1 5-5" />
      </svg>
    )
  }

  if (icon === 'moon') {
    return (
      <svg viewBox="0 0 56 56" aria-hidden="true">
        <path d="M43 36A20 20 0 0 1 20 9a20 20 0 1 0 23 27Z" />
        <path d="M38 10v8M34 14h8" />
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 56 56" aria-hidden="true">
      <path d="M12 20h27v12a12 12 0 0 1-12 12h-3a12 12 0 0 1-12-12Z" />
      <path d="M39 24h3a7 7 0 0 1 0 14h-6M8 48h36M20 8c-4 4 4 6 0 10M31 8c-4 4 4 6 0 10" />
    </svg>
  )
}

export default function LoreLodge() {
  const pageUrl = `${siteOrigin}/lore-lodge/`
  const description = 'A coming-soon creepy-cozy short-term stay inspired by Appalachian folklore, theatrical storytelling, and Southwest Virginia adventure.'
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
        name: 'LoveLEE Lore Lodge',
        item: pageUrl,
      },
    ],
  }
  const pageData = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'LoveLEE Lore Lodge',
    description,
    url: pageUrl,
    isPartOf: {
      '@type': 'WebSite',
      name: 'LoveLeeVa',
      url: siteOrigin,
    },
    about: {
      '@type': 'LodgingBusiness',
      name: 'LoveLEE Lore Lodge',
      description,
      areaServed: {
        '@type': 'AdministrativeArea',
        name: 'Southwest Virginia',
      },
    },
  }

  return (
    <>
      <StructuredData data={breadcrumbData} />
      <StructuredData data={pageData} />

      <div className="lore-lodge">
        <section className="lore-hero">
          <div className="lore-hero__texture" aria-hidden="true" />
          <div className="lore-shell lore-hero__inner">
            <div className="lore-hero__copy">
              <p className="lore-kicker"><span /> Coming soon to Southwest Virginia <span /></p>
              <h1>
                <span>LoveLEE</span>
                Lore Lodge
              </h1>
              <p className="lore-hero__tagline">Come for the mountains. Stay for the mystery.</p>
              <p className="lore-hero__lede">
                A creepy-cozy short-term lodging experience where Appalachian folklore,
                theatrical rooms, and a little after-dark unease become part of the trip.
              </p>
              <div className="lore-hero__actions">
                <a className="lore-button lore-button--light" href="#inside-the-lodge">Step inside the story</a>
                <Link className="lore-button lore-button--ghost" to="/explore-lee-county/">Explore the region</Link>
              </div>
            </div>
            <div className="lore-hero__art">
              <div className="lore-hero__art-frame">
                <LodgeIllustration />
                <p>Short stays <span>•</span> Long stories</p>
              </div>
            </div>
          </div>
          <div className="lore-hero__trail" aria-hidden="true">
            <span>Folklore</span><i />
            <span>Local history</span><i />
            <span>Immersive lodging</span><i />
            <span>Appalachian adventure</span>
          </div>
        </section>

        <section className="lore-intro" id="inside-the-lodge">
          <div className="lore-shell">
            <nav className="lore-breadcrumb" aria-label="Breadcrumb">
              <Link to="/">Home</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">Lore Lodge</span>
            </nav>
            <div className="lore-intro__grid">
              <div>
                <p className="lore-label">Not your ordinary overnight</p>
                <h2>A place to sleep.<br />A story to step into.</h2>
              </div>
              <div className="lore-intro__copy">
                <p>
                  LoveLEE Lore Lodge is being created as a tourism stay with a point of
                  view: rooted in Appalachian folklore, layered with local history, and
                  designed for travelers who would rather collect a good story than a
                  predictable room key.
                </p>
                <p>
                  It is cozy without being ordinary, creepy without losing its sense of
                  play, and connected to the people, places, and outdoor adventures that
                  make a visit to Southwest Virginia worth the drive.
                </p>
              </div>
            </div>
            <blockquote className="lore-intro__quote">
              <span aria-hidden="true">“</span>
              <p>The best place to hear a mountain story is somewhere the story might hear you back.</p>
            </blockquote>
          </div>
        </section>

        <section className="lore-rooms" id="themed-rooms" aria-labelledby="lore-rooms-heading">
          <div className="lore-shell">
            <div className="lore-section-heading">
              <p className="lore-label">Choose your door</p>
              <h2 id="lore-rooms-heading">Three rooms. Three kinds of strange.</h2>
              <p>Each themed space brings a different strain of regional lore into the stay.</p>
            </div>
            <div className="lore-rooms__grid">
              {rooms.map((room) => (
                <article className={`lore-room lore-room--${room.slug}`} key={room.slug}>
                  <div className="lore-room__visual">
                    <RoomGlyph room={room.slug} />
                    <span aria-hidden="true" />
                  </div>
                  <div className="lore-room__copy">
                    <p>{room.eyebrow}</p>
                    <h3>{room.title}</h3>
                    <p>{room.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="lore-essentials" id="lodge-essentials">
          <div className="lore-shell lore-essentials__grid">
            <div className="lore-essentials__intro">
              <p className="lore-label">Between the tales</p>
              <h2>The practical side of a very impractical imagination.</h2>
              <p>
                Beyond the themed rooms, the lodge is planned around the comfortable
                essentials that turn a theatrical setting into a genuine short-term stay.
              </p>
            </div>
            <div className="lore-essentials__list">
              {lodgeEssentials.map((item) => (
                <article key={item.title}>
                  <EssentialIcon icon={item.icon} />
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="lore-mystery" id="interactive-mystery">
          <div className="lore-mystery__line" aria-hidden="true" />
          <div className="lore-shell lore-mystery__grid">
            <div className="lore-mystery__board" aria-label="A theatrical mystery in development">
              <div className="lore-mystery__note lore-mystery__note--one">
                <small>Found upstairs</small>
                <strong>Who left the light on?</strong>
              </div>
              <div className="lore-mystery__note lore-mystery__note--two">
                <small>Local account</small>
                <strong>Every legend changes in the telling.</strong>
              </div>
              <div className="lore-mystery__note lore-mystery__note--three">
                <small>Evidence?</small>
                <strong>Or another story looking for a witness?</strong>
              </div>
              <svg viewBox="0 0 560 430" aria-hidden="true">
                <path d="M112 95 284 201 451 88M284 201 160 342M284 201l156 141" />
                <circle cx="112" cy="95" r="8" />
                <circle cx="451" cy="88" r="8" />
                <circle cx="284" cy="201" r="8" />
                <circle cx="160" cy="342" r="8" />
                <circle cx="440" cy="342" r="8" />
              </svg>
              <div className="lore-mystery__stamp">Story in development</div>
            </div>
            <div className="lore-mystery__copy">
              <p className="lore-label">Your stay may have a plot</p>
              <h2>Check in. Look closer.</h2>
              <p>
                An interactive Appalachian murder-mystery layer is being imagined for
                the Lore Lodge—one that could turn details throughout the rooms into
                clues and let guests follow a larger story during their stay.
              </p>
              <p>
                That narrative experience is still in development. For now, consider
                this your first clue: nothing in the lodge is there by accident.
              </p>
            </div>
          </div>
        </section>

        <section className="lore-basecamp" id="tourism-basecamp">
          <div className="lore-shell">
            <div className="lore-basecamp__heading">
              <div>
                <p className="lore-label">Stay inside the adventure</p>
                <h2>More than lodging. A tourism basecamp.</h2>
              </div>
              <p>
                The Lore Lodge is one chapter in a wider LoveLeeVA experience built to
                help travelers discover local makers, mountain stories, and adventures
                across the region.
              </p>
            </div>
            <div className="lore-basecamp__path" aria-label="The LoveLeeVA tourism experience">
              <article>
                <span>Downstairs</span>
                <h3>O&rsquo;LEE General Store</h3>
                <p>Meet local goods, local makers, and the headquarters for what to do next.</p>
              </article>
              <i aria-hidden="true"><span /></i>
              <article>
                <span>Out there</span>
                <h3>Powell River Adventure Network</h3>
                <p>Use the stay as a starting point for the outdoor side of the region.</p>
              </article>
              <i aria-hidden="true"><span /></i>
              <article>
                <span>After dark</span>
                <h3>LoveLEE Lore Lodge</h3>
                <p>Come back upstairs, settle in, and see which stories followed you home.</p>
              </article>
            </div>
          </div>
        </section>

        <section className="lore-coming-soon" id="opening-details">
          <div className="lore-coming-soon__moon" aria-hidden="true" />
          <div className="lore-shell lore-coming-soon__inner">
            <p className="lore-label">The door is not open yet</p>
            <h2>Something strange is checking in.</h2>
            <p>
              LoveLEE Lore Lodge is coming soon. Opening details, availability, and
              booking information will be shared as the lodge takes shape.
            </p>
            <div className="lore-coming-soon__actions">
              <Link className="lore-button lore-button--light" to="/explore-lee-county/">Plan a Lee County trip</Link>
              <Link className="lore-button lore-button--ghost" to="/contact/">Ask about the lodge</Link>
            </div>
          </div>
        </section>
      </div>
    </>
  )
}
