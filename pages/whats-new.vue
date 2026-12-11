<template>
  <div class="fl-page fl-narrow">
    <h1 class="fl-page-title">What's new</h1>
    <p class="fl-lead">
      New features and fixes in recent floccus releases, for the browser
      extension and the Android and iOS apps.
    </p>

    <p v-if="!releases.length" class="wn-empty fl-prose">
      The release notes couldn't be loaded right now. You can read them in the
      <a :href="changelogUrl" target="_blank" rel="noopener"
        >changelog on GitHub</a
      >.
    </p>

    <article
      v-for="(release, i) in releases"
      :id="release.id"
      :key="release.id"
      class="fl-card wn-release"
      :class="{ 'wn-latest': i === 0 }"
    >
      <header class="wn-head">
        <h2>
          <a :href="`#${release.id}`" class="wn-anchor"
            >Version {{ release.version }}</a
          >
        </h2>
        <span v-if="i === 0" class="wn-badge">Latest</span>
        <time v-if="release.date" :datetime="release.date" class="wn-date">{{
          formatDate(release.date)
        }}</time>
      </header>

      <section
        v-for="section in release.sections"
        :key="section.title"
        class="wn-section"
        :class="{ 'wn-summary': section.title === 'Summary' }"
      >
        <h3 v-if="section.title !== 'Summary'">
          <v-icon small :color="sectionIcon(section.title).color">{{
            sectionIcon(section.title).icon
          }}</v-icon>
          {{ section.title }}
        </h3>
        <!-- eslint-disable vue/no-v-html -- rendered from the changelog at build time -->
        <p
          v-for="(note, j) in section.notes"
          :key="`note-${j}`"
          class="fl-prose"
          v-html="note"
        />
        <ul v-if="section.items.length" class="fl-prose">
          <li v-for="(item, j) in section.items" :key="j">
            <span v-if="item.platform" class="wn-tag wn-tag-platform">{{
              item.platform
            }}</span>
            <span v-if="item.scope" class="wn-tag">{{ item.scope }}</span>
            <span v-html="item.html" />
          </li>
        </ul>
        <!-- eslint-enable vue/no-v-html -->
      </section>
    </article>

    <p v-if="releases.length" class="wn-footer">
      Looking for older releases? See the
      <a :href="changelogUrl" target="_blank" rel="noopener">full changelog</a>
      or the
      <a
        href="https://github.com/floccusaddon/floccus/releases"
        target="_blank"
        rel="noopener"
        >releases on GitHub</a
      >.
    </p>
  </div>
</template>

<script>
const SECTION_ICONS = {
  New: { icon: 'mdi-star-four-points-outline', color: 'primary' },
  Changed: { icon: 'mdi-swap-horizontal', color: 'orange darken-2' },
  Fixed: { icon: 'mdi-wrench-outline', color: 'green darken-1' },
}

export default {
  name: 'WhatsNewPage',
  data() {
    return {
      releases: process.env.changelog || [],
      changelogUrl:
        'https://github.com/floccusaddon/floccus/blob/master/CHANGELOG.md',
    }
  },
  head: {
    title: "What's new",
    meta: [
      {
        hid: 'description',
        name: 'description',
        content:
          'Floccus offers seamless cross-browser bookmarks syncing. See the new features and fixes in recent releases of the browser extension and the Android and iOS apps.',
      },
      {
        hid: 'og:title',
        property: 'og:title',
        content: "What's new - Floccus bookmarks sync",
      },
      {
        hid: 'twitter:title',
        name: 'twitter:title',
        content: "What's new - Floccus bookmarks sync",
      },
    ],
  },
  methods: {
    formatDate(date) {
      return new Date(date + 'T00:00:00Z').toLocaleDateString('en', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        timeZone: 'UTC',
      })
    },
    sectionIcon(title) {
      return (
        SECTION_ICONS[title] || { icon: 'mdi-format-list-bulleted', color: '' }
      )
    },
  },
}
</script>

<style>
.wn-release {
  margin-top: 24px;
  padding: 24px 28px;
  scroll-margin-top: 90px;
}

.wn-latest {
  border-color: #cfdcec;
  box-shadow: 0 10px 28px rgb(15 30 54 / 6%);
}

.wn-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
}

.wn-head h2 {
  font-size: 1.4rem;
  font-weight: 800;
  letter-spacing: -0.01em;
}

.v-application .wn-anchor {
  color: var(--fl-ink);
  text-decoration: none;
}

.wn-anchor:hover {
  text-decoration: underline;
}

.wn-badge {
  padding: 2px 10px;
  border-radius: 999px;
  background: var(--fl-blue-soft);
  color: var(--fl-blue);
  font-size: 0.8rem;
  font-weight: 700;
}

.wn-date {
  margin-left: auto;
  color: var(--fl-muted);
  font-size: 0.92rem;
}

.wn-section {
  margin-top: 18px;
}

.wn-section h3 {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 0.85rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--fl-muted);
  margin-bottom: 8px;
}

.wn-summary {
  padding: 12px 16px;
  border-radius: 12px;
  background: var(--fl-soft);
}

.wn-summary p:last-child,
.wn-summary ul {
  margin-bottom: 0;
}

.wn-section li {
  margin-bottom: 4px;
  line-height: 1.55;
}

.wn-tag {
  display: inline-block;
  margin-right: 4px;
  padding: 0 8px;
  border-radius: 6px;
  background: var(--fl-soft);
  border: 1px solid var(--fl-border);
  color: var(--fl-muted);
  font-size: 0.78rem;
  line-height: 1.6;
  vertical-align: 1px;
}

.wn-tag-platform {
  background: var(--fl-blue-soft);
  border-color: transparent;
  color: var(--fl-blue);
}

.wn-empty,
.wn-footer {
  margin-top: 40px;
  color: var(--fl-muted);
}

.wn-footer a {
  color: var(--fl-blue);
}

@media (max-width: 600px) {
  .wn-release {
    padding: 20px;
  }

  .wn-date {
    margin-left: 0;
    width: 100%;
  }
}
</style>
