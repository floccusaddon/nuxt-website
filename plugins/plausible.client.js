// Page view tracking with Plausible's manual script extension
// (script.manual.outbound-links.js, see nuxt.config.js).
//
// Plausible drops query strings from page URLs, except UTM and ref
// parameters. The extension opens /uninstall?version=x.y.z, so on that page
// the version is sent as the custom property "version". All other pages are
// tracked like the automatic script would: once per path.

function pageProps(path, query) {
  if (path !== '/uninstall') return null
  const version = String(query.get('version') || '')
  return /^\d+\.\d+\.\d+$/.test(version) ? { version } : null
}

export default ({ app }) => {
  window.plausible =
    window.plausible ||
    function () {
      ;(window.plausible.q = window.plausible.q || []).push(arguments)
    }

  let lastPath = null
  const track = (rawPath, search) => {
    // The static host serves /faq and /faq/ alike: count them as one page.
    const path = rawPath.replace(/(.)\/+$/, '$1')
    // Like the automatic script, ignore query and hash changes on a page.
    if (path === lastPath) return
    lastPath = path
    const options = { u: `${window.location.origin}${path}${search}` }
    const props = pageProps(path, new URLSearchParams(search))
    if (props) options.props = props
    window.plausible('pageview', options)
  }

  track(window.location.pathname, window.location.search)

  app.router.afterEach((to) => {
    const search = to.fullPath.replace(/#.*$/, '').replace(/^[^?]*/, '')
    track(to.path, search)
  })
}
