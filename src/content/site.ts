/**
 * Canonical organisation facts. Every page reads from here so a correction lands once.
 * Wordmark is JUSTUSED. Legal name is JustUsedTech.
 */

export const site = {
  wordmark: "JUSTUSED",
  legalName: "JustUsedTech",
  tagline: "Refurbished tech, redistributed where it changes the most.",
  url: "https://justusedtech.org",
  founded: "2017, Lagos, Nigeria",
  incorporated: "February 2024, as a US 501(c)(3) nonprofit",
  vision:
    "A world where technology access is equitable, electronic waste is minimized, and young people are empowered to thrive in a sustainable digital future.",
  mission:
    "To reduce e-waste, promote a circular economy, and bridge the technology gap by providing underserved students and youth with access to functional tech devices and opportunities that support learning, creativity, and career growth.",
} as const;

export const contact = {
  hqLabel: "US Headquarters",
  hqAddress: "725 Kingsland Ave, Suite 100",
  hqCity: "Saint Louis, MO 63130",
  hqCountry: "United States",
  /* The St. Louis warehouse line. `fieldPhone` below is the Lagos one; the two are named
     apart rather than as phone1/phone2 so a render site cannot pick the wrong country.

     TEMPORARILY HIDDEN (Nov 2026, client request): `phone` and `emails` are not rendered on
     the contact page or in the footer while the team sorts out its inboxes. Visitors are sent
     to /faq and the forms instead. The values stay here so restoring them is a render change
     only. The get-involved page and the `asks` mailto buttons were not part of that request. */
  phone: "+1 314-643-1990",
  phoneHref: "tel:+13146431990",
  fieldLabel: "Nigeria Field Operations",
  fieldAddress: "Lagos State, Nigeria",
  fieldPhone: "+234 812 967 1480",
  fieldPhoneHref: "tel:+2348129671480",
  emails: [
    { label: "General enquiries", address: "collabs@justusedtech.org" },
    { label: "Partnerships", address: "collabs@justusedtech.org" },
  ],
  /**
   * The warehouse. Saint Louis, MO 63130 is the USPS preferred city name for this
   * address; University City is the acceptable alternate and is what this said before.
   * Same street, same zip, same building: 63130 is University City, and its own post
   * office is addressed "561 Kingsland Ave, Saint Louis, MO 63130", one block along.
   *
   * The old live site embedded a map of the London Eye here. That is why every address on
   * this site is composed from this object and nothing hardcodes one.
   */
  mapEmbed:
    "https://www.google.com/maps?q=725+Kingsland+Ave+Suite+100,+Saint+Louis,+MO+63130&output=embed",
  mapLink:
    "https://www.google.com/maps/search/?api=1&query=725+Kingsland+Ave+Suite+100,+Saint+Louis,+MO+63130",
} as const;

function mailto(address: string, subject: string) {
  return `mailto:${address}?subject=${encodeURIComponent(subject)}`;
}

/**
 * The three asks open the reader's mail client rather than a form. Every "Donate a device",
 * "Fund a programme", and "Partner with us" button on the site reads its href from here, so
 * the address and the subject line change once. Each ask has its own subject so the inbox
 * can sort them on arrival; partnerships go to the collabs address because that is who
 * answers them.
 */
export const asks = {
  donateDevice: mailto(contact.emails[0].address, "Device donation"),
  fundProgramme: mailto(contact.emails[0].address, "Funding a programme"),
  partner: mailto(contact.emails[1].address, "Partnership enquiry"),
} as const;

/**
 * The newsletter, on Substack. Kept apart from `socials` on purpose: those are places the
 * organisation posts, this is a thing a reader signs up for, and the footer and contact page
 * each give it its own line rather than burying it at the end of the platform row.
 */
export const newsletter = {
  name: "Newsletter",
  platform: "Substack",
  href: "https://justusedtech.substack.com/",
  /**
   * Substack's subscribe page accepts a prefilled address, so the prompt below can collect
   * the email on-site in the brand's own field and hand off with it already typed in.
   */
  subscribeHref: "https://justusedtech.substack.com/subscribe",
  /**
   * The site-wide prompt. It fires thirty seconds after every page load and thirty seconds
   * after every dismiss, and remembers nothing across a reload. See `NewsletterPrompt`.
   */
  prompt: {
    eyebrow: "Newsletter",
    title: "Get JUSTUSED news in your inbox.",
    body: "Programme updates, device drives, and stories from the students we reach. A few emails a month, no spam.",
    placeholder: "you@example.com",
    cta: "Subscribe",
    dismiss: "Not now",
    footnote: "Delivered by Substack. Unsubscribe any time.",
  },
} as const;

