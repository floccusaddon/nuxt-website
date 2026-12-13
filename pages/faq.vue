<template>
  <div class="fl-page fl-narrow">
    <h1 class="fl-page-title">Frequently Asked Questions</h1>
    <p class="fl-lead">
      Quick answers about platforms, privacy, syncing and error messages.
    </p>

    <v-text-field
      v-model="searchQuery"
      append-icon="mdi-magnify"
      class="mt-6"
      label="Search questions..."
      clearable
    />

    <nav v-if="!searching" class="faq-toc" aria-label="FAQ sections">
      <a
        v-for="group in shownGroups"
        :key="group.id"
        :href="`#${group.id}`"
        @click.prevent="scrollTo(group.id)"
        ><v-icon small color="primary">{{ group.icon }}</v-icon
        >{{ group.title }}</a
      >
    </nav>

    <section
      v-for="group in shownGroups"
      :id="group.id"
      :key="group.id"
      class="faq-group"
    >
      <h2 class="faq-group-title">{{ group.title }}</h2>
      <div
        v-for="faq in group.faqs"
        :id="faq.id"
        :key="faq.id"
        class="fl-card faq"
        :class="{ 'faq-open': faq.show }"
      >
        <div class="faq-head">
          <button
            class="faq-toggle"
            :aria-expanded="faq.show ? 'true' : 'false'"
            @click="toggle(faq)"
          >
            <span class="faq-question">{{ faq.question }}</span>
            <v-icon class="faq-chevron">mdi-chevron-down</v-icon>
          </button>
          <a
            class="faq-link"
            :href="`#${faq.id}`"
            :title="copied === faq.id ? 'Link copied' : 'Copy link to this question'"
            :aria-label="`Copy link to: ${faq.question}`"
            @click.prevent="copyLink(faq)"
            ><v-icon small>{{
              copied === faq.id ? 'mdi-check' : 'mdi-link-variant'
            }}</v-icon></a
          >
        </div>
        <v-expand-transition>
          <div v-show="faq.show">
            <!-- eslint-disable-next-line vue/no-v-html -->
            <div class="faq-answer fl-prose" v-html="$md.render(faq.answer)" />
          </div>
        </v-expand-transition>
      </div>
    </section>

    <p v-if="shownGroups.length === 0" class="faq-empty">
      No questions match your search.
    </p>

    <div class="faq-footer">
      <p>
        Have a problem with floccus that isn't covered here? Check the
        <nuxt-link to="/guides">guides</nuxt-link> or
        <nuxt-link to="/support">get support</nuxt-link>.
      </p>
      <p>
        How does floccus deal with your personal data?
        <nuxt-link to="/privacy">Privacy policy</nuxt-link> ·
        <nuxt-link to="/license">License</nuxt-link>
      </p>
    </div>
  </div>
</template>

<script>
const GROUPS = [
  {
    id: 'platforms',
    title: 'Browsers and devices',
    icon: 'mdi-devices',
    faqs: ['browsers', 'android', 'ios', 'firefox-android', 'orion', 'other-sync-tools'],
  },
  {
    id: 'privacy-security',
    title: 'Privacy and security',
    icon: 'mdi-shield-lock-outline',
    faqs: ['usage-data', 'e2ee', 'encryption-details', 'credentials'],
  },
  {
    id: 'bookmarks-links',
    title: 'Bookmarks and links',
    icon: 'mdi-bookmark-outline',
    faqs: ['backup-bookmarks', 'non-http-urls', 'browser-internal-urls', 'ignored-bookmarks', 'firefox-tags', 'firefox-separators', 'missing-toplevel-folders'],
  },
  {
    id: 'sync-behavior',
    title: 'Sync behavior',
    icon: 'mdi-sync',
    faqs: ['notify-only', 'scheduled'],
  },
  {
    id: 'errors',
    title: 'Error messages',
    icon: 'mdi-alert-circle-outline',
    faqs: ['failsafe', 'e030', 'e034', 'e035', 'e048', 'git-401', 'linkwarden-404', 'google-oauth-error'],
  },
]

