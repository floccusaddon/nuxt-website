<template>
  <div>
    <v-row justify="center" align="center">
      <v-col cols="10" sm="8">
        <h1 class="fl-page-title">Privacy</h1>
      </v-col>
    </v-row>
    <v-row justify="center" align="center">
      <v-col cols="10" sm="8" class="fl-legal" v-html="privacy">

      </v-col>
    </v-row>
  </div>
</template>

<script>
import privacy from '~/privacy.md'

export default {
  name: 'PrivacyPage',
  data() {
    return {
      privacy
    }
  },
  head: {
    title: 'Privacy Policy',
    meta: [
      { hid: 'description', name: 'description', content: 'How floccus and the website floccus.org deal with your personal data. This policy applies to the floccus browser extension and the floccus apps for Android and iOS.' },
      { hid: 'og:title', property: 'og:title', content: 'Privacy Policy - Floccus bookmarks sync' },
      { hid: "twitter:title", name: "twitter:title", content: 'Privacy Policy - Floccus bookmarks sync' },
    ],
  },
}
</script>
