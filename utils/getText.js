// Fetches a URL over HTTPS at build time and resolves with the response body.
import https from 'https'

export function getText(url, redirectsLeft = 5) {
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
