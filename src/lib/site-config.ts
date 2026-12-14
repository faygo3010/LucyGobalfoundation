// Every foundation detail lives here, so the whole site updates from one
// file. Anything marked TO CONFIRM is a placeholder: the foundation must
// supply the real detail before launch. Nothing below is a claim about
// results, founders, dates or registration. See TO-CONFIRM.md.
export const siteConfig = {
  name: "Lucy Dzorgbenyiue Global Memorial Foundation",
  legalName: "Lucy Dzorgbenyiue Global Memorial Foundation", // TO CONFIRM: exact registered name
  shortName: "Lucy Dzorgbenyiue Global Memorial Foundation",
  // Shown on two lines in the logo, because the full name is long.
  wordmark: ["Lucy Dzorgbenyiue", "Global Memorial Foundation"],
  alternateNames: [
    "Lucy Dzorgbenyiue Foundation",
    "Lucy Dzorgbenyiue Memorial Foundation",
    "Lucy Global Memorial Foundation",
  ],
  tagline: "Opening doors for children, women and communities across Ghana.",
  description:
    "Lucy Dzorgbenyiue Global Memorial Foundation is a non-profit supporting children, women and communities across Ghana through education, community health, women's livelihoods, youth skills, clean water, disability inclusion and care for older people.",

  phone: "+233 00 000 0000", // TO CONFIRM
  phoneHref: "tel:+233000000000", // TO CONFIRM
  whatsappHref: "https://wa.me/233000000000", // TO CONFIRM
  email: "hello@example.org", // TO CONFIRM
  emailHref: "mailto:hello@example.org", // TO CONFIRM

  // TO CONFIRM: the foundation's real domain. Placeholder only.
  domain: "lucyglobalfoundation.org",
  url: "https://www.lucyglobalfoundation.org",

  serviceArea: "Ghana", // TO CONFIRM: town / region of the office
  replyTime: "We aim to reply within two working days.", // TO CONFIRM

  // TO CONFIRM: registration details and the registered office address.
  registrationNo: "TO CONFIRM",
  registeredOffice: "",

  // TO CONFIRM: add the real profile links. Empty href = not shown.
  socials: [
    { label: "Facebook", href: "" },
    { label: "Instagram", href: "" },
    { label: "X", href: "" },
  ],

  nav: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Programmes", href: "/programmes" },
    { label: "Gallery", href: "/gallery" },
    { label: "Get involved", href: "/get-involved" },
  ],

  privacy: {
    lastUpdated: "December 2026",
    retentionEnquiries: "12 months",
    retentionDonations: "6 years", // TO CONFIRM with the foundation's accountant
  },
};

// The enquiry form's topics. `value` is what /get-involved?type= accepts.
export const enquiryTypes = [
  { value: "donation", label: "Donation" },
  { value: "volunteering", label: "Volunteering" },
  { value: "partnership", label: "Partnership" },
  { value: "general", label: "General" },
] as const;

export type EnquiryTypeValue = (typeof enquiryTypes)[number]["value"];

// Mission and vision wording is a draft built from the brief. TO CONFIRM.
export const about = {
  mission:
    "To open doors for children, women and communities across Ghana through education, health, livelihoods, skills, clean water, disability inclusion and care for older people, working side by side with the communities themselves.",
  vision:
    "A Ghana where every child can learn, every woman can earn a living with dignity, and every community has what it needs to thrive.",
  values: [
    {
      title: "Dignity",
      body: "People are partners, never problems to be solved. We talk about and with them accordingly.",
    },
    {
      title: "Partnership",
      body: "Lasting change is built with communities, local leaders and supporters, not delivered to them.",
    },
    {
      title: "Accountability",
      body: "We aim to be open about what we do and how gifts are used.",
    },
    {
      title: "Hope",
      body: "Every child and every community has strengths to build on. We start there.",
    },
  ],
  // TO CONFIRM: the foundation's real story (who started it, when, why).
  storyPlaceholder:
    "We are preparing to share how Lucy Dzorgbenyiue Global Memorial Foundation began and the people behind it. Please check back soon, or get in touch and we will tell you directly.",
  // TO CONFIRM: real trustees / team members, names and roles. None invented.
  teamPlaceholder:
    "Our team and trustees will be introduced here. If you would like to meet us or learn more, please get in touch.",
};

