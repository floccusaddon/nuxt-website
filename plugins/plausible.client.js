// Page view tracking with Plausible's manual script extension
// (script.manual.outbound-links.js, see nuxt.config.js).
//
// Plausible drops query strings from page URLs, except UTM and ref
// parameters, and custom properties need a paid Business plan. The extension
// opens /uninstall?version=x.y.z, so that page view is sent with
// utm_campaign=uninstall and utm_content=x.y.z instead: the Campaign and
// Content tabs of the Sources report then count uninstalls per version. All
// pages are tracked like the automatic script would: once per path.

function trackedSearch(path, search) {
  if (path !== '/uninstall') return search
  const query = new URLSearchParams(search)
  const version = String(query.get('version') || '')
  if (!/^\d+\.\d+\.\d+$/.test(version)) return search
  return `?utm_campaign=uninstall&utm_content=${version}`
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
    window.plausible('pageview', {
      u: `${window.location.origin}${path}${trackedSearch(path, search)}`,
    })
  }

  track(window.location.pathname, window.location.search)

  app.router.afterEach((to) => {
    const search = to.fullPath.replace(/#.*$/, '').replace(/^[^?]*/, '')
    track(to.path, search)
  })
}