/**
 * External forms the site sends people to. Every one is a link off the site, so each opens
 * in a new tab and says so in its label's icon; none of them is embedded here.
 *
 * URLs live here and nowhere else, so when a form is replaced the change lands once.
 */
export const forms = {
  volunteer: "https://forms.gle/uUpehQ1UneYHQsju7",
  circularTechBootcamp: "https://bit.ly/JUTCircularTechBootcamp",
  /* The device needs survey. The one exception to "none of them is embedded": it is
     embedded on /request-a-device, so it is kept as the full viewform URL, which is what
     the embed is built from. The short link is https://forms.gle/j2FqzNbhDGLxbCZF9. */
  deviceRequest:
    "https://docs.google.com/forms/d/e/1FAIpQLScIuJsnzpvs7yCEpiZni07oqb11uM5tdz_zO7k-FzdgC1xx5g/viewform",
} as const;

/**
 * The device request page. Requests used to arrive as emails to the general inbox, over
 * two hundred of them, with no way to track them. They now go through the Google Form,
 * whose responses land in one sheet the team can sort and follow up from.
 *
 * The copy follows the form's own wording: it is a needs survey, and filling it in is not
 * a promise of a device. The page must not say otherwise.
 */
export const deviceRequest = {
  href: "/request-a-device",
  embed: `${forms.deviceRequest}?embedded=true`,
  eyebrow: "Request a device",
  title: "Need a laptop or computer?",
  lede: "Tell us about your device needs through our short survey. It takes about 5 to 8 minutes, and it is how every device request now reaches our team.",
  note: "This is a needs survey. Filling it in does not guarantee a laptop or other device, but it is how we learn who needs one and plan our device support programmes.",
  /* Matches the FAQ (client changes, 18 Nov 2026): organisations may email, individuals
     must use the survey. */
  emailNote: `Organisations can email us at ${contact.emails[1].address} or use the form. Individuals, please fill in our device needs survey: requests for laptops or phones sent by email will not receive a response.`,
  cta: "Fill in the device request form",
  openInTab: "Open the form in a new tab",
} as const;

export const socials = [
  {
    name: "Facebook",
    href: "https://facebook.com/profile.php?id=61561340373391",
  },
  { name: "X", href: "https://x.com/JustusedTech", handle: "@JustusedTech" },
  { name: "LinkedIn", href: "https://linkedin.com/company/justused-tech" },
  {
    name: "Instagram",
    href: "https://instagram.com/justusedtech",
    handle: "@justusedtech",
  },
  {
    name: "TikTok",
    href: "https://www.tiktok.com/@justusedtech_",
    handle: "@justusedtech_",
  },
  {
    name: "YouTube",
    href: "https://youtube.com/@justusedtech",
    handle: "@justusedtech",
  },
  { name: "Linktree", href: "https://linktr.ee/justusedtech" },
] as const;

/*
  Header navigation moved to content/nav.ts when the centre links gained dropdown menus.
  It is a larger structure than a flat list of facts and earns its own module.
*/

/**
 * Footer navigation carries every page. Partners and News are not in the header's own
 * link row, so this is the route by which they stay reachable and crawlable. About and
 * Partners are also reachable from the header's About menu.
 */
export const footerNav = [
  { label: "About", href: "/about" },
  { label: "Programs", href: "/programs" },
  { label: "Impact", href: "/impact" },
  { label: "Statistics", href: "/impact/statistics" },
  { label: "Team", href: "/team" },
  { label: "Partners", href: "/partners" },
  { label: "News", href: "/news" },
  { label: "Contact", href: "/contact" },
  { label: "FAQ", href: "/faq" },
  { label: "Request a device", href: "/request-a-device" },
] as const;

/**
 * Home hero copy. Moved here from the hero component, which carried it inline against the
 * rule that canonical copy lives in src/content/.
 *
 * Every line is the client's October 2026 website review, as written.
 */
export const hero = {
  eyebrow: "Technology Access Across the United States and Africa.",
  headline: ["Give technology a second life.", "Empower young futures."],
  body: [
    "JustUsedTech collects, refurbishes, and redistributes technology to expand digital access for underserved students, especially young people and aspiring professionals. By connecting responsible e-waste management with digital inclusion, education, and youth empowerment, we turn retired technology into opportunities for learning, creativity, and career development.",
    "Through our US recovery operations and community-based programmes in Nigeria and expanding to other countries such as Kenya and Ghana through our partners, we connect usable technology with the people and communities who need it most.",
  ],
} as const;

/** Announcement bar above the header. */
export const announcement = {
  badge: "New",
  text: "Register for Circular Tech Bootcamp cohort 2",
  /* The programme page, whose masthead carries the application form button. */
  href: "/programs/circular-tech-bootcamp",
} as const;

/* The hero trust row moved to content/partners.ts, where it is resolved from the partner
   list rather than kept as a parallel set of names. */
