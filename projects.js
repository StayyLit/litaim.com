/**
 * Extensible project registry for litaim.com.
 * Add a new object to window.LITAIM_PROJECTS to append a button tile
 * automatically in the "More Builds" grid without editing index.html.
 *
 * Fields:
 *   id          {string}  Unique slug
 *   name        {string}  Button/tile title
 *   category    {string}  Filter category ("pc / windows" | "android" | "desktop" | "tools" | "web")
 *   status      {string}  Display status ("Live" | "Beta Ready" | "Active" | "In Progress" | "Planned")
 *   description {string}  Short one-line summary
 *   url         {string}  Destination URL (use "" if not published yet)
 *   external    {boolean} Open in new tab if true
 */
window.LITAIM_PROJECTS = [
  {
    id: "lit-aim",
    name: "Lit Aim",
    category: "pc / windows",
    status: "Beta Ready",
    description: "Windows beta development history, verification benchmarks and versioned changelogs.",
    url: "litaim.html",
    external: false
  },
  {
    id: "forge-evolution",
    name: "ForgeEvolution",
    category: "android",
    status: "Beta",
    description: "Limited web beta with personal invitation links; release history and benchmarks. Google Play release pending.",
    url: "forgeevolution.html",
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
    description: "Reserved slot for the next utility or companion tool added via projects.js.",
    url: "",
    external: false
  }
];