export type FocusArea = {
  slug: string;
  title: string;
  lede: string;
  description: string;
  activities: string[];
  /** Photo in /public/images, or empty for a colour panel with an icon. */
  image: string;
  alt: string;
  icon: "book" | "heart" | "sprout" | "needle" | "drop" | "hand" | "home";
};

// TO CONFIRM which programmes are active. These are the foundation's focus
// areas; each page describes the kind of work, not results achieved.
export const focusAreas: FocusArea[] = [
  {
    slug: "education",
    title: "Education",
    lede: "School supplies, reading and scholarships, so children can learn and stay in class.",
    description:
      "Every child deserves the chance to learn. Our education focus is about removing the everyday barriers that keep children out of the classroom: the cost of supplies, a lack of books and the fees families struggle to meet.",
    activities: [
      "School supplies such as exercise books, pens and bags",
      "Reading materials and reading support",
      "Scholarships to help children stay in school",
    ],
    image: "/images/reading.jpg",
    alt: "Schoolchildren in orange uniforms reading books together on a bench under a shade tree",
    icon: "book",
  },
  {
    slug: "community-health",
    title: "Community health",
    lede: "Health outreach delivered with local nurses.",
    description:
      "Good health starts close to home. We focus on bringing practical health outreach into communities, working alongside local nurses who already know and are trusted by the families they serve.",
    activities: [
      "Community health outreach with local nurses",
      "Health education for mothers, children and families",
      "Help for families to reach nearby clinics",
    ],
    image: "/images/health.jpg",
    alt: "A community nurse listening to a baby's chest with a stethoscope as the mother smiles",
    icon: "heart",
  },
  {
    slug: "womens-livelihoods",
    title: "Women's livelihoods",
    lede: "Cooperatives and savings groups that help women earn and save.",
    description:
      "When women have an income of their own, whole families benefit. We focus on supporting women's cooperatives and savings groups, led by the women themselves.",
    activities: [
      "Women's cooperatives, for example shea butter processing",
      "Village savings groups",
      "Business and bookkeeping skills",
    ],
    image: "/images/shea.jpg",
    alt: "Women laughing together as they process shea butter in golden light on red earth",
    icon: "sprout",
  },
  {
    slug: "youth-skills",
    title: "Youth skills",
    lede: "Vocational training that opens a path to work.",
    description:
      "Not every young person's path runs through a university. We focus on practical vocational training that leads to a trade and a livelihood.",
    activities: [
      "Vocational training such as tailoring",
      "Mentoring from local tradespeople",
      "Starter tools and support after training",
    ],
    image: "/images/tailoring.jpg",
    alt: "Young women learning to sew at a tailoring training class, working with colourful kente fabric",
    icon: "needle",
  },
  {
    slug: "clean-water",
    title: "Clean water",
    lede: "Boreholes and safe water for communities.",
    description:
      "Clean water means healthier families and more time for school and work. We focus on safe water for communities, starting with boreholes that local committees can look after.",
    activities: [
      "Boreholes for communities without a safe water source",
      "Local water committees to care for each water point",
      "Hygiene education",
    ],
    image: "/images/water.jpg",
    alt: "Children filling yellow jerrycans with clean water at a blue hand-pump borehole",
    icon: "drop",
  },
  {
    slug: "disability-inclusion",
    title: "Disability inclusion",
    lede: "Making sure children and adults with disabilities can learn, work and belong.",
    description:
      "Disability should never decide whether a child goes to school or an adult can earn a living. We work with families, schools and communities to remove the barriers people with disabilities face, from getting around to being accepted.",
    activities: [
      "Mobility aids such as wheelchairs and walking frames",
      "Support for schools and teachers to include every child",
      "Skills training and livelihood support for young people and adults with disabilities",
      "Family support and community awareness to challenge stigma",
    ],
    image: "/images/disability.jpg",
    alt: "A smiling boy who uses a wheelchair working at a desk with classmates while their teacher helps",
    icon: "hand",
  },
  {
    slug: "older-people",
    title: "Care for older people",
    lede: "Company, care and practical support for elders, especially those living alone.",
    description:
      "Our elders raised families and built communities, and many now live alone or with little support. We help communities look after them: regular visits, help with health needs and everyday essentials, and making sure their voices are heard.",
    activities: [
      "Home visits and companionship for elders living alone",
      "Help to reach health checks, glasses and medicines",
      "Food and everyday essentials for those most in need",
      "Bringing generations together through community events",
    ],
    image: "/images/elders.jpg",
    alt: "An elderly woman in a kente-print cloth laughing and holding hands with a young community volunteer on a veranda",
    icon: "home",
  },
];

