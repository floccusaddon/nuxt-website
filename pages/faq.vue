<template>
  <div>
    <v-row justify="center" align="center">
      <v-col cols="10" sm="8">
        <h1 class="fl-page-title">Frequently Asked Questions</h1>
        <v-text-field
          append-icon="mdi-magnify"
          class="mt-2 mb-4"
          v-model="searchQuery"
          label="Search questions..."
        />
        <div v-for="faq in filteredFaqs" :key="faq.question" class="mt-5">
          <v-card class="mb-5 mr-5" rounded>
            <v-card-title style="cursor: pointer" @click="faq.show = !faq.show"
              >{{ faq.question }}
              <v-spacer></v-spacer>
              <v-btn icon>
                <v-icon>{{
                  faq.show ? 'mdi-chevron-up' : 'mdi-chevron-down'
                }}</v-icon>
              </v-btn>
            </v-card-title>
            <v-expand-transition>
              <div v-show="faq.show">
                <v-divider></v-divider>
                <v-card-text v-html="$md.render(faq.answer)" />
              </div>
            </v-expand-transition>
          </v-card>
        </div>
        <div v-if="filteredFaqs.length === 0">
          <h2>No FAQs found for your search query</h2>
        </div>
      </v-col>
    </v-row>
    <v-row justify="center" align="center">
      <v-col cols="10" sm="8">
        <p>
          Have a problem with floccus that isn't covered here?
          <a href="https://github.com/floccusaddon/floccus/issues"
            >File an issue on GitHub</a
          >
        </p>
        <p>
          How does Floccus deal with your personal data?
          <NuxtLink to="/privacy">Privacy Policy</NuxtLink>
        </p>
        <p>
          What are your rights when using floccus?
          <NuxtLink to="/license">License</NuxtLink>
        </p>
      </v-col>
    </v-row>
  </div>
</template>

