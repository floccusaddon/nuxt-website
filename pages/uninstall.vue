<template>
  <div class="fl-page fl-narrow">
    <img
      src="/undraw_heartbroken.svg"
      alt=""
      class="bye-img"
      width="260"
      height="180"
    />
    <h1 class="fl-page-title">We're sad to see you&nbsp;go!</h1>
    <p class="fl-lead">
      Thanks for giving floccus a try. Here's what you should know now that
      it's uninstalled.
    </p>

    <div class="bye-safe fl-card">
      <v-icon color="success" size="28">mdi-bookmark-check-outline</v-icon>
      <div>
        <strong>Your bookmarks are safe.</strong>
        <p>
          Uninstalling floccus doesn't delete any bookmarks in your browser.
          The copy on your server stays there as well, until you delete it
          yourself.
        </p>
      </div>
    </div>

    <h2 class="bye-h2">Did something go wrong?</h2>
    <p>
      Many problems have a quick fix. If floccus gave you an error, look it up
      in the <nuxt-link to="/faq#errors">FAQ</nuxt-link>. Duplicated
      bookmarks are usually caused by a second sync tool, like Firefox Sync or
      Chrome Sync, running alongside floccus: see
      <nuxt-link to="/guides#second-device"
        >Add another browser or device</nuxt-link
      >.
    </p>
    <div class="fl-grid fl-grid-2 mt-4">
      <a
        class="fl-card bye-opt"
        :href="issueUrl"
        target="_blank"
        rel="noopener"
      >
        <BrandIcon name="github" :size="24" />
        <span>
          <strong>Report a bug</strong>
          <span class="bye-opt-text"
            >Tell us what went wrong, so we can fix it for everyone.<template
              v-if="version"
            >
              You were using floccus {{ version }}.</template
            ></span
          >
        </span>
      </a>
      <a
        class="fl-card bye-opt"
        href="https://github.com/floccusaddon/floccus/discussions"
        target="_blank"
        rel="noopener"
      >
        <v-icon color="primary" size="24">mdi-forum-outline</v-icon>
        <span>
          <strong>Share your feedback</strong>
          <span class="bye-opt-text"
            >Missing a feature or have an idea? Start a discussion on
            GitHub.</span
          >
        </span>
      </a>
    </div>

    <h2 class="bye-h2">Cleaning up</h2>
    <p>If you're done with floccus for good, you may also want to:</p>
    <ul class="bye-list">
      <li>
        <strong>Uninstall floccus on your other devices</strong>, or they will
        keep syncing with the server.
      </li>
      <li>
        <strong>Delete the bookmarks file on your server</strong> (e.g.
        <code>bookmarks.xbel</code> in your Google Drive, Dropbox, WebDAV
        server, S3 bucket or Git repository) if you no longer need it. With
        Nextcloud Bookmarks, Linkwarden or Karakeep, your bookmarks stay in the
        app, where you can keep using them.
      </li>
      <li>
        <strong>Revoke floccus' access:</strong> remove floccus under
        <a
          href="https://myaccount.google.com/connections"
          target="_blank"
          rel="noopener"
          >Third-party connections</a
        >
        in your Google account or under
        <a
          href="https://www.dropbox.com/account/connected_apps"
          target="_blank"
          rel="noopener"
          >Connected apps</a
        >
        in Dropbox. For Nextcloud, revoke the app password in your personal
        security settings. For all other methods, delete the access token, API
        key or access key you created for floccus.
      </li>
    </ul>

    <p class="bye-back">
      Changed your mind?
      <nuxt-link :to="{ name: 'download' }">Install floccus again</nuxt-link>.
    </p>
  </div>
</template>

<script>
const ISSUE_URL =
  'https://github.com/floccusaddon/floccus/issues/new?template=bug_report.yml'

export default {
  name: 'UninstallPage',
  data() {
    return {
      // The extension opens this page with ?version=x.y.z. Only read it in
      // the browser: the page is pre-rendered without a query.
      version: null,
      issueUrl: ISSUE_URL,
    }
  },
  head: {
    title: 'Goodbye',
    meta: [
      { hid: 'description', name: 'description', content: 'Floccus has been uninstalled. Your bookmarks are safe. Here is how to get help, give feedback or clean up.' },
      { hid: 'og:title', property: 'og:title', content: 'Goodbye - Floccus bookmarks sync' },
      { hid: 'twitter:title', name: 'twitter:title', content: 'Goodbye - Floccus bookmarks sync' },
      { name: 'robots', content: 'noindex' },
    ],
  },
  mounted() {
    const version = String(this.$route.query.version || '')
    if (/^\d+\.\d+\.\d+$/.test(version)) {
      this.version = version
    }
  },
}
</script>

<style>
.bye-img {
  display: block;
  max-width: 260px;
  height: auto;
  margin-bottom: 24px;
}

.bye-safe {
  display: flex;
  gap: 16px;
  align-items: flex-start;
  margin-top: 28px;
  padding: 20px 24px;
}

.bye-safe p {
  margin: 4px 0 0;
  color: var(--fl-muted);
}

.bye-h2 {
  margin-top: 44px;
  margin-bottom: 10px;
  font-size: 1.35rem;
}

.bye-opt {
  display: flex;
  gap: 14px;
  align-items: flex-start;
  padding: 18px 20px;
  color: inherit;
  text-decoration: none;
}

.bye-opt:hover {
  border-color: #cfdcec;
}

.bye-opt-text {
  display: block;
  margin-top: 2px;
  color: var(--fl-muted);
}

.bye-list li {
  margin-top: 8px;
}

.bye-back {
  margin-top: 44px;
  color: var(--fl-muted);
}
</style>