export type InclusionBandData = {
  slug: string;
  programme: string;
  eyebrow: string;
  headline: string;
  body: string;
  points: string[];
  image: string;
  alt: string;
};

// The two homepage bands that give these programmes extra room.
export const inclusionBands: InclusionBandData[] = [
  {
    slug: "disability",
    programme: "disability-inclusion",
    eyebrow: "Disability inclusion",
    headline: "Everyone belongs in the classroom",
    body: "Children and adults with disabilities in Ghana too often miss out on school, work and community life. We work with families, teachers and local leaders to change that.",
    points: [
      "Wheelchairs and other mobility aids",
      "Support for schools to include every child",
      "Skills and livelihood training",
      "Challenging stigma with families and communities",
    ],
    image: "/images/disability.jpg",
    alt: "A smiling boy who uses a wheelchair working at a desk with classmates while their teacher helps",
  },
  {
    slug: "elders",
    programme: "older-people",
    eyebrow: "Care for older people",
    headline: "No elder left alone",
    body: "Many older people, especially widows and those whose children have moved away, live alone with little support. We help communities make sure their elders are visited, cared for and respected.",
    points: [
      "Regular home visits and companionship",
      "Help to reach health checks and medicines",
      "Food and everyday essentials",
      "Events that bring generations together",
    ],
    image: "/images/elders.jpg",
    alt: "An elderly woman in a kente-print cloth laughing and holding hands with a young community volunteer on a veranda",
  },
];

// Four real ways to take part. Donation details live in the admin panel.
export const waysToHelp = [
  {
    title: "Donate",
    body: "Give by Mobile Money or bank transfer. Every gift, large or small, helps. We do not process online payments on this site.",
    cta: "How to give",
    href: "/get-involved?type=donation",
  },
  {
    title: "Volunteer",
    body: "Offer your time and skills, in Ghana or from wherever you are. Tell us what you can do and we will be in touch.",
    cta: "Offer your time",
    href: "/get-involved?type=volunteering",
  },
  {
    title: "Partner with us",
    body: "Businesses, schools, churches and community groups can work with us on a programme or an appeal.",
    cta: "Start a conversation",
    href: "/get-involved?type=partnership",
  },
  {
    title: "Spread the word",
    body: "Tell a friend, share our page, or invite us to speak. Awareness is a real way to help.",
    cta: "Share on WhatsApp",
    href: `https://wa.me/?text=${encodeURIComponent(
      "Lucy Dzorgbenyiue Global Memorial Foundation supports children, women and communities across Ghana: https://www.lucyglobalfoundation.org",
    )}`,
    external: true,
  },
];

// Phrased as commitments we make, not claims of certification or audit.
export const commitments = [
  {
    title: "Transparency",
    body: "We commit to being open about our work and about how gifts are used.",
  },
  {
    title: "Local leadership",
    body: "We commit to working with and through local leaders, nurses, teachers and women's groups who know their communities best.",
  },
  {
    title: "Dignity in storytelling",
    body: "We commit to sharing photos and stories with consent and care, and to showing people as capable partners, not as objects of pity.",
  },
  {
    // TO CONFIRM: publish the foundation's own safeguarding policy.
    title: "Safeguarding",
    body: "We commit to protecting children and vulnerable adults, and to putting a clear safeguarding policy in place and following it.",
  },
];

