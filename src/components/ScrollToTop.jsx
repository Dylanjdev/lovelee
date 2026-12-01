import { useEffect, useMemo, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import {
  canonicalUrlForPath,
  getSeoForPath,
  robotsContentForPage,
} from '../lib/seo.js'

function syncMeta(selector, attribute, value, content) {
  let element = document.querySelector(selector)

  if (!content) {
    element?.remove()
    return
  }

  if (!element) {
    element = document.createElement('meta')
    element.setAttribute(attribute, value)
    document.head.appendChild(element)
  }

  element.setAttribute('content', content)
}

export default function ScrollToTop() {
  const { pathname, hash } = useLocation()
  const isFirstRender = useRef(true)
  const pageSeo = useMemo(() => getSeoForPath(pathname), [pathname])

  useEffect(() => {
    const canonicalUrl = pageSeo.canonical === false
      ? null
      : canonicalUrlForPath(pageSeo.path)
    const setMetaContent = (selector, content) => {
      document.querySelector(selector)?.setAttribute('content', content)
    }

    document.title = pageSeo.title
    setMetaContent('meta[name="description"]', pageSeo.description)
    setMetaContent('meta[name="robots"]', robotsContentForPage(pageSeo))
    setMetaContent('meta[property="og:type"]', pageSeo.type || 'website')
    setMetaContent('meta[property="og:title"]', pageSeo.title)
    setMetaContent('meta[property="og:description"]', pageSeo.description)
    setMetaContent('meta[name="twitter:title"]', pageSeo.title)
    setMetaContent('meta[name="twitter:description"]', pageSeo.description)
    syncMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl)
    syncMeta(
      'meta[property="article:published_time"]',
      'property',
      'article:published_time',
      pageSeo.type === 'article' ? pageSeo.publishedTime : null,
    )
    syncMeta(
      'meta[property="article:modified_time"]',
      'property',
      'article:modified_time',
      pageSeo.type === 'article' ? pageSeo.modifiedTime : null,
    )

    let canonicalLink = document.querySelector('link[rel="canonical"]')
    if (!canonicalUrl) {
      canonicalLink?.remove()
    } else if (!canonicalLink) {
      canonicalLink = document.createElement('link')
      canonicalLink.setAttribute('rel', 'canonical')
      document.head.appendChild(canonicalLink)
    }
    canonicalLink?.setAttribute('href', canonicalUrl)

    window.history.scrollRestoration = 'manual'
    const scrollFrame = window.requestAnimationFrame(() => {
      if (hash) {
        document.getElementById(hash.slice(1))?.scrollIntoView({ block: 'start' })
      } else {
        window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
      }
    })

    if (isFirstRender.current) {
      isFirstRender.current = false
      return undefined
    }

    const focusFrame = window.requestAnimationFrame(() => {
      document.getElementById('main-content')?.focus({ preventScroll: true })
    })

    return () => {
      window.cancelAnimationFrame(scrollFrame)
      window.cancelAnimationFrame(focusFrame)
    }
  }, [hash, pathname, pageSeo])

  return (
    <span className="sr-only" role="status" aria-live="polite" aria-atomic="true">
      {pageSeo.label} page loaded
    </span>
  )
}
