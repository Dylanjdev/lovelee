import { Link } from 'react-router-dom'
import { siteOrigin } from '../lib/seo.js'

function StructuredData({ data }) {
  const json = JSON.stringify(data).replaceAll('<', '\\u003c')

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />
}

function GuideSection({ section, index }) {
  return (
    <section className="product-guide__section" id={section.id}>
      <p className="section-label">{String(index + 1).padStart(2, '0')} / {section.label}</p>
      <h2>{section.heading}</h2>
      {section.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      {section.bullets ? (
        <ul className="product-guide__bullets">
          {section.bullets.map((item) => <li key={item}>{item}</li>)}
        </ul>
      ) : null}
      {section.steps ? (
        <ol className="product-guide__steps">
          {section.steps.map((step, stepIndex) => (
            <li key={step.title}>
              <span>{String(stepIndex + 1).padStart(2, '0')}</span>
              <div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            </li>
          ))}
        </ol>
      ) : null}
      {section.note ? (
        <aside className="product-guide__note">
          <strong>{section.note.title}</strong>
          <p>{section.note.copy}</p>
        </aside>
      ) : null}
    </section>
  )
}

export default function ProductGuidePage({ guide }) {
  const pageUrl = `${siteOrigin}/${guide.slug}/`
  const articleData = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: guide.headline,
    description: guide.lede,
    datePublished: guide.datePublished,
    dateModified: guide.dateModified,
    mainEntityOfPage: pageUrl,
    inLanguage: 'en-US',
    image: `${siteOrigin}/OG.png`,
    author: {
      '@type': 'Organization',
      name: 'LoveLeeVa',
      url: `${siteOrigin}/`,
    },
    publisher: {
      '@type': 'Organization',
      '@id': `${siteOrigin}/#organization`,
      name: 'LoveLeeVa',
      url: `${siteOrigin}/`,
      logo: {
        '@type': 'ImageObject',
        url: `${siteOrigin}/android-chrome-512x512.png`,
      },
    },
  }
  const breadcrumbData = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteOrigin}/` },
      { '@type': 'ListItem', position: 2, name: 'Shop', item: `${siteOrigin}/shop/` },
      { '@type': 'ListItem', position: 3, name: guide.breadcrumb, item: pageUrl },
    ],
  }
  const faqData = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: guide.faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: { '@type': 'Answer', text: faq.answer },
    })),
  }

  return (
    <>
      <StructuredData data={articleData} />
      <StructuredData data={breadcrumbData} />
      <StructuredData data={faqData} />

      <article className="product-guide">
        <header className={`page-hero page-hero--product-guide page-hero--${guide.slug}`}>
          <div className="page-hero__noise" aria-hidden="true" />
          <div className="product-guide__grain" aria-hidden="true"><span /></div>
          <div className="page-hero__content">
            <p className="hero__eyebrow">{guide.eyebrow}</p>
            <h1 className="page-hero__headline">{guide.headline}</h1>
            <p className="page-hero__lede">{guide.lede}</p>
          </div>
        </header>

        <div className="product-guide__body">
          <div className="product-guide__inner">
            <nav className="breadcrumb" aria-label="Breadcrumb">
              <Link to="/">Home</Link>
              <span aria-hidden="true">/</span>
              <Link to="/shop/">Shop</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">{guide.breadcrumb}</span>
            </nav>

            <div className="product-guide__layout">
              <div className="product-guide__content">
                <section className="product-guide__intro">
                  <p className="section-label">{guide.introLabel}</p>
                  <h2>{guide.introHeading}</h2>
                  {guide.intro.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                </section>

                {guide.comparison ? (
                  <section className="product-guide__section" id={guide.comparison.id}>
                    <p className="section-label">Quick Comparison</p>
                    <h2>{guide.comparison.heading}</h2>
                    <p>{guide.comparison.copy}</p>
                    <div className="product-guide__table-wrap">
                      <table className="product-guide__table">
                        <caption>{guide.comparison.caption}</caption>
                        <thead>
                          <tr>
                            {guide.comparison.columns.map((column) => (
                              <th scope="col" key={column.key}>{column.label}</th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {guide.comparison.rows.map((row) => (
                            <tr key={row.wood}>
                              {guide.comparison.columns.map((column, index) => (
                                index === 0
                                  ? <th scope="row" key={column.key}>{row[column.key]}</th>
                                  : <td key={column.key}>{row[column.key]}</td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </section>
                ) : null}

                {guide.sections.map((section, index) => (
                  <GuideSection section={section} index={index} key={section.id} />
                ))}
              </div>

              <aside className="product-guide__sidebar" aria-label="Guide summary">
                <div className="product-guide__sidebar-card">
                  <p className="section-label">At a Glance</p>
                  <h2>{guide.asideHeading}</h2>
                  <ul>
                    {guide.asideItems.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                </div>
                <nav className="product-guide__contents" aria-label="On this page">
                  <p className="section-label">On This Page</p>
                  {guide.comparison ? <a href={`#${guide.comparison.id}`}>{guide.comparison.navLabel}</a> : null}
                  {guide.sections.map((section) => <a href={`#${section.id}`} key={section.id}>{section.navLabel}</a>)}
                </nav>
              </aside>
            </div>
          </div>
        </div>

        <section className="product-guide__shop" aria-labelledby={`${guide.slug}-shop-heading`}>
          <div className="product-guide__inner product-guide__shop-inner">
            <div>
              <p className="section-label">{guide.shopLabel}</p>
              <h2 id={`${guide.slug}-shop-heading`}>{guide.shopHeading}</h2>
              <p>{guide.shopCopy}</p>
            </div>
            <div className="product-guide__shop-links">
              {guide.shopLinks.map((link) => (
                <Link to={link.to} key={link.to}>{link.label} <span aria-hidden="true">→</span></Link>
              ))}
            </div>
          </div>
        </section>

        <section className="focus-faq product-guide__faq">
          <div className="product-guide__inner focus-faq__inner">
            <div>
              <p className="section-label">{guide.faqLabel}</p>
              <h2 className="section-heading">Questions people ask.</h2>
            </div>
            <div className="focus-faq__list">
              {guide.faqs.map((faq) => (
                <details key={faq.question}>
                  <summary>{faq.question}</summary>
                  <p>{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="product-guide__related">
          <div className="product-guide__inner product-guide__related-inner">
            <div>
              <p className="section-label">Keep Learning</p>
              <h2>{guide.related.heading}</h2>
              <p>{guide.related.copy}</p>
            </div>
            <Link className="btn btn--ghost" to={guide.related.to}>{guide.related.label}</Link>
          </div>
        </section>
      </article>
    </>
  )
}
