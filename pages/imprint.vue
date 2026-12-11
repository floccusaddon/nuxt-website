<template>
  <div>
    <v-row justify="center" align="center">
      <v-col cols="10" sm="8">
        <h1 class="fl-page-title">Legal notice</h1>
      </v-col>
    </v-row>
    <v-row justify="center" align="center">
      <v-col cols="10" sm="8" class="fl-legal">
        <p>Impressum · Information according to § 5 DDG</p>

        <h2>Provider of this website</h2>
        <p>
          Marcel Klehr<br />
          Adalbert-Stifter-Straße 2<br />
          76275 Ettlingen<br />
          Germany
        </p>

        <h2>Contact</h2>
        <p>
          E-mail: <a href="mailto:mklehr@gmx.net">mklehr@gmx.net</a><br />
          Phone: <a href="tel:+4915755049809">+49 1575 5049809</a>
        </p>

        <h2>Responsible for the content</h2>
        <p>
          Responsible according to § 18 (2) MStV: Marcel Klehr, address as
          above.
        </p>

        <h2>Reporting problems with floccus</h2>
        <p>
          For bug reports and questions about floccus, please use the channels
          listed on the <nuxt-link to="/support">support page</nuxt-link>.
          That way others can benefit from the answer, too.
        </p>

        <h2>Privacy and license</h2>
        <p>
          How personal data is handled is explained in the
          <nuxt-link to="/privacy">privacy policy</nuxt-link>. The use of
          floccus and the liability of its authors are governed by the
          <nuxt-link to="/license">license</nuxt-link>.
        </p>
      </v-col>
    </v-row>
  </div>
</template>

<script>
export default {
  name: 'ImprintPage',
  head: {
    title: 'Legal notice',
    meta: [
      { hid: 'description', name: 'description', content: 'Legal notice (Impressum) for floccus.org: who provides this website and how to get in contact.' },
      { hid: 'og:title', property: 'og:title', content: 'Legal notice - Floccus bookmarks sync' },
      { hid: 'twitter:title', name: 'twitter:title', content: 'Legal notice - Floccus bookmarks sync' },
    ],
  },
}
</script>