export default {
  name: 'FaqPage',
  data() {
    const ret = {
      searchQuery: '',
      copied: null,
      faqs: [
        {
          id: 'browsers',
          question: 'Which browsers are supported by floccus?',
          answer: `Currently floccus supports Chromium, Google Chrome, Mozilla Firefox, Microsoft Edge, Opera, Brave, Vivaldi and Orion. Safari is currently not supported, but on iPhone and iPad you can use the floccus iOS app or Orion browser. The following browsers support floccus on Android: WebLibre (Gecko-based), Cromite Browser, Titanium Browser and Microsoft Edge for Android Canary.`,
        },
        {
          id: 'android',
          question: 'How can I access my bookmarks on my Android phone?',
          answer: `A Floccus Android app is available [from the Downloads page](/download).

For technical reasons, the app does not sync your bookmarks with your mobile browser, but makes them available directly in the app itself instead. You can share links from your browser or other apps to the floccus app for bookmarking and open your bookmarks in your favorite browser.

Alternatively you can install the floccus browser extension in your mobile browser, if it supports extensions. We know of the following browsers that support floccus on Android: WebLibre (Gecko-based), Microsoft Edge for Android Canary, Cromite Browser, Titanium Browser.`,
        },
        {
          id: 'ios',
          question: 'How can I access my bookmarks on my iPhone or iPad?',
          answer: `A Floccus iOS app is available [from the App Store](https://apps.apple.com/us/app/floccus/id1626998357), see also the [Downloads page](/download).

Just like on Android, the app does not sync your bookmarks with Safari or other mobile browsers, but makes them available directly in the app itself instead. You can share links from Safari or other apps to the floccus app for bookmarking and open your bookmarks in your favorite browser.

Alternatively you can install the floccus browser extension in your mobile browser, if it supports extensions. We know of the following browsers that support floccus on iOS: Orion.`,
        },
        {
          id: 'firefox-android',
          question: 'When will floccus be available for Firefox on Android?',
          answer: `Floccus is not supported in Firefox for Android yet. Floccus requires specific bookmarks APIs, which have not been implemented in Firefox for Android so far. Once they are available, floccus will support it.

In the meantime you can use the [floccus Android app](/download), or the WebLibre browser, an Android browser based on Gecko that supports floccus.`,
        },
        {
          id: 'e2ee',
          question:
            'Does floccus sync my bookmarks with end-to-end encryption?',
          answer: `Floccus offers multiple sync methods. Only the WebDAV, S3, Google Drive and Dropbox options allow setting an encryption password to sync with end-to-end encryption. Syncing via Nextcloud Bookmarks, Linkwarden, Karakeep or Git is not possible in end-to-end encrypted fashion with floccus.`,
        },
        {
          id: 'encryption-details',
          question: 'How does the end-to-end encryption work?',
          answer: `When you set a passphrase in a profile that syncs via WebDAV, S3, Google Drive or Dropbox, floccus encrypts the whole bookmarks file on your device before uploading it, and decrypts it on your device after downloading it. Your passphrase is never sent to the server.

**What is encrypted:** The entire contents of the bookmarks file: all titles, URLs and the folder structure.

**What is not encrypted:** The server can still see the name and path of the bookmarks file, its size and when it was changed. While syncing, floccus also creates a lock file next to it (e.g. \`bookmarks.xbel.lock\`), which contains no bookmark data.

**How it works:** Floccus uses AES-256 in GCM mode, via the Web Crypto API built into your browser. The key is derived from your passphrase with PBKDF2 (SHA-256, 250,000 iterations). Every time the file is uploaded, floccus generates a new random salt and initialization vector. The encrypted file is stored as JSON containing the ciphertext and the salt.

**Choosing a passphrase:** The encryption is only as strong as your passphrase, so choose a long one that you don't use anywhere else. Use exactly the same passphrase on all your devices. Floccus stores the passphrase in the profile settings on each device, and it is included when you export your profiles, so keep exported profile files safe.

**If you lose your passphrase:** Nobody can decrypt the file on the server without it, not even the floccus developers. Your bookmarks are still in the browsers you synced, though. Set a new passphrase on all your devices, delete the bookmarks file on the server, and sync on the device with the most up-to-date bookmarks to upload them again. Make a backup of your bookmarks before you do this.`,
        },
        {
          id: 'firefox-tags',
          question: 'Does floccus support bookmarks tags in Firefox?',
          answer:
            'Unfortunately not, Mozilla has not yet added an API for interacting with native tags. However, floccus will not touch your tags.',
        },

        {
          id: 'firefox-separators',
          question: 'Does floccus support separators in Firefox?',
          answer:
            "Yes. Separators are synced even to browsers that don't support them natively, using bookmarks as substitutes.",
        },

        {
          id: 'browser-internal-urls',
          question: 'How are browser-internal URLs treated?',
          answer:
            'Browser-internal URLs like `chrome://`, `edge://` and `about:` URLs, as well as links to extension pages (`chrome-extension://` and `moz-extension://`), are only synced with WebDAV, S3, Google Drive, Dropbox or Git. With all other sync methods they are ignored and left alone.\n' +
            '\n' +
            'These links usually only work in the browser family they belong to, so e.g. `chrome://` links are only useful between Chromium-based browsers. Since v5.14, `edge://` links are synced as `chrome://` links, so they work between Edge and other Chromium-based browsers.',
        },
        {
          id: 'backup-bookmarks',
          question: 'How can I back up my bookmarks?',
          answer: `Floccus keeps a full copy of your bookmarks on every synced device, so you don't lose them if you lose access to your server. It's still a good idea to export a backup now and then, e.g. before changing your sync settings or triggering a sync from scratch.

**In the floccus Android and iOS app:** Open the profile, tap the menu (⋮) in the top right and choose "Options". Under "Mobile settings", tap "Export Bookmarks". The app saves the bookmarks of this profile as an HTML file and opens the share dialog, where you can save the file to your device or a cloud drive, or send it somewhere else. Repeat this for each profile. You can import the HTML file into any major browser.

Note that "Import/Export Profiles" in the app menu only exports your profile settings, not your bookmarks.

**Importing a backup into the app again:** Open the profile and navigate to the folder that the bookmarks should end up in. Tap the plus button in the bottom right, then the import button (the arrow icon next to the buttons for adding a bookmark or a folder). In the "Import bookmarks" dialog, tap "Import bookmarks" and pick the HTML file. This also works with HTML files exported from a desktop browser.

The imported bookmarks and folders are added to the current folder; nothing is replaced or removed. Bookmarks that are already in the profile are not skipped, so importing a backup into a profile that still has its bookmarks will give you duplicates. The imported bookmarks are uploaded to the server with the next sync.

**In your desktop browser:** Use the browser's own export feature, which saves all your bookmarks as an HTML file:

- [Google Chrome](https://support.google.com/chrome/answer/96816) (see "Move or export bookmarks to another browser"; this works the same in other Chromium-based browsers)
- [Mozilla Firefox](https://support.mozilla.org/kb/export-firefox-bookmarks-to-backup-or-transfer)
- Microsoft Edge: Open the favorites with Ctrl+Shift+O, click the "More options" button (…) and choose "Export favorites".`,
        },
        {
          id: 'non-http-urls',
          question: 'How are non-HTTP URLs treated?',
          answer:
            'Nextcloud Bookmarks currently only supports `http(s):`, `ftp:` and `javascript:` links, URLs with any other schemes are ignored and left alone, when syncing via Nextcloud Bookmarks.\n' +
            '\n' +
            'When syncing via WebDAV, S3, Google Drive, Dropbox or Git, `http(s):`, `ftp:`, `data:`, `file:`, `javascript:`, browser-internal links (e.g. `chrome:`, `edge:`, `about:`, `chrome-extension:`, `moz-extension:`) and, since v5.14, custom protocol links registered by websites or extensions (`web+…:` and `ext+…:`, e.g. the `ext+container:` links of Firefox Multi-Account Containers) are supported.' +
            '\n\n' +
            'When syncing via Linkwarden, only `http(s):`, `ftp:` and `javascript:` links are supported. When syncing via Karakeep, only `http(s):` links are supported.',
        },
        {
          id: 'ignored-bookmarks',
          question:
            "Floccus says 'N bookmarks were left out of the last sync'. How do I find out which ones?",
          answer: `These bookmarks have URLs that your sync method does not support (see [How are non-HTTP URLs treated?](#non-http-urls) for which URLs each sync method accepts). Floccus leaves them alone: they stay in your browser, but are not synced to the server.

To see which bookmarks were left out:

1. Open the settings of the profile and go to the "Dangerous actions" section.
2. Under "Download logs", click "Full logs". Don't use "Redacted logs": they replace bookmark titles and URLs with hashes, so you won't be able to tell which bookmarks are affected.
3. Open the downloaded file in a text editor and search for \`does not accept\`. You will find a line like \`Ignoring 3 local bookmarks the server does not accept:\`, followed by a list with the \`id\`, \`title\` and \`url\` of each bookmark that was left out.

The log only keeps the most recent entries, so trigger a sync first if you can't find the line. If a lot of bookmarks were left out, the list may be cut off at the end, marked with "more characters truncated". If you want these bookmarks to be synced, you can either switch to a sync method that supports their URLs, e.g. WebDAV, S3, Google Drive, Dropbox or Git, or change their URLs to a supported format.`,
        },
        {
          id: 'notify-only',
          question:
            'Can floccus tell me about changes instead of syncing automatically?',
          answer:
            "Yes. Since v5.13, you can enable 'Only notify me about changes' in the sync behavior settings of a profile. Floccus will then only check for changes instead of syncing. When there is something to sync, the profile shows how many changes are waiting and the floccus icon gets a yellow badge, and you decide when to sync. Optionally, floccus can also show a system notification. This option is only available in the browser extension, not in the Android and iOS app. See the guide on [choosing a sync strategy](/guides#strategies) for more details.",
        },
        {
          id: 'usage-data',
          question: 'Does floccus track usage data at all?',
          answer:
            "No. Floccus does not collect any usage data and contains no analytics. The only network traffic initiated by floccus is syncing your bookmarks to the server of your choosing. That's it.\n\nIf you sync with Nextcloud Bookmarks, you can opt in to sending statistics about which of your bookmarks you click to your own Nextcloud server, so the Bookmarks app can sort by them. This is off unless you enable it, and the data only goes to your Nextcloud.",
        },
        {
          id: 'credentials',
          question: 'How does floccus treat my cloud credentials?',
          answer: `As Floccus uses OAuth to connect to your Google Drive, it doesn't know and doesn't record your Google password. Instead, floccus stores an authentication token which can only be used to create new files and change the files created with the same token in your Google Drive. Not even floccus can access any other data stored in your Google services.

Dropbox works the same way: floccus uses OAuth to connect to your Dropbox and never sees your Dropbox password.

For Nextcloud you have the option to use your normal account password, or create a dedicated app token that you can revoke at any time.

For Linkwarden and Karakeep you need to generate a dedicated access token (API key) in their settings, your account password is not used.

For Git you can use your password, but it is recommended to use a dedicated access token from your Git hosting provider.

For WebDAV, only a normal password can be used.

For S3 you need an access key ID and secret access key. It is recommended to create a dedicated access key that can only access the bucket you use for floccus.

Floccus only stores the data you provide in your browser and doesn't send them anywhere. The aforementioned access credentials are thus as secure as your browser, by default.`,
        },
        {
          id: 'other-sync-tools',
          question:
            'I am currently using a different tool to sync my browser data. Can I use this with floccus?',
          answer:
            'No, any other sync tool affecting your browser bookmarks will lead to duplication and possibly corrupt data. Please disable any active browser syncing tool before using floccus.',
        },
        {
          id: 'missing-toplevel-folders',
          question:
            'Some of my topmost folders are missing in one of my browsers. How can I avoid this?',
          answer: `Browsers usually do not allow you to create items in the toplevel root folder (/), that space is reserved for special folders like Mobile bookmarks, Bookmarks bar, Other bookmarks. Any attempts by floccus to create items inside the root folder will fail. The intention is that the built-in Sync mechanism of the browser vendor or some other native browser process will create and manage these folders, so it's by design that extensions are not able to write to it.

If you are missing some toplevel folders on a browser, try setting a different local folder to sync to in the floccus settings. E.g. instead of syncing to the absolute root folder, sync to a folder one level deeper, like Bookmarks Bar on Desktop or Mobile Bookmarks on mobile.`,
        },
        {
          id: 'scheduled',
          question:
            "Floccus suddenly shows status as 'Scheduled' and tells me to wait without doing anything. What can I do?",
          answer: `Floccus employs a locking mechanism to avoid manipulating data on the server from two browsers at the same time. Sometimes, when closing a browser while floccus is syncing, this lock is not removed. On the next browser start floccus will then wait for the lock to be released and will tell you to wait while it's doing nothing.

If the lock isn't released, floccus should override it after 15 minutes (when syncing via WebDAV, S3, Google Drive, Dropbox or Git) and finally start syncing again. If this doesn't happen for you, please have a look at the issues section on the floccus github repository and perhaps file a new issue there.`,
        },
        {
          id: 'e048',
          question:
            "I'm seeing 'E048: Failed to map ID' errors. What can I do?",
          answer: `This error indicates that something went wrong during the sync. The developers are aware of these errors and are working on fixing all instances of them. In the meantime you can try to trigger a sync from scratch in the settings of the profile that errored. Make sure you have a backup of your bookmarks before you do this, and check your bookmarks for deleted bookmarks that may have come back. You can be sure that nothing will be deleted in this step, though.`,
        },
        {
          id: 'e035',
          question:
            "I'm seeing 'E035: Failed to create bookmark on the server' errors. What can I do?",
          answer: `This error can happen with older versions of Nextcloud Bookmarks. An update to the latest version should fix this. If it doesn't, please file an issue on the floccus or Nextcloud Bookmarks github repositories.`,
        },
        {
          id: 'linkwarden-404',
          question:
            "I'm seeing 404 errors with the Linkwarden sync method. What can I do?",
          answer: `This error can happen with older versions of Linkwarden. An update to the latest version should fix this. If it doesn't, please file an issue on the floccus github repository.`,
        },
        {
          id: 'git-401',
          question:
            'I am receiving a 401 HTTP error when trying to set up Floccus with Git. What can I do?',
          answer: `Most Git hosting providers don't accept your account password for Git over HTTPS, especially if you have two-factor authentication enabled. Create a personal access token with read and write access to the repository contents and enter it in floccus instead of your password. The steps vary depending on the service you are using; [this discussion on GitHub](https://github.com/floccusaddon/floccus/discussions/1655) has instructions for common providers.`,
        },
        {
          id: 'e034',
          question:
            "I'm seeing 'E034: Remote bookmarks file is unreadable.' errors. What can I do?",
          answer: `Floccus could not read the bookmarks file on the server. The most common causes are:

- The file on the server is encrypted, but no passphrase is set in this profile. Set the same passphrase that you use on your other devices.
- The file format set in this profile (XBEL or HTML) does not match the format of the file on the server. Use the same format on all devices.
- The file is incomplete, e.g. because you shut down your computer while floccus was uploading it.

If the profile settings are correct and the file is incomplete, you can delete the file on the server and trigger a sync with floccus, ideally on the device that you last made changes on. Floccus will then re-upload the whole file. Make sure you have a backup of your bookmarks before you do this.`,
        },
        {
          id: 'e030',
          question:
            "I'm seeing 'E030: Failed to decrypt bookmarks file.' errors. What can I do?",
          answer: `Floccus could not decrypt the bookmarks file on the server. Most often this means that the passphrase set in this profile is different from the one used on your other devices. Make sure all devices use exactly the same passphrase.

The file may also be incomplete, e.g. because you shut down your computer while floccus was uploading it. If you are sure the passphrase is correct, you can delete the file on the server and trigger a sync with floccus, ideally on the device that you last made changes on. Floccus will then re-upload the whole file. Make sure you have a backup of your bookmarks before you do this.`,
        },
        {
          id: 'orion',
          question: "Can I use floccus on Kagi's Orion browser?",
          answer: `Yes, since floccus v5.6 you should be able to install the extension from the Chrome Web Store. (You may have to restart the browser once before it starts working.)`,
        },
        {
          id: 'google-oauth-error',
          question:
            "When logging in with Google, I get the following error: 'You can't sign in to this app because it doesn't comply with Google's OAuth 2.0 policy for keeping apps secure.' What can I do?",
          answer: `You're likely using a browser that is not supported by Google's OAuth login service, e.g. Ungoogled Chromium is such a browser. Unfortunately, you cannot work around this by exporting a profile from a supported browser, since Google logins cannot be transferred between devices and imported Google Drive profiles need you to log in again. Please use a different sync method in this browser, e.g. Dropbox, WebDAV, S3 or Git.`,
        },
        {
          id: 'failsafe',
          question:
            "I get the following error: 'Failsafe: The current sync run would delete x% of your local/remote links in this profile.'",
          answer: `The error means that floccus' failsafe has kicked in, which prevents floccus from unintended deletion of too much data (or unintended duplication). By default, floccus refuses to delete more than 20% of your links or to add more than 20% to your links count in one go. This may happen because somehow the file on your server got emptied or you deleted a lot of bookmarks (or tabs) in one go on the current or a different device.

First, decide which side has the correct set of bookmarks: this browser or the server. Make a backup of your bookmarks before you continue.

1. Go to the settings of the profile, disable the failsafe and click "Save".
2. In the floccus panel, open the dropdown of the profile and choose:
   - **"Push up once"** if the bookmarks in this browser are correct. This replaces the bookmarks on the server with the ones in this browser.
   - **"Pull down once"** if the bookmarks on the server are correct. This replaces the bookmarks in this browser with the ones on the server.
3. Once the sync has finished, enable the failsafe again in the profile settings.

Your sync strategy stays unchanged, and normal syncs should succeed again without the failsafe kicking in. See the guide on [choosing a sync strategy](/guides#strategies) for more on "Push up once" and "Pull down once".
`,
        },
      ].map((faq) => ({ ...faq, show: false })),
    }
    return ret
  },
  head: {
    title: 'Frequently Asked Questions',
    meta: [
      {
        hid: 'description',
        name: 'description',
        content:
          'Floccus offers seamless cross-browser bookmarks syncing, here you can find all the answers to your questions.',
      },
      {
        hid: 'og:title',
        property: 'og:title',
        content: 'Frequently Asked Questions - Floccus bookmarks sync',
      },
      {
        hid: 'twitter:title',
        name: 'twitter:title',
        content: 'Frequently Asked Questions - Floccus bookmarks sync',
      },
    ],
  },
  computed: {
    searching() {
      return Boolean(this.searchQuery && this.searchQuery.trim())
    },
    shownGroups() {
      const byId = Object.fromEntries(this.faqs.map((faq) => [faq.id, faq]))
      const queries = this.searching
        ? this.searchQuery.toLowerCase().trim().split(/\s+/)
        : []
      const matches = (faq) =>
        queries.every((q) => faq.question.toLowerCase().includes(q)) ||
        queries.every((q) => faq.answer.toLowerCase().includes(q))
      return GROUPS.map((group) => ({
        ...group,
        faqs: group.faqs.map((id) => byId[id]).filter(matches),
      })).filter((group) => group.faqs.length)
    },
  },
  watch: {
    '$route.hash'() {
      this.openFromHash()
    },
  },
  mounted() {
    this.openFromHash()
  },
  methods: {
    toggle(faq) {
      faq.show = !faq.show
      if (faq.show && history.replaceState) {
        history.replaceState(null, '', '#' + faq.id)
      }
    },
    copyLink(faq) {
      const url = location.origin + location.pathname + '#' + faq.id
      if (history.replaceState) {
        history.replaceState(null, '', '#' + faq.id)
      }
      faq.show = true
      if (navigator.clipboard) {
        navigator.clipboard.writeText(url).then(() => {
          this.copied = faq.id
          setTimeout(() => {
            if (this.copied === faq.id) this.copied = null
          }, 2000)
        })
      }
    },
    scrollTo(id) {
      if (history.replaceState) {
        history.replaceState(null, '', '#' + id)
      }
      this.$nextTick(() => {
        const el = document.getElementById(id)
        if (el) {
          window.scrollTo({
            top: el.getBoundingClientRect().top + window.scrollY - 90,
            behavior: 'smooth',
          })
        }
      })
    },
    openFromHash() {
      const id = (this.$route.hash || '').slice(1)
      if (!id) return
      const faq = this.faqs.find((f) => f.id === id)
      if (faq) {
        this.searchQuery = ''
        faq.show = true
      } else if (!GROUPS.some((g) => g.id === id)) {
        return
      }
      this.scrollTo(id)
    },
  },

}
</script>