<script>
export default {
  name: 'DownloadPage',
  data() {
    const ret = {
      searchQuery: '',
      faqs: [
        {
          question: 'Which browsers are supported by floccus?',
          answer: `Currently floccus supports Chromium, Google Chrome, Mozilla Firefox, Microsoft Edge, Opera, Brave, Vivaldi and Orion. Safari is currently not supported, but on iPhone and iPad you can use the floccus iOS app or Orion browser. The following browsers support floccus on Android: WebLibre (Gecko-based), Cromite Browser, Titanium Browser and Microsoft Edge for Android Canary.`,
        },
        {
          question: 'How can I access my bookmarks on my Android phone?',
          answer: `A Floccus Android app is available [from the Downloads page](/download).

For technical reasons, the app does not sync your bookmarks with your mobile browser, but makes them available directly in the app itself instead. You can share links from your browser or other apps to the floccus app for bookmarking and open your bookmarks in your favorite browser.

Alternatively you can install the floccus browser extension in your mobile browser, if it supports extensions. We know of the following browsers that support floccus on Android: WebLibre (Gecko-based), Microsoft Edge for Android Canary, Cromite Browser, Titanium Browser.`,
        },
        {
          question: 'How can I access my bookmarks on my iPhone or iPad?',
          answer: `A Floccus iOS app is available [from the App Store](https://apps.apple.com/us/app/floccus/id1626998357), see also the [Downloads page](/download).

Just like on Android, the app does not sync your bookmarks with Safari or other mobile browsers, but makes them available directly in the app itself instead. You can share links from Safari or other apps to the floccus app for bookmarking and open your bookmarks in your favorite browser.

Alternatively you can install the floccus browser extension in your mobile browser, if it supports extensions. We know of the following browsers that support floccus on iOS: Orion.`,
        },
        {
          question: 'When will floccus be available for Firefox on Android?',
          answer: `Floccus is not supported in Firefox for Android yet. Floccus requires specific bookmarks APIs, which have not been implemented in Firefox for Android so far. Once they are available, floccus will support it.

In the meantime you can use the [floccus Android app](/download), or the WebLibre browser, an Android browser based on Gecko that supports floccus.`,
        },
        {
          question:
            'Does floccus sync my bookmarks with end-to-end encryption?',
          answer: `Floccus offers multiple sync methods. Only the WebDAV, S3, Google Drive and Dropbox options allow setting an encryption password to sync with end-to-end encryption. Syncing via Nextcloud Bookmarks, Linkwarden, Karakeep or Git is not possible in end-to-end encrypted fashion with floccus.`,
        },
        {
          question: 'How does the end-to-end encryption work?',
          answer: `When you set a passphrase in a profile that syncs via WebDAV, S3, Google Drive or Dropbox, floccus encrypts the whole bookmarks file on your device before uploading it, and decrypts it on your device after downloading it. Your passphrase is never sent to the server.

**What is encrypted:** The entire contents of the bookmarks file: all titles, URLs and the folder structure.

**What is not encrypted:** The server can still see the name and path of the bookmarks file, its size and when it was changed. While syncing, floccus also creates a lock file next to it (e.g. \`bookmarks.xbel.lock\`), which contains no bookmark data.

**How it works:** Floccus uses AES-256 in GCM mode, via the Web Crypto API built into your browser. The key is derived from your passphrase with PBKDF2 (SHA-256, 250,000 iterations). Every time the file is uploaded, floccus generates a new random salt and initialization vector. The encrypted file is stored as JSON containing the ciphertext and the salt.

**Choosing a passphrase:** The encryption is only as strong as your passphrase, so choose a long one that you don't use anywhere else. Use exactly the same passphrase on all your devices. Floccus stores the passphrase in the profile settings on each device, and it is included when you export your profiles, so keep exported profile files safe.

**If you lose your passphrase:** Nobody can decrypt the file on the server without it, not even the floccus developers. Your bookmarks are still in the browsers you synced, though. Set a new passphrase on all your devices, delete the bookmarks file on the server, and sync on the device with the most up-to-date bookmarks to upload them again. Make a backup of your bookmarks before you do this.`,
        },
        {
          question: 'Does floccus support bookmarks tags in Firefox?',
          answer:
            'Unfortunately not, Mozilla has not yet added an API for interacting with native tags. However, floccus will not touch your tags.',
        },

        {
          question: 'Does floccus support separators in Firefox?',
          answer:
            "Yes. Separators are synced even to browsers that don't support them natively, using bookmarks as substitutes.",
        },

        {
          question: 'How are browser-internal URLs treated?',
          answer:
            'Browser-internal URLs like `chrome://`, `edge://` and `about:` URLs, as well as links to extension pages (`chrome-extension://` and `moz-extension://`), are only synced with WebDAV, S3, Google Drive, Dropbox or Git. With all other sync methods they are ignored and left alone.\n' +
            '\n' +
            'These links usually only work in the browser family they belong to, so e.g. `chrome://` links are only useful between Chromium-based browsers. Since v5.14, `edge://` links are synced as `chrome://` links, so they work between Edge and other Chromium-based browsers.',
        },
        {
          question: 'How are non-HTTP URLs treated?',
          answer:
            'Nextcloud Bookmarks currently only supports `http(s):`, `ftp:` and `javascript:` links, URLs with any other schemes are ignored and left alone, when syncing via Nextcloud Bookmarks.\n' +
            '\n' +
            'When syncing via WebDAV, S3, Google Drive, Dropbox or Git, `http(s):`, `ftp:`, `data:`, `file:`, `javascript:`, browser-internal links (e.g. `chrome:`, `edge:`, `about:`, `chrome-extension:`, `moz-extension:`) and, since v5.14, custom protocol links registered by websites or extensions (`web+…:` and `ext+…:`, e.g. the `ext+container:` links of Firefox Multi-Account Containers) are supported.' +
            '\n\n' +
            'When syncing via Linkwarden, only `http(s):`, `ftp:` and `javascript:` links are supported. When syncing via Karakeep, only `http(s):` links are supported.',
        },
        {
          question:
            "Floccus says 'N bookmarks were left out of the last sync'. How do I find out which ones?",
          answer: `These bookmarks have URLs that your sync method does not support (see "How are non-HTTP URLs treated?" above for which URLs each sync method accepts). Floccus leaves them alone: they stay in your browser, but are not synced to the server.

To see which bookmarks were left out:

1. Open the settings of the profile and go to the "Dangerous actions" section.
2. Under "Download logs", click "Full logs". Don't use "Redacted logs": they replace bookmark titles and URLs with hashes, so you won't be able to tell which bookmarks are affected.
3. Open the downloaded file in a text editor and search for \`does not accept\`. You will find a line like \`Ignoring 3 local bookmarks the server does not accept:\`, followed by a list with the \`id\`, \`title\` and \`url\` of each bookmark that was left out.

The log only keeps the most recent entries, so trigger a sync first if you can't find the line. If a lot of bookmarks were left out, the list may be cut off at the end, marked with "more characters truncated". If you want these bookmarks to be synced, you can either switch to a sync method that supports their URLs, e.g. WebDAV, S3, Google Drive, Dropbox or Git, or change their URLs to a supported format.`,
        },
        {
          question:
            'Can floccus tell me about changes instead of syncing automatically?',
          answer:
            "Yes. Since v5.13, you can enable 'Only notify me about changes' in the sync behavior settings of a profile. Floccus will then only check for changes instead of syncing. When there is something to sync, the profile shows how many changes are waiting and the floccus icon gets a yellow badge, and you decide when to sync. Optionally, floccus can also show a system notification. This option is only available in the browser extension, not in the Android and iOS app. See the guide on choosing a sync strategy for more details.",
        },
        {
          question: 'Does floccus track usage data at all?',
          answer:
            "No. Floccus does not collect any usage data and contains no analytics. The only network traffic initiated by floccus is syncing your bookmarks to the server of your choosing. That's it.\n\nIf you sync with Nextcloud Bookmarks, you can opt in to sending statistics about which of your bookmarks you click to your own Nextcloud server, so the Bookmarks app can sort by them. This is off unless you enable it, and the data only goes to your Nextcloud.",
        },
        {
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
          question:
            'I am currently using a different tool to sync my browser data. Can I use this with floccus?',
          answer:
            'No, any other sync tool affecting your browser bookmarks will lead to duplication and possibly corrupt data. Please disable any active browser syncing tool before using floccus.',
        },
        {
          question:
            'Some of my topmost folders are missing in one of my browsers. How can I avoid this?',
          answer: `Browsers usually do not allow you to create items in the toplevel root folder (/), that space is reserved for special folders like Mobile bookmarks, Bookmarks bar, Other bookmarks. Any attempts by floccus to create items inside the root folder will fail. The intention is that the built-in Sync mechanism of the browser vendor or some other native browser process will create and manage these folders, so it's by design that extensions are not able to write to it.

If you are missing some toplevel folders on a browser, try setting a different local folder to sync to in the floccus settings. E.g. instead of syncing to the absolute root folder, sync to a folder one level deeper, like Bookmarks Bar on Desktop or Mobile Bookmarks on mobile.`,
        },
        {
          question:
            "Floccus suddenly shows status as 'Scheduled' and tells me to wait without doing anything. What can I do?",
          answer: `Floccus employs a locking mechanism to avoid manipulating data on the server from two browsers at the same time. Sometimes, when closing a browser while floccus is syncing, this lock is not removed. On the next browser start floccus will then wait for the lock to be released and will tell you to wait while it's doing nothing.

If the lock isn't released, floccus should override it after 15 minutes (when syncing via WebDAV, S3, Google Drive, Dropbox or Git) and finally start syncing again. If this doesn't happen for you, please have a look at the issues section on the floccus github repository and perhaps file a new issue there.`,
        },
        {
          question:
            "I'm seeing 'E048: Failed to map ID' errors. What can I do?",
          answer: `This error indicates that something went wrong during the sync. The developers are aware of these errors and are working on fixing all instances of them. In the meantime you can try to trigger a sync from scratch in the settings of the profile that errored. Make sure you have a backup of your bookmarks before you do this, and check your bookmarks for deleted bookmarks that may have come back. You can be sure that nothing will be deleted in this step, though.`,
        },
        {
          question:
            "I'm seeing 'E035: Failed to create bookmark on the server' errors . What can I do?",
          answer: `This error can happen with older versions of Nextcloud Bookmarks. An update to the latest version should fix this. If it doesn't, please file an issue on the floccus or Nextcloud Bookmarks github repositories.`,
        },
        {
          question:
            "I'm seeing 404 errors with the Linkwarden sync method. What can I do?",
          answer: `This error can happen with older versions of Linkwarden. An update to the latest version should fix this. If it doesn't, please file an issue on the floccus github repository.`,
        },
        {
          question:
            'I am receiving a 401 HTTP error when trying to set up Floccus with Git.  What can I do?',
          answer: `Most Git hosting providers don't accept your account password for Git over HTTPS, especially if you have two-factor authentication enabled. Create a personal access token with read and write access to the repository contents and enter it in floccus instead of your password. The steps vary depending on the service you are using; [this discussion on GitHub](https://github.com/floccusaddon/floccus/discussions/1655) has instructions for common providers.`,
        },
        {
          question:
            "I'm seeing 'E034: Remote bookmarks file is unreadable.' errors. What can I do?",
          answer: `Floccus could not read the bookmarks file on the server. The most common causes are:

- The file on the server is encrypted, but no passphrase is set in this profile. Set the same passphrase that you use on your other devices.
- The file format set in this profile (XBEL or HTML) does not match the format of the file on the server. Use the same format on all devices.
- The file is incomplete, e.g. because you shut down your computer while floccus was uploading it.

If the profile settings are correct and the file is incomplete, you can delete the file on the server and trigger a sync with floccus, ideally on the device that you last made changes on. Floccus will then re-upload the whole file. Make sure you have a backup of your bookmarks before you do this.`,
        },
        {
          question:
            "I'm seeing 'E030: Failed to decrypt bookmarks file.' errors. What can I do?",
          answer: `Floccus could not decrypt the bookmarks file on the server. Most often this means that the passphrase set in this profile is different from the one used on your other devices. Make sure all devices use exactly the same passphrase.

The file may also be incomplete, e.g. because you shut down your computer while floccus was uploading it. If you are sure the passphrase is correct, you can delete the file on the server and trigger a sync with floccus, ideally on the device that you last made changes on. Floccus will then re-upload the whole file. Make sure you have a backup of your bookmarks before you do this.`,
        },
        {
          question: "Can I use floccus on Kagi's Orion browser?",
          answer: `Yes, since floccus v5.6 you should be able to install the extension from the Chrome Web Store. (You may have to restart the browser once before it starts working.)`,
        },
        {
          question:
            "When logging in with Google, I get the following error: 'You can't sign in to this app because it doesn't comply with Google's OAuth 2.0 policy for keeping apps secure.' What can I do?",
          answer: `You're likely using a browser that is not supported by Google's OAuth login service, e.g. Ungoogled Chromium is such a browser. Unfortunately, you cannot work around this by exporting a profile from a supported browser, since Google logins cannot be transferred between devices and imported Google Drive profiles need you to log in again. Please use a different sync method in this browser, e.g. Dropbox, WebDAV, S3 or Git.`,
        },
        {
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
    ret.filteredFaqs = ret.faqs
    return ret
  },
  watch: {
    searchQuery() {
      if (this.searchQuery.trim() === '') {
        this.filteredFaqs = this.faqs
        return
      }
      const queries = this.searchQuery.toLowerCase().split(' ')
      this.filteredFaqs = this.faqs.filter(
        (faq) =>
          queries.every((query) =>
            faq.question.toLowerCase().includes(query)
          ) ||
          queries.every((query) => faq.answer.toLowerCase().includes(query))
      )
    },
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
}
</script>
