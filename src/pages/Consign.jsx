import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import './Consign.css'

const DRAFT_KEY = 'lovelee-consignment-interest-draft'

const emptyDraft = {
  fullName: '',
  phone: '',
  email: '',
  bestTime: '',
  town: '',
  whatMake: '',
  pieceCount: '',
  website: '',
  notes: '',
  price: '48',
}

const categories = [
  {
    icon: 'grain',
    title: 'Woodcraft',
    copy: 'Boards, trays, small furniture, carved goods, and useful pieces made to last.',
  },
  {
    icon: 'home',
    title: 'Home & gift',
    copy: 'Candles, ceramics, natural bath goods, seasonal pieces, and giftable finds.',
  },
  {
    icon: 'paper',
    title: 'Art & paper',
    copy: 'Original art, prints, cards, photography, books, and locally inspired stationery.',
  },
  {
    icon: 'thread',
    title: 'Textiles',
    copy: 'Crochet, sewn goods, wearables, quilts, and other small-batch fiber work.',
  },
]

const callbackTimes = ['Morning', 'Afternoon', 'Evening', 'Anytime']
const pieceCounts = ['1–5', '6–15', '16+', 'Not sure']

const Icon = ({ name }) => {
  if (name === 'grain') {
    return (
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <path d="M9 39c6-2 10-8 11-17M39 9c-8 1-15 5-19 13-4 8-2 15 1 18 4-1 10-4 14-10 5-8 5-16 4-21Z" />
        <path d="M20 31c4-2 8-6 12-12M23 25l-1-7M28 22l7 1" />
      </svg>
    )
  }

  if (name === 'home') {
    return (
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <path d="m7 22 17-14 17 14M12 20v20h24V20M19 40V27h10v13" />
      </svg>
    )
  }

  if (name === 'paper') {
    return (
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <path d="M10 7h22l6 6v28H10Z" />
        <path d="M32 7v7h6M16 22h16M16 29h16M16 36h10" />
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <path d="M10 9c8 0 11 7 14 15s6 15 14 15" />
      <path d="M38 9c-8 0-11 7-14 15S18 39 10 39" />
      <circle cx="10" cy="9" r="4" />
      <circle cx="38" cy="9" r="4" />
      <circle cx="10" cy="39" r="4" />
      <circle cx="38" cy="39" r="4" />
    </svg>
  )
}

const formatMoney = (amount) => new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
}).format(amount)

