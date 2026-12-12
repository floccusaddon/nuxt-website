// Fetches the latest public post of the floccus Mastodon account at build
// time, so visitors' browsers don't contact fosstodon.org for it. If the fetch
// fails, the home page shows a fallback text instead.
import { getText } from './getText'

const INSTANCE = 'https://fosstodon.org'
const ACCOUNT = 'floccus'

export default async function fetchMastodon() {
  try {
    const account = JSON.parse(
      await getText(`${INSTANCE}/api/v1/accounts/lookup?acct=${ACCOUNT}`)
    )
    if (!/^\d+$/.test(String(account.id))) throw new Error('no account id')
    const statuses = JSON.parse(
      await getText(
        `${INSTANCE}/api/v1/accounts/${account.id}/statuses?exclude_replies=true&exclude_reblogs=true&limit=10`
      )
    )
    const status = statuses.find(
      (s) =>
        s.visibility === 'public' &&
        !s.sensitive &&
        !s.spoiler_text &&
        typeof s.content === 'string' &&
        s.content.trim()
    )
    if (!status) throw new Error('no public post found')
    return {
      html: status.content.replace(
        /<a href=/g,
        '<a target="_blank" rel="noopener" href='
      ),
      url: status.url,
      date: status.created_at,
    }
  } catch (e) {
    // eslint-disable-next-line no-console
    console.warn('Could not fetch Mastodon post:', e.message)
    return null
  }
}
