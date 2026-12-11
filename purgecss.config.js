module.exports = {
  content: ["_site/**/*.html", "_site/**/*.js"],
  css: ["_site/assets/css/*.css"],
  output: "_site/assets/css/",
  skippedContentGlobs: ["_site/assets/**/*.html"],
  safelist: [
    "collapse",
    "collapsing",
    "show",
    "dropdown-menu",
    "dropdown-item",
    "table",
    "table-dark",
    "table-hover",
    "table-responsive",
    "af-tooltip",
    "af-popover",
    "font-weight-bold",
    "font-weight-medium",
    "font-weight-lighter",
    // medium-zoom and vanilla-back-to-top inject these at runtime, so they never
    // appear in the static HTML PurgeCSS scans; without them zoom overlays and
    // mobile back-to-top positioning rules are purged during production deploy.
    "medium-zoom-overlay",
    "medium-zoom-image--opened",
    "back-to-top",
  ],
};
