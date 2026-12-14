// ANTARES website — site-wide settings.
// Edit this file first: every page loads it before the other scripts.
window.SITE_CONFIG = {
  // Public address of the site, with https:// and without the final slash.
  // Used for canonical links; after changing it, run `python3 tools/seo.py` (see README.md).
  siteUrl: 'https://antares.scuolaingegneriaerospaziale.it',

  // Public URL of the ANTARES LinkedIn page (e.g. https://www.linkedin.com/company/…).
  // While empty, the LinkedIn links in the footer and on the home page are not shown.
  linkedin: '',

  // Group contact e-mail (footer, home page, Join us page).
  // Base64-encoded with the 'b64:' prefix, so it is not in plain text here (see README.md, 'E-mail addresses').
  email: 'b64:bmFub3NhdGxhYi5zaWFAdW5pcm9tYTEuaXQ=',

  address: 'Via Salaria 851, 00138 Rome, Italy',

  // Default theme for first-time visitors: 'auto' follows the operating system setting.
  defaultTheme: 'auto'
};
