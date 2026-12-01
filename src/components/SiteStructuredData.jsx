import {
  defaultSocialImage,
  siteName,
  siteOrigin,
} from '../lib/seo.js'

const siteData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${siteOrigin}/#organization`,
      name: siteName,
      alternateName: 'LoveLeeVA',
      url: `${siteOrigin}/`,
      description: 'A community-focused storefront and rural development platform serving Lee County, Virginia.',
      logo: {
        '@type': 'ImageObject',
        '@id': `${siteOrigin}/#logo`,
        url: `${siteOrigin}/android-chrome-512x512.png`,
        contentUrl: `${siteOrigin}/android-chrome-512x512.png`,
        width: 512,
        height: 512,
      },
      image: defaultSocialImage,
      telephone: '+1-276-299-1475',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Jonesville',
        addressRegion: 'VA',
        addressCountry: 'US',
      },
      areaServed: {
        '@type': 'AdministrativeArea',
        name: 'Lee County, Virginia',
      },
      sameAs: [
        'https://www.facebook.com/loveleecounty',
        'https://www.instagram.com/loveleeva/',
        'https://www.linkedin.com/company/105233053/',
      ],
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: '+1-276-299-1475',
        contactType: 'customer service',
        areaServed: 'US',
        availableLanguage: 'English',
      },
    },
    {
      '@type': 'WebSite',
      '@id': `${siteOrigin}/#website`,
      url: `${siteOrigin}/`,
      name: siteName,
      inLanguage: 'en-US',
      publisher: { '@id': `${siteOrigin}/#organization` },
    },
  ],
}

export default function SiteStructuredData() {
  const json = JSON.stringify(siteData).replaceAll('<', '\\u003c')

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />
}
