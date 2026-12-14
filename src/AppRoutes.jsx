import { Suspense } from 'react'
import { Route, Routes } from 'react-router-dom'
import Nav from './components/Nav.jsx'
import Footer from './components/Footer.jsx'
import ScrollToTop from './components/ScrollToTop.jsx'
import SiteStructuredData from './components/SiteStructuredData.jsx'
import CatalogProvider from './components/CatalogProvider.jsx'
import CartProvider from './components/CartProvider.jsx'
import './App.css'
import './storefront.css'

export default function AppRoutes({ pageComponents }) {
  const {
    Home,
    About,
    Shop,
    Consign,
    Contact,
    Customized,
    Directory,
    BusinessProfile,
    Calendar,
    RuralDevelopment,
    WorkforceDevelopment,
    ExploreLeeCounty,
    LeeCountyGuide,
    CumberlandGapGuide,
    SouthwestVirginiaRoadTripGuide,
    DiscoverLeeVA,
    LoreLodge,
    WoodBoardCareGuide,
    CuttingBoardWoodGuide,
    Privacy,
    Terms,
    Cart,
    Checkout,
    NotFound,
  } = pageComponents

  return (
    <CatalogProvider>
      <CartProvider>
        <SiteStructuredData />
        <div className="site-shell">
          <a className="skip-link" href="#main-content">Skip to main content</a>
          <ScrollToTop />
          <Nav />
          <main id="main-content" tabIndex="-1">
            <Suspense fallback={<span className="sr-only" role="status">Loading page…</span>}>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/shop" element={<Shop />} />
                <Route path="/consign" element={<Consign />} />
                <Route path="/cart" element={<Cart />} />
                <Route path="/checkout" element={<Checkout />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/customized" element={<Customized />} />
                <Route path="/directory" element={<Directory />} />
                <Route path="/directory/_profile" element={<BusinessProfile />} />
                <Route path="/directory/:businessId/:businessSlug" element={<BusinessProfile />} />
                <Route path="/calendar" element={<Calendar />} />
                <Route path="/rural-development" element={<RuralDevelopment />} />
                <Route path="/workforce-development" element={<WorkforceDevelopment />} />
                <Route path="/explore-lee-county" element={<ExploreLeeCounty />} />
                <Route path="/lee-county-virginia-guide" element={<LeeCountyGuide />} />
                <Route path="/cumberland-gap-national-historical-park-guide" element={<CumberlandGapGuide />} />
                <Route path="/southwest-virginia-road-trip-guide" element={<SouthwestVirginiaRoadTripGuide />} />
                <Route path="/discover-lee-va" element={<DiscoverLeeVA />} />
                <Route path="/lore-lodge" element={<LoreLodge />} />
                <Route path="/how-to-care-for-a-wooden-charcuterie-board" element={<WoodBoardCareGuide />} />
                <Route path="/wormy-walnut-vs-red-oak-vs-maple-cutting-boards" element={<CuttingBoardWoodGuide />} />
                <Route path="/privacy-policy" element={<Privacy />} />
                <Route path="/terms" element={<Terms />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
          </main>
          <Footer />
        </div>
      </CartProvider>
    </CatalogProvider>
  )
}
