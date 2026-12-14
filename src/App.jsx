import { lazy } from 'react'
import AppRoutes from './AppRoutes.jsx'

const lazyPageComponents = {
  Home: lazy(() => import('./pages/Home.jsx')),
  About: lazy(() => import('./pages/About.jsx')),
  Shop: lazy(() => import('./pages/Shop.jsx')),
  Consign: lazy(() => import('./pages/Consign.jsx')),
  Contact: lazy(() => import('./pages/Contact.jsx')),
  Customized: lazy(() => import('./pages/Customized.jsx')),
  Directory: lazy(() => import('./pages/Directory.jsx')),
  BusinessProfile: lazy(() => import('./pages/BusinessProfile.jsx')),
  Calendar: lazy(() => import('./pages/Calendar.jsx')),
  RuralDevelopment: lazy(() => import('./pages/RuralDevelopment.jsx')),
  WorkforceDevelopment: lazy(() => import('./pages/WorkforceDevelopment.jsx')),
  ExploreLeeCounty: lazy(() => import('./pages/ExploreLeeCounty.jsx')),
  LeeCountyGuide: lazy(() => import('./pages/LeeCountyGuide.jsx')),
  CumberlandGapGuide: lazy(() => import('./pages/CumberlandGapGuide.jsx')),
  SouthwestVirginiaRoadTripGuide: lazy(() => import('./pages/SouthwestVirginiaRoadTripGuide.jsx')),
  DiscoverLeeVA: lazy(() => import('./pages/DiscoverLeeVA.jsx')),
  LoreLodge: lazy(() => import('./pages/LoreLodge.jsx')),
  WoodBoardCareGuide: lazy(() => import('./pages/WoodBoardCareGuide.jsx')),
  CuttingBoardWoodGuide: lazy(() => import('./pages/CuttingBoardWoodGuide.jsx')),
  Privacy: lazy(() => import('./pages/Privacy.jsx')),
  Terms: lazy(() => import('./pages/Terms.jsx')),
  Cart: lazy(() => import('./pages/Cart.jsx')),
  Checkout: lazy(() => import('./pages/Checkout.jsx')),
  NotFound: lazy(() => import('./pages/NotFound.jsx')),
}

export default function App() {
  return <AppRoutes pageComponents={lazyPageComponents} />
}
