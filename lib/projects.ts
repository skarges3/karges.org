export type ProjectImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type Project = {
  slug: string;
  title: string;
  excerpt: string;
  tags: string[];
  link?: string;
  featured: boolean;
  thumbnail: string;
  thesis: string;
  images: ProjectImage[];
  contributions: string[];
};

const img = (
  file: string,
  alt: string,
  width: number,
  height: number
): ProjectImage => ({ src: `/images/portfolio/${file}`, alt, width, height });

// Featured projects first, newest to oldest, then earlier work.
export const projects: Project[] = [
  {
    slug: "the-inlet",
    title: "The Inlet",
    excerpt: "A quiet front door for a psychotherapy practice in Virginia.",
    tags: ["design", "development", "next.js"],
    link: "https://www.theinletpsychotherapy.com",
    featured: true,
    thumbnail: "/images/portfolio/inlet-thumb.jpg",
    thesis:
      "How should a therapy practice feel online before the first session? Like the place itself: calm, warm, and unhurried, with every practical answer one click away.",
    images: [
      img("inlet-01.jpg", "The Inlet homepage hero", 1600, 1000),
      img("inlet-02.jpg", "Introduction beside an arch-framed photo of the office", 1600, 923),
      img("inlet-03.jpg", "“A Specialized Approach to Care” section", 1600, 1090),
    ],
    contributions: [
      "Next.js site, statically rendered for speed",
      "Soft, arch-framed visual language drawn from the practice’s logo",
      "Privacy-first contact: a prefilled email instead of a form, so no health information is collected on the site",
      "Plain-language services, insurance, and fee pages",
    ],
  },
  {
    slug: "mofad",
    title: "Museum of Food and Drink",
    excerpt:
      "A story-gathering project featured in MOFAD’s exhibition Making the Nation’s Table.",
    tags: ["development", "physical exhibit"],
    link: "https://legacyquiltproject.mofad.org",
    featured: true,
    thumbnail: "/images/portfolio/mofad-thumb.jpg",
    thesis:
      "How can a museum tell the history of African-American cuisine? A digital and physical quilt woven together into one experience that brings each story to life.",
    images: [
      img("mofad-01.jpg", "Homepage hero", 1600, 936),
      img("mofad-02.jpg", "“Featured This Week” section", 1600, 952),
      img("mofad-03.jpg", "Filtering and searching the quilt", 1600, 989),
      img("mofad-04.jpg", "Example quilt square detail, curated", 1600, 1027),
      img("mofad-05.jpg", "Example quilt square detail, user generated", 1600, 1024),
      img("mofad-06.jpg", "Submit your story form", 1600, 993),
    ],
    contributions: [
      "Headless WordPress setup",
      "Gatsby static site generation for maximum performance and flexibility",
      "User submission form and approval process",
      "Physical installation of an exhibit-specific instance of the digital quilt, navigated with a game controller 🕹",
    ],
  },
  {
    slug: "canopy",
    title: "Canopy",
    excerpt: "A humidifier for the modern human.",
    tags: ["development", "shopify"],
    link: "https://getcanopy.co/",
    featured: true,
    thumbnail: "/images/portfolio/canopy-thumb.jpg",
    thesis:
      "Can the humble humidifier really be reinvented? Yes, but only with breakthrough technology, a focus on wellness, and of course: aesthetic.",
    images: [
      img("canopy-01.jpg", "Canopy website", 1600, 1157),
      img("canopy-02.jpg", "Canopy website", 1600, 1158),
    ],
    contributions: [
      "Custom Shopify storefront",
      "Custom subscription integration",
      "Helped the startup raise a huge Series A and scale",
    ],
  },
  {
    slug: "smakk",
    title: "SMAKK Studios",
    excerpt: "A boutique branding and web agency in NYC.",
    tags: ["development"],
    link: "https://smakkstudios.com",
    featured: true,
    thumbnail: "/images/portfolio/smakk-thumb.jpg",
    thesis:
      "How does an agency that wants to do good attract clients that want to do good? Big statements above the fold and no compromises on design and performance.",
    images: [
      img("smakk-01.jpg", "SMAKK homepage", 1600, 1068),
      img("smakk-02.jpg", "SMAKK homepage", 1600, 1068),
      img("smakk-03.jpg", "SMAKK homepage", 1600, 1068),
    ],
    contributions: [
      "Custom CMS creation with the Contentful API",
      "Perfect score on Google Lighthouse for performance",
      "Gatsby static site generation for maximum performance and flexibility",
      "Netlify functions for lead generation",
    ],
  },
  {
    slug: "truffle",
    title: "Truffle",
    excerpt: "Organization, meet elegance.",
    tags: ["development", "shopify"],
    link: "https://truffleco.com/",
    featured: true,
    thumbnail: "/images/portfolio/truffle-thumb.jpg",
    thesis:
      "How can we leverage Shopify to make store management seamless? Make a super fast theme that uses best practices and maximum flexibility through modularity.",
    images: [
      img("truffle-01.jpg", "Truffle website", 1600, 965),
      img("truffle-02.jpg", "Truffle website", 1600, 1081),
      img("truffle-03.jpg", "Truffle website", 1600, 1052),
      img("truffle-04.jpg", "Truffle website", 1600, 1052),
    ],
    contributions: [
      "Custom Shopify storefront",
      "Used Shopify Online Store 2.0 to simplify store management",
      "Doubled store speed, from “slower than other stores” to “faster than other stores”",
      "Custom gift bag and gift wrap module for the cart",
    ],
  },
  {
    slug: "dashing-diva",
    title: "Dashing Diva",
    excerpt: "A fresh start for an industry giant.",
    tags: ["development", "shopify"],
    link: "https://dashingdiva.com/",
    featured: true,
    thumbnail: "/images/portfolio/dashing-diva-thumb.jpg",
    thesis:
      "How do we steward a massive brand into a new era? Make it fun; make it social.",
    images: [
      img("diva-01.jpg", "Dashing Diva website", 1600, 856),
      img("diva-02.jpg", "Dashing Diva website", 1600, 1003),
      img("diva-03.jpg", "Dashing Diva website", 1600, 1029),
      img("diva-04.jpg", "Dashing Diva website", 1600, 912),
    ],
    contributions: [
      "Custom Shopify storefront",
      "Custom Instagram integration with FourSixty and Okendo",
      "Shopify store speed improvements",
    ],
  },
  {
    slug: "generous-giving",
    title: "Generous Giving",
    excerpt: "A non-profit on a mission of self-replication.",
    tags: ["design", "branding", "development", "animation", "salesforce"],
    link: "https://generousgiving.org",
    featured: false,
    thumbnail: "/images/portfolio/generous-giving-thumb.jpg",
    thesis:
      "How does a small non-profit leverage the power of data and design to 10x their reach? Create a single source of truth, and deliver tools that empower volunteers.",
    images: [
      img("gg-01.jpg", "Generous Giving homepage", 1600, 1068),
      img("gg-02.jpg", "Generous Giving homepage", 1600, 1068),
    ],
    contributions: [
      "Rebranded the entire organization in 2017",
      "Created a fully custom invitation system on top of Salesforce",
      "Built their website on Craft CMS",
      "Implemented a custom portal for volunteer management",
    ],
  },
  {
    slug: "milemark",
    title: "Milemark",
    excerpt: "Custom Shopify for a custom shirt brand.",
    tags: ["design", "development", "shopify", "react"],
    featured: false,
    thumbnail: "/images/portfolio/milemark-thumb.jpg",
    thesis:
      "How do you sell fully custom shirts on a platform like Shopify? Build a customizer app in React and replace the product page with it.",
    images: [
      img("mm-01.jpg", "Milemark homepage", 1600, 1197),
      img("mm-02.jpg", "Milemark shirt customizer", 1600, 1213),
      img("mm-03.jpg", "Milemark shirt customizer", 1600, 1119),
      img("mm-04.jpg", "Milemark website", 1600, 1036),
    ],
    contributions: [
      "Wireframes and UX testing for the shirt customizer",
      "Designed the base modules of the site",
      "Built an icon system for the customizer",
      "Maintained and improved the customizer React app",
    ],
  },
  {
    slug: "pairity",
    title: "Pairity",
    excerpt: "Using AI to humanize debt collection.",
    tags: ["design", "ux", "development", "web animation"],
    link: "https://www.pairity.ai/",
    featured: false,
    thumbnail: "/images/portfolio/pairity-thumb.jpg",
    thesis:
      "How do you animate AI? Performant web animations that make the complex simple.",
    images: [
      img("pairity-01.jpg", "Pairity homepage", 1600, 1068),
      img("pairity-02.jpg", "Pairity homepage", 1600, 1068),
    ],
    contributions: [
      "Custom CMS integration with Contentful",
      "Blazing fast speed with Gatsby",
      "SEO optimization for a blog",
      "SVG web animation",
    ],
  },
];

export const otherClients = [
  "Viacom",
  "Vispero",
  "The Century Foundation",
  "Two Blind Brothers",
  "The Lip Bar",
  "Mason Interactive",
  "MDSolarSciences",
  "Mother Dirt",
  "Rucker Roots",
];

export const getProject = (slug: string) =>
  projects.find((p) => p.slug === slug);
