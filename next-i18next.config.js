// next-i18next configuration.
// Wires two locales for Next.js pages-router locale routing:
//   - 'en' (default)
//   - 'de'
// Next.js reads `i18n` from next.config.js and next-i18next reuses the same
// shape here so getServerSideProps/getStaticProps can hydrate translations.
module.exports = {
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'de'],
  },
};