<style>
.faq-empty,
.faq-footer {
  margin-top: 48px;
  color: var(--fl-muted);
}

.faq-footer a {
  color: var(--fl-blue);
}

.faq-toc {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 4px;
}

.faq-toc a {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 14px;
  border: 1px solid var(--fl-border);
  border-radius: 999px;
  font-size: 0.92rem;
  color: inherit;
  text-decoration: none;
}

.faq-toc a:hover {
  background: #f8fbff;
}

.faq-group {
  margin-top: 40px;
  scroll-margin-top: 90px;
}

.faq-group-title {
  font-size: 0.85rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--fl-muted);
  margin-bottom: 12px;
}

.faq {
  margin-bottom: 10px;
  overflow: hidden;
  scroll-margin-top: 90px;
}

.faq-open {
  border-color: #cfdcec;
  box-shadow: 0 10px 28px rgb(15 30 54 / 6%);
}

.faq-head {
  display: flex;
  align-items: center;
}

.faq-head:hover {
  background: #f8fbff;
}

.faq-toggle {
  display: flex;
  align-items: center;
  gap: 14px;
  flex: 1;
  min-width: 0;
  padding: 16px 8px 16px 20px;
  text-align: left;
  font: inherit;
  color: inherit;
  cursor: pointer;
}

.faq-question {
  flex: 1;
  font-size: 1.05rem;
  font-weight: 600;
}

.faq-chevron {
  transition: transform 0.2s;
}

.faq-open .faq-chevron {
  transform: rotate(180deg);
}

.faq-link {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  margin-right: 12px;
  border-radius: 50%;
  flex-shrink: 0;
  opacity: 0.5;
}

.faq-link:hover,
.faq-link:focus-visible,
.faq-open .faq-link {
  opacity: 1;
}

.faq-answer {
  padding: 4px 24px 20px;
  line-height: 1.7;
}

.faq-answer p,
.faq-answer ul,
.faq-answer ol {
  margin-top: 10px;
}

.faq-answer code {
  font-size: 0.9em;
}
</style>
