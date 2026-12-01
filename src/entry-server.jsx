import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router'
import AppRoutes from './AppRoutes.jsx'
import serverPageComponents from './server-page-components.jsx'

export function render(url) {
  return renderToString(
    <StaticRouter location={url}>
      <AppRoutes pageComponents={serverPageComponents} />
    </StaticRouter>,
  )
}
