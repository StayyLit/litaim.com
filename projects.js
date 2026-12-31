/**
 * Extensible project registry for litaim.com.
 * Add a new object to window.LITAIM_PROJECTS to append a button tile
 * automatically in the "More Builds" grid without editing index.html.
 *
 * Fields:
 *   id          {string}  Unique slug
 *   name        {string}  Button/tile title
 *   category    {string}  Filter category ("android" | "desktop" | "tools" | "web")
 *   status      {string}  Display status ("Live" | "In Development" | "Planned")
 *   description {string}  Short one-line summary
 *   url         {string}  Destination URL (use "" if not published yet)
 *   external    {boolean} Open in new tab if true
 */
window.LITAIM_PROJECTS = [
  {
    id: "lit-aim",
    name: "Lit Aim",
    category: "android",
    status: "In Development",
    description: "Flagship mobile build focused on fast controls, clean feedback, and zero bloat.",
    url: "#featured",
    external: false
  },
  {
    id: "play-store-catalog",
    name: "Play Store Releases",
    category: "android",
    status: "Live",
    description: "Track upcoming and published Android apps distributed through Google Play.",
    url: "#apps",
    external: false
  },
  {
    id: "litaim-support",
    name: "Support & Inquiries",
    category: "web",
    status: "Live",
    description: "Direct email contact for bug reports, app support, and release inquiries.",
    url: "mailto:stayylit@litaim.com",
    external: false
  },
  {
    id: "privacy-policy",
    name: "Privacy Policy",
    category: "web",
    status: "Live",
    description: "Google Play Store privacy disclosures and data handling documentation.",
    url: "privacy.html",
    external: false
  },
  {
    id: "terms-of-service",
    name: "Terms of Service",
    category: "web",
    status: "Live",
    description: "Usage terms and liability provisions for litaim.com and Lit Aim apps.",
    url: "terms.html",
    external: false
  },
  {
    id: "upcoming-build",
    name: "Next Build Slot",
    category: "tools",
    status: "Planned",
    description: "Reserved slot for the next utility or companion tool added via js/projects.js.",
    url: "",
    external: false
  }
];
