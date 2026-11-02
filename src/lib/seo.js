export const siteOrigin = 'https://loveleeva.com'

export const seoPages = [
  {
    path: '/',
    label: 'Home',
    title: 'LoveLeeVa | Local Goods & Rural Development in Virginia',
    description: 'LoveLeeVa connects local goods, rural development, workforce pathways, and Appalachian discovery in Lee County, Virginia.',
    index: true,
  },
  {
    path: '/about',
    label: 'About LoveLeeVa',
    title: 'About LoveLeeVa | Community Development in Lee County',
    description: 'Meet LoveLeeVa and our local-first approach to goods, talent, infrastructure, tourism, and community development in Lee County, Virginia.',
    index: true,
  },
  {
    path: '/rural-development',
    label: 'Rural Development',
    title: 'Sustainable Rural Development in Virginia | LoveLeeVa',
    description: 'Explore sustainable rural development through infrastructure, workforce development, local products, tourism, and community-led growth in Virginia.',
    index: true,
  },
  {
    path: '/workforce-development',
    label: 'Workforce Development',
    title: 'Workforce Development & Technical Mentorship | LoveLeeVa',
    description: 'Explore technical mentorship, vocational education, and hands-on workforce development pathways for Lee County and rural Virginia.',
    index: true,
  },
  {
    path: '/explore-lee-county',
    label: 'Tourism in Lee County',
    title: 'U.S. Travel Guide to Lee County, Virginia | LoveLeeVa',
    description: 'Plan a U.S. road trip or getaway to Lee County, Virginia with Appalachian history, mountain scenery, local businesses, community events, and authentic Southwest Virginia experiences.',
    index: true,
  },
  {
    path: '/lee-county-virginia-guide',
    label: 'Lee County, Virginia Guide',
    title: 'Lee County, Virginia Guide: Things to Do | LoveLeeVa',
    description: 'Plan a Lee County, Virginia day with outdoor attractions, Appalachian history, local businesses, events, and practical travel tips from LoveLeeVa.',
    index: true,
  },
  {
    path: '/cumberland-gap-national-historical-park-guide',
    label: 'Cumberland Gap National Historical Park Guide',
    title: 'Cumberland Gap National Historical Park Guide | LoveLeeVa',
    description: 'Plan a Cumberland Gap visit with scenic overlooks, hiking trails, historic sites, travel tips, and local stops in Lee County, Virginia.',
    index: true,
  },
  {
    path: '/southwest-virginia-road-trip-guide',
    label: 'Southwest Virginia Road Trip Guide',
    title: 'Southwest Virginia Road Trip Guide | LoveLeeVa',
    description: 'Plan a two-day Southwest Virginia road trip through Lee County with stops at Wilderness Road, Cumberland Gap, Jonesville, and Pennington Gap.',
    index: true,
  },
  {
    path: '/discover-lee-va',
    label: 'Discover Lee VA',
    title: 'Discover Lee VA | Southwest Virginia Travel Guide',
    description: 'Meet Discover Lee VA, a locally built portal for Lee County businesses, events, Appalachian history, outdoor guides, and Southwest Virginia travel.',
    index: true,
  },
  {
    path: '/how-to-care-for-a-wooden-charcuterie-board',
    label: 'Wooden Charcuterie Board Care Guide',
    title: 'How to Oil a Wooden Charcuterie Board | LoveLeeVa',
    description: 'Learn how to clean, dry, oil, store, and protect a handcrafted wooden charcuterie board with this practical care guide from LoveLeeVa.',
    index: true,
  },
  {
    path: '/wormy-walnut-vs-red-oak-vs-maple-cutting-boards',
    label: 'Walnut vs Oak vs Maple Cutting Boards',
    title: 'Walnut vs Oak vs Maple Cutting Boards | LoveLeeVa',
    description: 'Compare wormy walnut, red oak, and maple cutting boards by grain, durability, knife feel, maintenance, and best use before you choose.',
    index: true,
  },
  {
    path: '/shop',
    label: 'Shop',
    title: 'Handmade Goods & Local Products in Virginia | LoveLeeVa',
    description: 'Shop handmade goods, homesteading products, woodworking, fiber arts, and local products rooted in Jonesville and rural Virginia.',
    index: true,
  },
  {
    path: '/directory',
    label: 'Lee County Business Directory',
    title: 'Local Businesses in Lee County, Virginia | LoveLeeVa',
    description: 'Discover Lee County shops, restaurants, lodging, services, and local products while supporting the rural Virginia local economy.',
    index: true,
  },
  {
    path: '/calendar',
    label: 'Lee County Community Calendar',
    title: 'Lee County VA Events & Community Calendar | LoveLeeVa',
    description: 'Find Lee County festivals, live music, family activities, meetings, and Appalachian events for residents and rural Virginia visitors.',
    index: true,
    hydrate: false,
  },
  {
    path: '/customized',
    label: 'Customized',
    title: 'Custom Woodworking and Engraving | LoveLeeVa',
    description: 'Request custom engraving, sizing, gift sets, and one-of-a-kind handcrafted work from LoveLeeVa in Jonesville, Virginia.',
    index: true,
  },
  {
    path: '/contact',
    label: 'Contact Us',
    title: 'Contact LoveLeeVa in Jonesville, Virginia',
    description: 'Contact LoveLeeVa in Jonesville, Virginia about local goods, custom work, collaborations, and community ideas.',
    index: true,
  },
  {
    path: '/privacy-policy',
    label: 'Privacy Policy',
    title: 'Privacy Policy | LoveLeeVa',
    description: 'Read the LoveLeeVa Privacy Policy.',
    index: true,
  },
  {
    path: '/terms',
    label: 'Terms of Service',
    title: 'Terms of Service | LoveLeeVa',
    description: 'Read the LoveLeeVa Terms of Service.',
    index: true,
  },
  {
    path: '/cart',
    label: 'Shopping Cart',
    title: 'Shopping Cart | LoveLeeVa',
    description: 'Review the handcrafted LoveLeeVa goods in your shopping cart.',
    index: false,
  },
  {
    path: '/checkout',
    label: 'Checkout',
    title: 'Checkout | LoveLeeVa',
    description: 'Complete your LoveLeeVa order.',
    index: false,
  },
]

const notFoundSeo = {
  label: 'Page Not Found',
  title: 'Page Not Found | LoveLeeVa',
  description: 'The requested LoveLeeVa page could not be found.',
  index: false,
}

export function normalizeRoutePath(pathname) {
  return pathname.replace(/\/+$/, '') || '/'
}

export function getSeoForPath(pathname) {
  const path = normalizeRoutePath(pathname)
  return seoPages.find((page) => page.path === path) ?? { ...notFoundSeo, path }
}

export function canonicalUrlForPath(pathname) {
  const path = normalizeRoutePath(pathname)
  return `${siteOrigin}${path === '/' ? '/' : `${path}/`}`
}
