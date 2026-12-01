import { useEffect, useRef, useState } from 'react'
import './Consign.css'

const DRAFT_KEY = 'lovelee-consignment-draft'

const emptyDraft = {
  makerName: '',
  businessName: '',
  email: '',
  phone: '',
  itemName: '',
  category: '',
  price: '48',
  quantity: '1',
  story: '',
  terms: false,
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
  const [step, setStep] = useState(1)
  const [photo, setPhoto] = useState(null)
  const [hydrated, setHydrated] = useState(false)
  const [saveState, setSaveState] = useState('Local draft')
  const [submission, setSubmission] = useState(null)
  const formRef = useRef(null)

  const numericPrice = Number(draft.price) || 0
  const makerPayout = numericPrice * 0.7
  const shopShare = numericPrice - makerPayout

  useEffect(() => {
    const hydrationTimer = window.setTimeout(() => {
      try {
        const savedDraft = window.localStorage.getItem(DRAFT_KEY)
        if (savedDraft) setDraft({ ...emptyDraft, ...JSON.parse(savedDraft), terms: false })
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
      const safeDraft = { ...draft }
      delete safeDraft.terms
      window.localStorage.setItem(DRAFT_KEY, JSON.stringify(safeDraft))
      setSaveState('Saved on this device')
    }, 350)

    return () => window.clearTimeout(saveTimer)
  }, [draft, hydrated])

  const setField = (event) => {
    const { name, type, checked, value } = event.target
    setSaveState('Saving locally…')
    setDraft((current) => ({
      ...current,
      [name]: type === 'checkbox' ? checked : value,
    }))
  }

  const goForward = () => {
    if (!formRef.current?.reportValidity()) return
    setStep((current) => Math.min(3, current + 1))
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

  const submitLocally = (event) => {
    event.preventDefault()
    if (!formRef.current?.reportValidity()) return

    const reference = `LL-${String(Date.now()).slice(-6)}`
    const submittedAt = new Date().toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
    })

    window.localStorage.setItem(`${DRAFT_KEY}-submission`, JSON.stringify({
      ...draft,
      photoName: photo?.name || '',
      reference,
      submittedAt,
    }))
    setSubmission({ reference, submittedAt })
  }

  const clearDraft = () => {
    window.localStorage.removeItem(DRAFT_KEY)
    window.localStorage.removeItem(`${DRAFT_KEY}-submission`)
    setDraft(emptyDraft)
    setPhoto(null)
    setSubmission(null)
    setStep(1)
  }

  return (
    <>
      <aside className="consign-wip" aria-labelledby="consign-wip-title">
        <div className="consign-shell consign-wip__inner">
          <strong id="consign-wip-title">Work in progress</strong>
          <p>
            This page is an interactive preview. LoveLeeVA is not accepting consignment
            applications through this form yet, and the program details may change.
          </p>
        </div>
      </aside>

      <section className="consign-hero">
        <div className="consign-hero__grain" aria-hidden="true" />
        <div className="consign-shell consign-hero__inner">
          <div className="consign-hero__copy">
            <p className="hero__eyebrow">For makers, artists &amp; small-batch producers</p>
            <h1>Your craft belongs on a local shelf.</h1>
            <p>
              Bring your work to more neighbors without running a storefront. We&rsquo;ll
              help present it, sell it, and keep you in the loop.
            </p>
            <div className="consign-hero__actions">
              <a href="#apply" className="btn btn--consign-light">Preview the draft form</a>
              <a href="#how-it-works" className="btn btn--consign-outline">How it works</a>
            </div>
            <p className="consign-local-note">
              <span aria-hidden="true" /> Work in progress · prototype only · nothing leaves this device
            </p>
          </div>

          <div className="consign-hero__visual" aria-label="A preview of a LoveLeeVA consignment tag">
            <div className="consign-tag consign-tag--back" aria-hidden="true">
              <span>Made in Lee County</span>
            </div>
            <div className="consign-tag">
              <div className="consign-tag__eyebrow">LoveLeeVA local maker</div>
              <div className="consign-tag__mark">LL</div>
              <p>Wormy walnut<br />serving board</p>
              <div className="consign-tag__meta">
                <span>Made by<br /><strong>Your studio</strong></span>
                <span>Retail<br /><strong>$48</strong></span>
              </div>
              <div className="consign-tag__footer">Handmade here · Kept close</div>
            </div>
            <div className="consign-hero__stamp" aria-hidden="true">70%<span>to the maker</span></div>
          </div>
        </div>
      </section>

      <section className="consign-trust" aria-label="Proposed program highlights">
        <div className="consign-shell consign-trust__inner">
          <p><strong>Simple terms</strong><span>One clear split, no listing fee</span></p>
          <p><strong>Local audience</strong><span>Shown alongside Lee County goods</span></p>
          <p><strong>Monthly payout</strong><span>A steady rhythm you can plan around</span></p>
        </div>
      </section>

      <section className="consign-process" id="how-it-works">
        <div className="consign-shell">
          <div className="consign-section-heading">
            <div>
              <p className="section-label">A lighter way to sell</p>
              <h2>From your workbench to their home.</h2>
            </div>
            <p>
              Start with a few details. We&rsquo;ll review for fit, agree on presentation
              and price, then give every approved piece a place in the collection.
            </p>
          </div>

          <ol className="consign-steps">
            <li>
              <span>01</span>
              <div className="consign-step__icon"><Icon name="paper" /></div>
              <h3>Tell us what you make</h3>
              <p>Share the piece, your price, and the story behind your work.</p>
            </li>
            <li>
              <span>02</span>
              <div className="consign-step__icon"><Icon name="grain" /></div>
              <h3>We review it together</h3>
              <p>We&rsquo;ll confirm fit, quantity, timing, and final retail details.</p>
            </li>
            <li>
              <span>03</span>
              <div className="consign-step__icon"><Icon name="home" /></div>
              <h3>Your goods meet customers</h3>
              <p>LoveLeeVA handles display and checkout, then pays you monthly.</p>
            </li>
          </ol>
        </div>
      </section>

      <section className="consign-calculator">
        <div className="consign-shell consign-calculator__inner">
          <div className="consign-calculator__copy">
            <p className="section-label">Sample payout</p>
            <h2>Know the split before you say yes.</h2>
            <p>
              This prototype uses a straightforward 70/30 model. Move the price to
              see what a sale could look like for you and for the shop.
            </p>
            <div className="consign-calculator__fineprint">
              <span>Example only</span>
              Final terms would be confirmed with each maker before anything is stocked.
            </div>
          </div>
          <div className="consign-calculator__card">
            <label htmlFor="consign-price">Your retail price <strong>{formatMoney(numericPrice)}</strong></label>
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
                <small>Maker payout</small>
              </div>
              <div>
                <span>LoveLeeVA · 30%</span>
                <strong>{formatMoney(shopShare)}</strong>
                <small>Display, checkout &amp; support</small>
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
            <strong>Not sure where your work fits?</strong> Submit it anyway. The review
            is about finding a good match, not checking every box.
          </p>
        </div>
      </section>

      <section className="consign-application" id="apply">
        <div className="consign-shell consign-application__layout">
          <aside className="consign-application__intro">
            <p className="section-label">Maker submission</p>
            <h2>Let&rsquo;s see what you&rsquo;ve been making.</h2>
            <p>
              This is a working UI preview. Your answers auto-save in this browser;
              they are not sent to LoveLeeVA or any outside service.
            </p>
            <div className="consign-privacy-card">
              <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="10" width="16" height="11" rx="2" /><path d="M8 10V7a4 4 0 0 1 8 0v3" /></svg>
              <div><strong>Private by design</strong><span>Local browser storage only</span></div>
            </div>
          </aside>

          <div className="consign-form-card">
            <div className="consign-form-card__top">
              <div>
                <span className="consign-form-card__eyebrow">Consignment application</span>
                <strong>{saveState}</strong>
              </div>
              <ol aria-label="Application progress">
                {['About you', 'Your item', 'Review'].map((label, index) => {
                  const stepNumber = index + 1
                  return (
                    <li key={label} className={step === stepNumber ? 'is-active' : step > stepNumber ? 'is-complete' : ''}>
                      <button type="button" onClick={() => step > stepNumber && setStep(stepNumber)} disabled={step < stepNumber}>
                        <span>{step > stepNumber ? '✓' : stepNumber}</span>{label}
                      </button>
                    </li>
                  )
                })}
              </ol>
            </div>

            {submission ? (
              <div className="consign-success" role="status">
                <div className="consign-success__mark">✓</div>
                <p className="section-label">Saved locally</p>
                <h3>Your submission preview is ready.</h3>
                <p>
                  Reference <strong>{submission.reference}</strong> · {submission.submittedAt}
                </p>
                <p className="consign-success__note">
                  In a live version, this is where we&rsquo;d email a copy and send the
                  application to the LoveLeeVA team for review.
                </p>
                <div className="consign-form__actions">
                  <button type="button" className="btn btn--primary" onClick={() => setSubmission(null)}>Edit submission</button>
                  <button type="button" className="consign-text-button" onClick={clearDraft}>Clear local copy</button>
                </div>
              </div>
            ) : (
              <form ref={formRef} className="consign-form" onSubmit={submitLocally}>
                {step === 1 && (
                  <fieldset>
                    <legend>First, tell us about you.</legend>
                    <p className="consign-form__lede">We&rsquo;ll use this to put a maker name to the work.</p>
                    <div className="consign-form__row">
                      <label>
                        Your name
                        <input name="makerName" value={draft.makerName} onChange={setField} autoComplete="name" placeholder="First and last name" required />
                      </label>
                      <label>
                        Studio or business <span>Optional</span>
                        <input name="businessName" value={draft.businessName} onChange={setField} autoComplete="organization" placeholder="What customers will see" />
                      </label>
                    </div>
                    <div className="consign-form__row">
                      <label>
                        Email address
                        <input type="email" name="email" value={draft.email} onChange={setField} autoComplete="email" placeholder="you@example.com" required />
                      </label>
                      <label>
                        Phone <span>Optional</span>
                        <input type="tel" name="phone" value={draft.phone} onChange={setField} autoComplete="tel" placeholder="(276) 555-0123" />
                      </label>
                    </div>
                  </fieldset>
                )}

                {step === 2 && (
                  <fieldset>
                    <legend>Now, show us the item.</legend>
                    <p className="consign-form__lede">One representative piece is enough to begin.</p>
                    <div className="consign-form__row">
                      <label>
                        Item name
                        <input name="itemName" value={draft.itemName} onChange={setField} placeholder="Wormy walnut serving board" required />
                      </label>
                      <label>
                        Category
                        <select name="category" value={draft.category} onChange={setField} required>
                          <option value="">Choose one</option>
                          {categories.map((category) => <option key={category.title}>{category.title}</option>)}
                          <option>Something else</option>
                        </select>
                      </label>
                    </div>
                    <div className="consign-form__row consign-form__row--compact">
                      <label>
                        Retail price
                        <span className="consign-money-input"><b>$</b><input type="number" name="price" value={draft.price} min="1" step="1" onChange={setField} required /></span>
                      </label>
                      <label>
                        Available quantity
                        <input type="number" name="quantity" value={draft.quantity} min="1" max="99" onChange={setField} required />
                      </label>
                    </div>
                    <label>
                      The story behind it
                      <textarea name="story" value={draft.story} onChange={setField} rows="4" placeholder="Materials, process, inspiration, and what makes this piece special…" required />
                    </label>
                    <label className="consign-upload">
                      <input type="file" accept="image/png,image/jpeg,image/webp" onChange={handlePhoto} />
                      {photo ? (
                        <>
                          <img src={photo.preview} alt="Local preview of the selected item" />
                          <span><strong>{photo.name}</strong><small>{photo.size} · Kept in this preview only</small></span>
                          <b>Change photo</b>
                        </>
                      ) : (
                        <>
                          <span className="consign-upload__icon">+</span>
                          <span><strong>Add a product photo</strong><small>JPG, PNG or WebP · stays on this device</small></span>
                          <b>Choose photo</b>
                        </>
                      )}
                    </label>
                  </fieldset>
                )}

                {step === 3 && (
                  <fieldset>
                    <legend>Take one last look.</legend>
                    <p className="consign-form__lede">Here&rsquo;s what the LoveLeeVA team would receive.</p>
                    <div className="consign-review">
                      <div className="consign-review__maker">
                        <span>Maker</span>
                        <strong>{draft.businessName || draft.makerName}</strong>
                        <small>{draft.makerName} · {draft.email}</small>
                      </div>
                      <div className="consign-review__item">
                        {photo ? <img src={photo.preview} alt="" /> : <div aria-hidden="true"><Icon name="grain" /></div>}
                        <span>
                          <small>{draft.category}</small>
                          <strong>{draft.itemName}</strong>
                          <em>{draft.story}</em>
                        </span>
                        <b>{formatMoney(numericPrice)}</b>
                      </div>
                      <div className="consign-review__split">
                        <span>Quantity <strong>{draft.quantity}</strong></span>
                        <span>Estimated maker payout <strong>{formatMoney(makerPayout)} each</strong></span>
                      </div>
                    </div>
                    <label className="consign-checkbox">
                      <input type="checkbox" name="terms" checked={draft.terms} onChange={setField} required />
                      <span>I understand this is a local UI preview, not a real consignment agreement or submission.</span>
                    </label>
                  </fieldset>
                )}

                <div className="consign-form__footer">
                  {step > 1 ? <button type="button" className="consign-text-button" onClick={() => setStep((current) => current - 1)}>Back</button> : <span />}
                  {step < 3
                    ? <button type="button" className="btn btn--primary" onClick={goForward}>Continue</button>
                    : <button type="submit" className="btn btn--primary">Save on this device</button>}
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  )
}
