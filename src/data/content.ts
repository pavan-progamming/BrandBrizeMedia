// ─────────────────────────────────────────────────────────────
// BRAND BRIDGE MEDIA — CONTENT DATA
// Edit everything about the site's real-world content here:
// clients, projects, services and social links.
// You should not need to touch component code to add a project
// or client — just add an entry to the arrays below.
// ─────────────────────────────────────────────────────────────

export const WHATSAPP_NUMBER = "919999999999"; // REPLACE: your WhatsApp number, country code, no + or spaces
export const WHATSAPP_MESSAGE = "Hi Brand Bridge Media, I'd like to discuss a project.";

export const CONTACT = {
  email: "hello@brandbridgemedia.com", // REPLACE with real email
  instagram: "https://instagram.com/brandbridgemedia", // REPLACE with real URL
  youtube: "https://youtube.com/@brandbridgemedia", // REPLACE with real URL
  linkedin: "https://linkedin.com/company/brandbridgemedia", // REPLACE with real URL
};

export const NAV_LINKS = [
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "Process", href: "#process" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export type Client = { name: string };

// REPLACE: add your real client names here (logos can be swapped in later —
// see ClientLogos.tsx for where a logo image could replace the text mark)
export const CLIENTS: Client[] = [
  { name: "Trishakti Interiors" },
  { name: "Nandyal Organic Millet House" },
  { name: "Client 03" },
  { name: "Client 04" },
  { name: "Client 05" },
  { name: "Client 06" },
  { name: "Client 07" },
  { name: "Client 08" },
  { name: "Client 09" },
  { name: "Client 10" },
];

export type ProjectCategory = "video" | "reels" | "branding" | "graphics" | "ads";

export type Project = {
  slug: string;
  client: string;
  industry: string;
  categories: ProjectCategory[];
  services: string[];
  description: string;
  objective: string;
  whatWeDid: string;
  contentCreated: string;
  result: string;
  // REPLACE WITH CLIENT PROJECT IMAGE — path under /src/assets or a hosted URL
  image?: string;
  // REPLACE WITH CLIENT PROJECT VIDEO — direct MP4/WebM URL, e.g. /reels/client.mp4 under public
  video?: string;
};

// REPLACE placeholder projects with real ones. Add a new object to this
// array for every new project — no other file needs to change.
export const PROJECTS: Project[] = [
  {
    slug: "trishakti-interiors",
    client: "Trishakti Interiors",
    industry: "Interior Design",
    categories: ["video", "reels", "graphics"],
    services: ["Content Production", "Video Editing", "Social Media Content"],
    description:
      "On-location shoots and edited reels covering finished interior projects and the studio's design process.",
    objective:
      "Build a visual library that shows the studio's craftsmanship and helps prospective clients picture their own space.",
    whatWeDid:
      "Visited completed projects, shot interior walkthroughs and detail footage, then edited a set of reels and social posts.",
    contentCreated: "Reels, interior walkthroughs, social media graphics.",
    result: "Results and campaign metrics available upon request.",
  },
  {
    slug: "nandyal-organic-millet-house",
    client: "Nandyal Organic Millet House",
    industry: "Food & Retail",
    categories: ["video", "reels"],
    services: ["Video Production", "Social Media Reels"],
    description:
      "Product and process videos shot on-site, turned into short-form reels for the brand's social channels.",
    objective: "Introduce the brand's organic millet products to a wider local audience through short-form video.",
    whatWeDid:
      "Filmed the production process and finished products on location, edited for vertical, social-first viewing.",
    contentCreated: "Product reels, process footage, short-form edits.",
    result: "Results and campaign metrics available upon request.",
  },
  {
    slug: "project-03",
    client: "[CLIENT NAME]",
    industry: "[Industry]",
    categories: ["branding", "graphics"],
    services: ["Graphic Design", "Social Media Content"],
    description: "[PROJECT DESCRIPTION WILL BE ADDED HERE]",
    objective: "[Add objective]",
    whatWeDid: "[Add summary of the work]",
    contentCreated: "[Add content types delivered]",
    result: "Results and campaign metrics available upon request.",
  },
  {
    slug: "project-04",
    client: "[CLIENT NAME]",
    industry: "[Industry]",
    categories: ["ads"],
    services: ["Paid Advertising", "Video Editing"],
    description: "[PROJECT DESCRIPTION WILL BE ADDED HERE]",
    objective: "[Add objective]",
    whatWeDid: "[Add summary of the work]",
    contentCreated: "[Add content types delivered]",
    result: "Results and campaign metrics available upon request.",
  },
];

export const PORTFOLIO_FILTERS: { label: string; value: "all" | ProjectCategory }[] = [
  { label: "All", value: "all" },
  { label: "Video", value: "video" },
  { label: "Reels", value: "reels" },
  { label: "Branding", value: "branding" },
  { label: "Graphics", value: "graphics" },
  { label: "Ads", value: "ads" },
];

export const WHAT_WE_DO = [
  {
    number: "01",
    title: "Content Production",
    description: "On-location shoots, reels and visual storytelling created around your business.",
  },
  {
    number: "02",
    title: "Video Editing",
    description: "Professional editing designed for Instagram, YouTube, advertisements and digital platforms.",
  },
  {
    number: "03",
    title: "Social Media Growth",
    description: "Consistent organic content designed to build attention, trust and brand presence.",
  },
  {
    number: "04",
    title: "Paid Media",
    description: "Creative assets and advertising support designed to put your brand in front of the right audience.",
  },
  {
    number: "05",
    title: "Web & App Development",
    description: "We design and build responsive websites, online stores and mobile apps for iOS and Android.",
  },
  {
    number: "06",
    title: "Branding & Design",
    description: "From your logo to your product screens, we give your brand a consistent visual identity.",
  },
];

export const WORKFLOW_STEPS = [
  { number: "01", title: "Visit", description: "We come to your location and understand the environment, people and brand." },
  { number: "02", title: "Understand", description: "We learn what makes your business different." },
  { number: "03", title: "Plan", description: "We develop content ideas around your audience and goals." },
  { number: "04", title: "Shoot", description: "We capture real moments, products, people and stories." },
  { number: "05", title: "Edit", description: "We turn raw footage into engaging social-first content." },
  { number: "06", title: "Grow", description: "We help you build a consistent digital presence." },
];

export const WHY_US = [
  {
    number: "01",
    title: "We Come To You",
    description: "We don't always wait for content to reach us. We go where your business happens.",
  },
  {
    number: "02",
    title: "Real Content",
    description: "We capture your real business, people, products and environment.",
  },
  {
    number: "03",
    title: "Content + Strategy",
    description: "We think beyond individual videos and focus on consistent brand presence.",
  },
  {
    number: "04",
    title: "One Creative Partner",
    description: "From shooting and editing to graphics and advertising creatives, keep your content workflow in one place.",
  },
];

export type Service = {
  number: string;
  title: string;
  items: string[];
  primary?: boolean;
  comingSoon?: boolean;
};

export const SERVICES: Service[] = [
  {
    number: "01",
    title: "Video Production",
    items: ["On-location shooting", "Reels", "Business videos", "Product videos", "Promotional videos"],
    primary: true,
  },
  {
    number: "02",
    title: "Video Editing",
    items: ["Instagram Reels", "YouTube videos", "Short-form content", "Promotional edits", "Ad creatives"],
    primary: true,
  },
  {
    number: "03",
    title: "Social Media Management",
    items: ["Content planning", "Organic reels", "Publishing & scheduling", "Community management", "Social media creatives"],
    primary: true,
  },
  {
    number: "04",
    title: "Branding & Graphic Design",
    items: ["Brand strategy", "Logos & visual identity", "Social posts", "Thumbnails", "Promotional creatives", "Brand graphics"],
  },
  {
    number: "05",
    title: "Paid Advertising",
    items: ["Ad creatives", "Campaign content", "Social media advertising support"],
  },
  {
    number: "06",
    title: "Website Development",
    items: ["Web design", "Responsive websites", "E-commerce stores", "Landing pages"],
  },
  {
    number: "07",
    title: "Mobile App Development",
    items: ["UX and interface design", "iOS apps", "Android apps"],
  },
  {
    number: "08",
    title: "Custom CRM Development",
    items: ["Lead tracking", "Sales pipelines", "Team dashboards"],
  },
  {
    number: "09",
    title: "AI Automation",
    comingSoon: true,
    items: ["AI assistants", "Workflow automation", "Business integrations"],
  },
];

export const CONTACT_NEEDS = [
  ...SERVICES.filter(service => !service.comingSoon).map(service => service.title),
  "Reels",
  "Other",
];

export const TESTIMONIALS_PLACEHOLDER = [1, 2, 3];