// The current appeal. Admin-editable (Appeal page in the admin panel).
// Set `active: false` to hide it everywhere. Every GHS amount and the
// target below is a TO CONFIRM placeholder.
export const appeal = {
  active: true,
  label: "Current appeal",
  headline: "Back-to-School Appeal",
  summary:
    "Help children in Ghana start the school term with what they need to learn with confidence: exercise books, pens, bags and uniforms.",
  // TO CONFIRM: the real fundraising target. Empty = hidden.
  target: "",
  // TO CONFIRM: real GHS amounts. Example items only.
  gifts: [
    {
      amount: "GHS xx (TO CONFIRM)",
      item: "A set of exercise books and pens for one child",
    },
    { amount: "GHS xx (TO CONFIRM)", item: "A school bag" },
    { amount: "GHS xx (TO CONFIRM)", item: "A school uniform" },
    { amount: "GHS xx (TO CONFIRM)", item: "Reading books for a classroom" },
  ],
  terms:
    "Example items only. If an appeal raises more than it needs, we will use the extra for the same cause.", // TO CONFIRM wording
};

export type GalleryItem = {
  slug: string;
  title: string;
  location: string;
  summary: string;
  image: string;
  alt: string;
};

// Gallery / stories from the field. Admin can add and remove photos.
// These four are illustrative photography: replace them with the
// foundation's own photos. The footer says "Some images are illustrative."
export const gallery: GalleryItem[] = [
  {
    slug: "shea-butter-cooperative",
    title: "Women's shea butter cooperative",
    location: "",
    summary:
      "Women working and laughing together as they process shea butter at golden hour.",
    image: "/images/shea.jpg",
    alt: "Women laughing together as they process shea butter in golden light on red earth",
  },
  {
    slug: "community-health-outreach",
    title: "Community health outreach",
    location: "",
    summary: "A community nurse checks a baby's health as the mother looks on.",
    image: "/images/health.jpg",
    alt: "A community nurse listening to a baby's chest with a stethoscope as the mother smiles",
  },
  {
    slug: "tailoring-training",
    title: "Tailoring training",
    location: "",
    summary:
      "Young women learning to sew at a tailoring class, working with kente fabric.",
    image: "/images/tailoring.jpg",
    alt: "Young women learning to sew at a tailoring training class, working with colourful kente fabric",
  },
  {
    slug: "back-to-school",
    title: "Back to school",
    location: "",
    summary: "A schoolgirl with her exercise books, ready to learn.",
    image: "/images/girl.jpg",
    alt: "A smiling schoolgirl in a school uniform holding her exercise books in warm evening light",
  },
  {
    slug: "reading-under-the-tree",
    title: "Reading under the tree",
    location: "",
    summary: "Pupils sharing books on a bench in the shade after class.",
    image: "/images/reading.jpg",
    alt: "Schoolchildren in orange uniforms reading books together on a bench under a shade tree",
  },
  {
    slug: "clean-water",
    title: "Clean water",
    location: "",
    summary: "Children filling jerrycans at a village borehole.",
    image: "/images/water.jpg",
    alt: "Children filling yellow jerrycans with clean water at a blue hand-pump borehole",
  },
  {
    slug: "everyone-in-class",
    title: "Everyone in class",
    location: "",
    summary: "A pupil who uses a wheelchair learning alongside his classmates.",
    image: "/images/disability.jpg",
    alt: "A smiling boy who uses a wheelchair working at a desk with classmates while their teacher helps",
  },
  {
    slug: "time-with-elders",
    title: "Time with our elders",
    location: "",
    summary: "A volunteer sharing an afternoon with an elder on her veranda.",
    image: "/images/elders.jpg",
    alt: "An elderly woman in a kente-print cloth laughing and holding hands with a young community volunteer on a veranda",
  },
];

// Shown on /get-involved and editable in the admin panel. TO CONFIRM every
// number and account name. We never take online card payments on this site.
export const defaultDonationDetails = [
  "Mobile Money: network, number and account name TO CONFIRM",
  "Bank transfer: bank, account name and account number TO CONFIRM",
  "Please use your name as the payment reference, and send us a short message so we can thank you.",
].join("\n");
