import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import {
  getApprovedBusiness,
  getBusinessDirectoryPath,
  getBusinessLogoUrl,
  isBusinessDirectoryConfigured,
} from '../lib/businessDirectory.js'
import { canonicalUrlForPath } from '../lib/seo.js'

const categoryLabels = {
  restaurants: 'Restaurant',
  shops: 'Shop',
  groceries: 'Grocery',
  lodging: 'Lodging',
  services: 'Service',
  other: 'Local Business',
}

function descriptionForBusiness(business) {
  const description = business.description?.trim()
  if (description) {
    return description.length > 155
      ? `${description.slice(0, 152).trimEnd()}…`
      : description
  }

  return `Find contact details and information for ${business.name}, a Lee County, Virginia business listed by LoveLeeVa.`
}

function titleForBusiness(name) {
  const suffix = ' | LoveLeeVa'
  const maximumNameLength = 60 - suffix.length
  const trimmedName = name.length > maximumNameLength
    ? `${name.slice(0, maximumNameLength - 1).trimEnd()}…`
    : name

  return `${trimmedName}${suffix}`
}

function setMetaContent(selector, content) {
  document.querySelector(selector)?.setAttribute('content', content)
}

export default function BusinessProfile() {
  const { businessId } = useParams()
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const [business, setBusiness] = useState(null)
  const [loadStatus, setLoadStatus] = useState('loading')
  const [logoFailed, setLogoFailed] = useState(false)

  useEffect(() => {
    const controller = new AbortController()

    async function loadBusiness() {
      setBusiness(null)
      setLogoFailed(false)

      if (!businessId) {
        setLoadStatus('not-found')
        return
      }

      if (!isBusinessDirectoryConfigured) {
        setLoadStatus('error')
        return
      }

      setLoadStatus('loading')

      try {
        const listing = await getApprovedBusiness(businessId, { signal: controller.signal })
        if (!listing) {
          setLoadStatus('not-found')
          return
        }

        setBusiness(listing)
        setLoadStatus('success')

        const canonicalPath = getBusinessDirectoryPath(listing)
        if (pathname.replace(/\/+$/, '') !== canonicalPath.replace(/\/+$/, '')) {
          navigate(canonicalPath, { replace: true })
        }
      } catch (error) {
        if (error.name !== 'AbortError') setLoadStatus('error')
      }
    }

    loadBusiness()
    return () => controller.abort()
  }, [businessId, navigate, pathname])

  useEffect(() => {
    if (!business || loadStatus !== 'success') return

    const title = titleForBusiness(business.name)
    const description = descriptionForBusiness(business)
    const canonicalUrl = canonicalUrlForPath(getBusinessDirectoryPath(business))

    document.title = title
    setMetaContent('meta[name="description"]', description)
    setMetaContent('meta[name="robots"]', 'index, follow')
    setMetaContent('meta[property="og:title"]', title)
    setMetaContent('meta[property="og:description"]', description)
    setMetaContent('meta[property="og:url"]', canonicalUrl)
    setMetaContent('meta[name="twitter:title"]', title)
    setMetaContent('meta[name="twitter:description"]', description)
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', canonicalUrl)
  }, [business, loadStatus])

  const logoUrl = business ? getBusinessLogoUrl(business.logo_path) : null
  const phoneHref = business?.phone?.replace(/(?!^\+)[^\d]/g, '')

  return (
    <>
      <section className="page-hero page-hero--directory business-profile-hero">
        <div className="page-hero__noise" aria-hidden="true" />
        <div className="page-hero__content">
          <Link className="business-profile__back" to="/directory/">
            <span aria-hidden="true">←</span> Business directory
          </Link>
          <p className="hero__eyebrow">
            {business ? categoryLabels[business.category] ?? 'Local Business' : 'Lee County Business'}
          </p>
          <h1 className="page-hero__headline">
            {business?.name ?? (loadStatus === 'not-found' ? 'Listing not found' : 'Business profile')}
          </h1>
        </div>
      </section>

      <section className="business-profile">
        <div className="business-profile__inner">
          {loadStatus === 'loading' && (
            <div className="directory-status" role="status">
              <span className="directory-status__spinner" aria-hidden="true" />
              <p>Loading business details…</p>
            </div>
          )}

          {loadStatus === 'error' && (
            <div className="directory-status directory-status--error" role="alert">
              <h2>Business details are temporarily unavailable.</h2>
              <p>Please return to the directory and try again.</p>
              <Link className="btn btn--ghost" to="/directory/">Back to directory</Link>
            </div>
          )}

          {loadStatus === 'not-found' && (
            <div className="directory-status" role="status">
              <h2>We couldn&rsquo;t find that listing.</h2>
              <p>It may have moved, or it may no longer be in the directory.</p>
              <Link className="btn btn--primary" to="/directory/">Browse all businesses</Link>
            </div>
          )}

          {loadStatus === 'success' && business && (
            <article className="business-profile__card">
              <div className="business-profile__logo">
                {logoUrl && !logoFailed ? (
                  <img
                    src={logoUrl}
                    alt={`${business.name} logo`}
                    onError={() => setLogoFailed(true)}
                  />
                ) : (
                  <span aria-hidden="true">{business.name.charAt(0).toUpperCase()}</span>
                )}
              </div>

              <div className="business-profile__details">
                <p className="directory-card__category">
                  {categoryLabels[business.category] ?? 'Local Business'}
                </p>
                <h2>About {business.name}</h2>
                {business.description && (
                  <p className="business-profile__description">{business.description}</p>
                )}

                <div className="business-profile__contact">
                  <h3>Contact &amp; location</h3>
                  <address>
                    <span>{business.address}</span>
                    {business.phone && <a href={`tel:${phoneHref}`}>{business.phone}</a>}
                    {business.business_email && (
                      <a href={`mailto:${business.business_email}`}>{business.business_email}</a>
                    )}
                  </address>
                </div>

                <div className="business-profile__actions">
                  {business.website_url && (
                    <a
                      className="btn btn--primary"
                      href={business.website_url}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Visit website <span aria-hidden="true">↗</span>
                    </a>
                  )}
                  <Link className="btn btn--ghost" to="/directory/">Back to directory</Link>
                </div>
              </div>
            </article>
          )}
        </div>
      </section>
    </>
  )
}