export default function Consign() {
  const [draft, setDraft] = useState(emptyDraft)
  const [photo, setPhoto] = useState(null)
  const [hydrated, setHydrated] = useState(false)
  const [saveState, setSaveState] = useState('Draft saves on this device')

  const numericPrice = Number(draft.price) || 0
  const makerPayout = numericPrice * 0.7
  const shopShare = numericPrice - makerPayout

  useEffect(() => {
    const hydrationTimer = window.setTimeout(() => {
      try {
        const savedDraft = window.localStorage.getItem(DRAFT_KEY)
        if (savedDraft) setDraft({ ...emptyDraft, ...JSON.parse(savedDraft) })
      } catch {
        window.localStorage.removeItem(DRAFT_KEY)
      }
      setHydrated(true)
    }, 0)

    return () => window.clearTimeout(hydrationTimer)
  }, [])

  useEffect(() => {
    if (!hydrated) return undefined

    const saveTimer = window.setTimeout(() => {
      window.localStorage.setItem(DRAFT_KEY, JSON.stringify(draft))
      setSaveState('Draft saved on this device')
    }, 350)

    return () => window.clearTimeout(saveTimer)
  }, [draft, hydrated])

  const setField = (event) => {
    const { name, value } = event.target
    setSaveState('Saving draft…')
    setDraft((current) => ({ ...current, [name]: value }))
  }

  const handlePhoto = (event) => {
    const file = event.target.files?.[0]
    if (!file) {
      setPhoto(null)
      return
    }

    const reader = new FileReader()
    reader.addEventListener('load', () => {
      setPhoto({
        name: file.name,
        size: `${(file.size / (1024 * 1024)).toFixed(1)} MB`,
        preview: reader.result,
      })
    })
    reader.readAsDataURL(file)
  }

  return (
    <>
      <section className="consign-hero">
        <div className="consign-hero__grain" aria-hidden="true" />
        <div className="consign-shell consign-hero__inner">
          <div className="consign-hero__copy">
            <p className="hero__eyebrow">For local makers, artists &amp; growers</p>
            <h1>We grow our own.</h1>
            <p className="consign-hero__lede">
              LoveLeeVa is a little general store with big Lee County roots, my forever
              home. If you make something worth sharing, I&rsquo;d love to carry it.
            </p>
            <p className="consign-hero__signature">Heather</p>
            <div className="consign-hero__actions">
              <a href="#apply" className="btn btn--consign-light">Tell me what you make</a>
              <a href="#how-it-works" className="btn btn--consign-outline">How it works</a>
            </div>
            <p className="consign-local-note">
              <span aria-hidden="true" /> A conversation first · this form isn&rsquo;t a contract
            </p>
          </div>

          <div className="consign-hero__visual" aria-label="A LoveLeeVa local-maker product tag">
            <div className="consign-tag consign-tag--back" aria-hidden="true">
              <span>Made in Lee County</span>
            </div>
            <div className="consign-tag">
              <div className="consign-tag__eyebrow">LoveLeeVa local maker</div>
              <div className="consign-tag__mark">LL</div>
              <p>Your work,<br />on our shelves</p>
              <div className="consign-tag__meta">
                <span>Made by<br /><strong>Lee County makers</strong></span>
                <span>Retail<br /><strong>{formatMoney(numericPrice)}</strong></span>
              </div>
              <div className="consign-tag__footer">Made here · Shared here</div>
            </div>
            <div className="consign-hero__stamp" aria-hidden="true">70%<span>stays with you</span></div>
          </div>
        </div>
      </section>

      <section className="consign-trust" aria-label="Consignment program highlights">
        <div className="consign-shell consign-trust__inner">
          <p><strong>You keep 70%</strong><span>Of every sale of your work</span></p>
          <p><strong>LoveLeeVa gets 30%</strong><span>For carrying and selling the piece</span></p>
          <p><strong>No contract here</strong><span>This form simply starts a conversation</span></p>
        </div>
      </section>

      <section className="consign-process" id="how-it-works">
        <div className="consign-shell">
          <div className="consign-section-heading">
            <div>
              <p className="section-label">How it works</p>
              <h2>From your hands to a local shelf.</h2>
            </div>
            <p>
              Leave a few details about you and your work. Heather will give you a call,
              and you can talk through the rest together.
            </p>
          </div>

          <ol className="consign-steps">
            <li>
              <span>01</span>
              <div className="consign-step__icon"><Icon name="paper" /></div>
              <h3>Tell me what you make</h3>
              <p>Share your contact information, what you create, and how much is ready.</p>
            </li>
            <li>
              <span>02</span>
              <div className="consign-step__icon"><Icon name="grain" /></div>
              <h3>Heather gives you a call</h3>
              <p>Pick the best time to reach you and talk through your work together.</p>
            </li>
            <li>
              <span>03</span>
              <div className="consign-step__icon"><Icon name="home" /></div>
              <h3>Decide what fits</h3>
              <p>If it feels right on both sides, you&rsquo;ll work out what comes next.</p>
            </li>
          </ol>
        </div>
      </section>

      <section className="consign-calculator">
        <div className="consign-shell consign-calculator__inner">
          <div className="consign-calculator__copy">
            <p className="section-label">The 70/30 split</p>
            <h2>Know what a sale could mean.</h2>
            <p>
              Choose a sample retail price to see the split. You keep 70% of every sale,
              and 30% goes to LoveLeeVa.
            </p>
            <div className="consign-calculator__fineprint">
              <span>Simple and clear</span>
              The form below starts a conversation; it does not commit you to consigning anything.
            </div>
          </div>
          <div className="consign-calculator__card">
            <label htmlFor="consign-price">Sample retail price <strong>{formatMoney(numericPrice)}</strong></label>
            <input
              id="consign-price"
              type="range"
              min="10"
              max="250"
              step="2"
              name="price"
              value={draft.price}
              onChange={setField}
            />
            <div className="consign-payout">
              <div>
                <span>You keep · 70%</span>
                <strong>{formatMoney(makerPayout)}</strong>
                <small>Your share of the sale</small>
              </div>
              <div>
                <span>LoveLeeVa · 30%</span>
                <strong>{formatMoney(shopShare)}</strong>
                <small>The store&rsquo;s share</small>
              </div>
            </div>
            <div className="consign-payout__bar" aria-hidden="true"><span /></div>
          </div>
        </div>
      </section>

      <section className="consign-categories">
        <div className="consign-shell">
          <p className="section-label">What fits the shelf</p>
          <h2>Made with care, rooted in place.</h2>
          <div className="consign-categories__grid">
            {categories.map((category) => (
              <article key={category.title}>
                <Icon name={category.icon} />
                <h3>{category.title}</h3>
                <p>{category.copy}</p>
              </article>
            ))}
          </div>
          <p className="consign-categories__note">
            <strong>Don&rsquo;t see your kind of work here?</strong> Tell me about it anyway.
            If it&rsquo;s worth sharing, it&rsquo;s worth a conversation.
          </p>
        </div>
      </section>

      <section className="consign-application" id="apply">
        <div className="consign-shell consign-application__layout">
          <aside className="consign-application__intro">
            <p className="section-label">Start the conversation</p>
            <h2>I&rsquo;d love to see what you make.</h2>
            <p>
              Leave your information and I&rsquo;ll give you a call to talk it through.
              This isn&rsquo;t a contract.
            </p>
            <div className="consign-privacy-card">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 11.5a8.4 8.4 0 0 1-9 8.5 9.8 9.8 0 0 1-4-.8L3 21l1.7-4.4A8.6 8.6 0 1 1 21 11.5Z" /><path d="M8 10h8M8 14h5" /></svg>
              <div><strong>Heather will follow up</strong><span>Choose the time that works best for you</span></div>
            </div>
          </aside>

          <div className="consign-form-card">
            <div className="consign-form-card__top">
              <span className="consign-form-card__eyebrow">Consignment interest form</span>
              <strong>{saveState}</strong>
            </div>

            <form
              className="consign-form"
              action="https://formspree.io/f/xkoldyoo"
              method="POST"
              encType="multipart/form-data"
            >
              <input type="hidden" name="_subject" value="New LoveLeeVa consignment interest" />
              <label className="consign-honeypot" aria-hidden="true">
                Leave this field empty
                <input name="_gotcha" tabIndex="-1" autoComplete="off" />
              </label>

              <section className="consign-form__section" aria-labelledby="consign-about-you">
                <div className="consign-form__section-heading">
                  <span>01</span>
                  <div>
                    <h3 id="consign-about-you">A little about you</h3>
                    <p>So Heather knows who to call and when.</p>
                  </div>
                </div>

                <div className="consign-form__row">
                  <label>
                    Full name
                    <input name="fullName" value={draft.fullName} onChange={setField} autoComplete="name" required />
                  </label>
                  <label>
                    Town
                    <input name="town" value={draft.town} onChange={setField} autoComplete="address-level2" required />
                  </label>
                </div>
                <div className="consign-form__row">
                  <label>
                    Phone
                    <input type="tel" name="phone" value={draft.phone} onChange={setField} autoComplete="tel" required />
                  </label>
                  <label>
                    Email
                    <input type="email" name="email" value={draft.email} onChange={setField} autoComplete="email" required />
                  </label>
                </div>

                <fieldset className="consign-choice-group">
                  <legend>Best time to call</legend>
                  <div className="consign-choice-grid">
                    {callbackTimes.map((time) => (
                      <label key={time}>
                        <input
                          type="radio"
                          name="bestTime"
                          value={time}
                          checked={draft.bestTime === time}
                          onChange={setField}
                          required
                        />
                        <span>{time}</span>
                      </label>
                    ))}
                  </div>
                </fieldset>
              </section>

              <section className="consign-form__section" aria-labelledby="consign-your-work">
                <div className="consign-form__section-heading">
                  <span>02</span>
                  <div>
                    <h3 id="consign-your-work">What do you make?</h3>
                    <p>A simple description is plenty to get started.</p>
                  </div>
                </div>

                <label>
                  What do you make?
                  <textarea name="whatMake" value={draft.whatMake} onChange={setField} rows="4" required />
                </label>

                <fieldset className="consign-choice-group">
                  <legend>About how many pieces do you have ready?</legend>
                  <div className="consign-choice-grid">
                    {pieceCounts.map((count) => (
                      <label key={count}>
                        <input
                          type="radio"
                          name="pieceCount"
                          value={count}
                          checked={draft.pieceCount === count}
                          onChange={setField}
                          required
                        />
                        <span>{count}</span>
                      </label>
                    ))}
                  </div>
                </fieldset>

                <label>
                  Social media or website where I can see your work <span>Optional</span>
                  <input
                    name="website"
                    value={draft.website}
                    onChange={setField}
                    placeholder="Website, Facebook, Instagram, or @handle"
                  />
                </label>

                <label className="consign-upload">
                  <input type="file" name="workPhoto" accept="image/png,image/jpeg,image/webp" onChange={handlePhoto} />
                  {photo ? (
                    <>
                      <img src={photo.preview} alt="Preview of the selected work sample" />
                      <span><strong>{photo.name}</strong><small>{photo.size} · ready to send with the form</small></span>
                      <b>Change photo</b>
                    </>
                  ) : (
                    <>
                      <span className="consign-upload__icon">+</span>
                      <span><strong>Add a photo of your work</strong><small>Optional · JPG, PNG or WebP</small></span>
                      <b>Choose photo</b>
                    </>
                  )}
                </label>

                <label>
                  Anything else I should know? <span>Optional</span>
                  <textarea name="notes" value={draft.notes} onChange={setField} rows="4" />
                </label>
              </section>

              <div className="consign-form__footer">
                <div>
                  <strong>This isn&rsquo;t a contract.</strong>
                  <span>It only lets Heather know you&rsquo;d like to talk.</span>
                </div>
                <button type="submit" className="btn btn--primary">Send my information</button>
              </div>

              <p className="consign-form__privacy">
                By submitting this form, you acknowledge our{' '}
                <Link to="/privacy-policy/">Privacy Policy</Link>.
              </p>
            </form>
          </div>
        </div>
      </section>
    </>
  )
}
