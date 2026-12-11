// Fetches floccus' CHANGELOG.md at build time and turns the most recent
// releases into data for the "What's new" page. Unreleased entries ("## []")
// and pre-releases are left out. If the fetch fails, the page links to GitHub.
import MarkdownIt from 'markdown-it'
import { getText } from './getText'

const CHANGELOG_URL =
  'https://raw.githubusercontent.com/floccusaddon/floccus/master/CHANGELOG.md'
const MAX_RELEASES = 25

const md = new MarkdownIt({ linkify: true })

const PLATFORMS = {
  native: 'Android & iOS',
  'native app': 'Android & iOS',
  android: 'Android',
  'android app': 'Android',
  ios: 'iOS',
  browser: 'Browser',
  chrome: 'Chrome',
}

const SECTION_TITLES = {
  summary: 'Summary',
  new: 'New',
  added: 'New',
  changed: 'Changed',
  fixed: 'Fixed',
  fixes: 'Fixed',
}

function renderInline(text) {
  // Link GitHub @mentions to the person's profile
  const withMentions = text.replace(
    /(^|[\s(])@([A-Za-z0-9](?:[A-Za-z0-9-]{0,38}))\b/g,
    '$1[@$2](https://github.com/$2)'
  )
  return md
    .renderInline(withMentions)
    .replace(/<a href=/g, '<a target="_blank" rel="noopener" href=')
}

// "[native] fix(Git): Trust an accepted push" ->
// { platform: 'Android & iOS', scope: 'Git', html: 'Trust an accepted push' }
function parseItem(line) {
  let text = line.trim()
  let platform = null
  const platformMatch = text.match(/^\[([^\]]+)\]\s*/)
  if (platformMatch && PLATFORMS[platformMatch[1].toLowerCase()]) {
    platform = PLATFORMS[platformMatch[1].toLowerCase()]
    text = text.slice(platformMatch[0].length)
  }
  let scope = null
  const prefixMatch = text.match(
    /^(?:feat|fix|enh|perf|chore|refactor|ios|android)(?:\(([^)]*)\))?!?:\s*/i
  )
  if (prefixMatch) {
    // Drop method names like "Diff#findChain"
    scope = prefixMatch[1] ? prefixMatch[1].split('#')[0].trim() : null
    text = text.slice(prefixMatch[0].length)
  }
  text = text.charAt(0).toUpperCase() + text.slice(1)
  return { platform, scope, html: renderInline(text) }
}

function versionId(version) {
  return 'v' + version.replace(/[^0-9A-Za-z]+/g, '-')
}

export function parseChangelog(markdown) {
  const releases = []
  let release = null
  let section = null

  const startSection = (title) => {
    section = { title, items: [], notes: [] }
    release.sections.push(section)
  }

  for (const rawLine of markdown.split('\n')) {
    const line = rawLine.trim()
    const releaseMatch = line.match(/^##\s+\[?v?([^\]\s]*)\]?\s*(?:-\s*(\S+))?/)
    if (/^##\s/.test(line) && releaseMatch) {
      release = {
        version: releaseMatch[1],
        date: releaseMatch[2] || null,
        sections: [],
      }
      section = null
      releases.push(release)
      continue
    }
    if (!release || !line) continue

    const sectionMatch = line.match(/^###\s+(.*)$/)
    if (sectionMatch) {
      const name = sectionMatch[1].trim()
      startSection(SECTION_TITLES[name.toLowerCase()] || name)
      continue
    }

    // e.g. "(Summary: Many sync fixes)" below a section heading
    const summaryMatch = line.match(/^\(?Summary:\s*(.*?)\)?$/i)
    if (summaryMatch) {
      const summary = { title: 'Summary', items: [], notes: [] }
      summary.notes.push(renderInline(summaryMatch[1]))
      release.sections.unshift(summary)
      continue
    }

    if (!section) startSection('Changes')
    const itemMatch = line.match(/^[-*]\s+(.*)$/)
    if (itemMatch) {
      section.items.push(parseItem(itemMatch[1]))
    } else if (section.title === 'Summary' || /^\(.*\)$/.test(line)) {
      section.notes.push(renderInline(line.replace(/^\((.*)\)$/, '$1')))
    } else {
      // Some older entries list changes without bullet points
      section.items.push(parseItem(line))
    }
  }

  return releases
    .filter((r) => /^\d+\.\d+\.\d+$/.test(r.version))
    .map((r) => ({
      ...r,
      id: versionId(r.version),
      sections: r.sections.filter((s) => s.items.length || s.notes.length),
    }))
    .filter((r) => r.sections.length)
}

export default async function fetchChangelog() {
  try {
    const releases = parseChangelog(await getText(CHANGELOG_URL))
    if (!releases.length) throw new Error('no releases found')
    return releases.slice(0, MAX_RELEASES)
  } catch (e) {
    // eslint-disable-next-line no-console
    console.warn('Could not fetch changelog:', e.message)
    return []
  }
}
