// Fetches public usage numbers at build time, so visitors' browsers don't
// contact any third party for them. Any source that fails is left out.
import https from 'https'

const CHROME_EXTENSION_ID = 'fnaicdffflnofjppbagibeoednhnbjhg'

function getText(url, redirectsLeft = 5) {
  return new Promise((resolve, reject) => {
    const req = https.get(
      url,
      {
        headers: {
          Accept: 'application/json, text/html',
          'Accept-Language': 'en',
          'User-Agent': 'floccus.org-site-build',
        },
        timeout: 15000,
      },
      (res) => {
        if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
          res.resume()
          const next = new URL(res.headers.location, url)
          if (redirectsLeft <= 0 || next.protocol !== 'https:') {
            reject(new Error(`${url}: too many or insecure redirects`))
            return
          }
          resolve(getText(next.href, redirectsLeft - 1))
          return
        }
        if (res.statusCode !== 200) {
          res.resume()
          reject(new Error(`${url} responded with ${res.statusCode}`))
          return
        }
        let body = ''
        res.setEncoding('utf8')
        res.on('data', (chunk) => (body += chunk))
        res.on('end', () => resolve(body))
      }
    )
    req.on('timeout', () => req.destroy(new Error(`${url} timed out`)))
    req.on('error', reject)
  })
}

async function getJson(url) {
  return JSON.parse(await getText(url))
}

// The Chrome Web Store has no public API. Its detail page embeds the
// extension's data as the 'ds:0' block: [id, icon, name, rating, ratingCount,
// ..., users at index 14]. This is undocumented and may change at any time, so
// every value is checked and the whole source is dropped if anything is off.
// In the EU, the first request is redirected to Google's consent page, which
// sends clients without JavaScript straight back to the store page.
async function getChromeStats() {
  const html = await getText(
    `https://chromewebstore.google.com/detail/${CHROME_EXTENSION_ID}?hl=en`
  )
  const match = html.match(
    /AF_initDataCallback\(\{key: 'ds:0',.*?data:([\s\S]*?), sideChannel: \{\}\}\);<\/script>/
  )
  if (!match) throw new Error('data block not found')
  const item = JSON.parse(match[1])[0]
  if (!Array.isArray(item) || item[0] !== CHROME_EXTENSION_ID) {
    throw new Error('unexpected data layout')
  }
  const [rating, ratingCount, users] = [item[3], item[4], item[14]]
  if (
    typeof rating !== 'number' || rating < 1 || rating > 5 ||
    !Number.isInteger(ratingCount) || ratingCount < 1 ||
    !Number.isInteger(users) || users < 1
  ) {
    throw new Error('unexpected values')
  }
  return { users, rating, ratingCount }
}

async function getFirefoxStats() {
  const data = await getJson(
    'https://addons.mozilla.org/api/v5/addons/addon/floccus/'
  )
  const users = data.average_daily_users
  const { average: rating, count: ratingCount } = data.ratings || {}
  if (!users || !ratingCount) throw new Error('unexpected values')
  return { users, rating, ratingCount }
}

async function getGithubStars() {
  const data = await getJson('https://api.github.com/repos/floccusaddon/floccus')
  if (!data.stargazers_count) throw new Error('unexpected values')
  return data.stargazers_count
}

export default async function fetchStats() {
  const [chrome, firefox, github] = await Promise.allSettled([
    getChromeStats(),
    getFirefoxStats(),
    getGithubStars(),
  ])
  const names = ['Chrome Web Store', 'Firefox Add-ons', 'GitHub']
  ;[chrome, firefox, github].forEach((result, i) => {
    if (result.status === 'rejected') {
      // eslint-disable-next-line no-console
      console.warn(`Could not fetch ${names[i]} stats:`, result.reason.message)
    }
  })

  const stats = {}
  const stores = [
    chrome.status === 'fulfilled' && { name: 'Chrome', ...chrome.value },
    firefox.status === 'fulfilled' && { name: 'Firefox', ...firefox.value },
  ].filter(Boolean)
  if (stores.length) {
    const ratingCount = stores.reduce((sum, s) => sum + s.ratingCount, 0)
    stats.stores = stores.map((s) => s.name)
    stats.users = stores.reduce((sum, s) => sum + s.users, 0)
    stats.ratingCount = ratingCount
    // Average over all ratings, weighted by each store's number of ratings
    stats.rating =
      stores.reduce((sum, s) => sum + s.rating * s.ratingCount, 0) /
      ratingCount
  }
  if (github.status === 'fulfilled') {
    stats.githubStars = github.value
  }
  return stats
}
