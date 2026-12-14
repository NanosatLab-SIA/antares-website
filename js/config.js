// ANTARES website — site-wide settings.
// Edit this file first: every page loads it before the other scripts.
window.SITE_CONFIG = {
  // Public address of the site, with https:// and without the final slash.
  // Used for canonical links; after changing it, run `python3 tools/seo.py` (see README.md).
  siteUrl: 'https://antares.scuolaingegneriaerospaziale.it',

  // While true, every missing piece of content is shown on the pages as a yellow [TODO …] marker.
  // TODO: set to false before publishing, after all TODO items are filled in.
  showTodos: true,

  // TODO: paste the public URL of the ANTARES LinkedIn page (e.g. https://www.linkedin.com/company/…).
  linkedin: 'TODO: LinkedIn page URL',

  // Group contact e-mail (footer, home page, Join us page).
  // Base64-encoded with the 'b64:' prefix, so it is not in plain text here (see README.md, 'E-mail addresses').
  email: 'b64:bmFub3NhdGxhYi5zaWFAdW5pcm9tYTEuaXQ=',

  address: 'Via Salaria 851, 00138 Rome, Italy',

  // Default theme for first-time visitors: 'auto' follows the operating system setting.
  defaultTheme: 'auto'
};
