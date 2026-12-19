export const ADDRESS = {
  line1: "No. 32, Marriyamman Kovil Street",
  locality: "Ramanathapuram",
  region: "Tamil Nadu",
  postalCode: "623501",
  country: "India",
  countryCode: "IN",
};

export const ADDRESS_SHORT = `${ADDRESS.line1}, ${ADDRESS.locality} – ${ADDRESS.postalCode}`;
export const ADDRESS_FULL = `${ADDRESS.line1}, ${ADDRESS.locality}, ${ADDRESS.region} – ${ADDRESS.postalCode}, ${ADDRESS.country}`;

export const SITE = {
  name: "Zeshin",
  url: "https://www.zeshin.in",
  email: "zeshin.company@gmail.com",
  tagline: "Technology that moves businesses forward.",
  location: `${ADDRESS.locality}, ${ADDRESS.region}, ${ADDRESS.country}`,
  street: ADDRESS.line1,
  address: ADDRESS_SHORT,
  addressFull: ADDRESS_FULL,
  postalCode: ADDRESS.postalCode,
};

export type LinkKind = "web" | "linkedin" | "instagram";
export type ProfileLink = { kind: LinkKind; label: string; href: string | null; handle?: string };

export function realLinks(links: ProfileLink[]): (ProfileLink & { href: string })[] {
  return links.filter((l): l is ProfileLink & { href: string } => typeof l.href === "string" && l.href.length > 0);
}

export const COMPANY_LINKS: ProfileLink[] = [
  { kind: "web", label: "Website", href: "https://www.zeshin.in" },
  { kind: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/company/zeshin/" },
  { kind: "instagram", label: "Instagram", href: null }, // TODO(owner): add Instagram URL
];

export const NAV = [
  { href: "/products", label: "Products" },
  { href: "/about", label: "About" },
  { href: "/team", label: "Team" },
  { href: "/contact", label: "Contact" },
];

export const IMAGES = {
  stairs: "/images/studio-stairs.svg",
  studio: "/images/studio.jpg",
  blueprint: "/images/blueprint.jpg",
};

export const SERVICES = [
  { n: "01", t: "SaaS products", d: "We design and build our own software, from first sketch to something people can rely on every day." },
  { n: "02", t: "Custom software", d: "When off-the-shelf doesn't fit, we build tools around how a business actually works." },
  { n: "03", t: "Business websites", d: "Clean, quick websites that tell a business's story and are easy to keep updated." },
  { n: "04", t: "AI automation", d: "We find the boring, repeated work and teach software to do it properly." },
];

export const PRODUCTS = [
  {
    n: "01", name: "Canteen", short: "Order ahead and tell the kitchen how much to cook.",
    lead: "Workplace canteens run on guesswork — how many will eat today? Canteen lets people order ahead, shows the day's menu, and tells the kitchen how much to cook. Less waste, shorter queues.",
    does: ["Order ahead from the day's menu", "Meal counts the kitchen can trust", "Simple payments, no loose change"],
    for: "Offices and workshops with a canteen",
  },
  {
    n: "02", name: "School", short: "Attendance, fees and parent messages in one quiet place.",
    lead: "Schools run on paper, phone calls and patience. School puts attendance, homework, fees and messages to parents in one quiet place that just works.",
    does: ["Attendance in a few taps", "Fees and receipts without the ledger", "Notes that reach parents, not the void"],
    for: "Schools and the people who run them",
  },
  {
    n: "03", name: "Campus", short: "Timetables, hostels and records for colleges run by small teams.",
    lead: "Colleges are schools with more moving parts. Campus handles timetables, hostels, events and records for the small teams that keep a big place running.",
    does: ["Timetables that survive real life", "Hostel rooms, allocated fairly", "One calendar for the whole campus"],
    for: "Colleges and their admin teams",
  },
  {
    n: "04", name: "Food Delivery", short: "A fair, local way for restaurants to take orders and deliver.",
    lead: "Big delivery apps take a heavy cut from small restaurants. Ours is a fair, local way to take orders and get food delivered, so the money stays with the people who cook.",
    does: ["Orders straight to the kitchen", "Local riders, fair delivery fees", "A page for every restaurant"],
    for: "Local restaurants and their regulars",
  },
  {
    n: "05", name: "Health", short: "Queues, records and reminders for small clinics and hospitals.",
    lead: "Small clinics and hospitals do difficult work with old tools. Health keeps queues, records and reminders in order, so mornings run a little kinder.",
    does: ["A queue you can see, not shout at", "Patient records that stay put", "Reminders that reach the right person"],
    for: "Clinics and small hospitals",
  },
];

export const PHONES = [
  { display: "+91 63741 69846", tel: "+916374169846" },
  { display: "+91 90477 96739", tel: "+919047796739" },
  { display: "+91 80567 03918", tel: "+918056703918" },
];

export type TeamMember = {
  name: string;
  role: string;
  photo: string;
  d: string;
  links: ProfileLink[];
};

export const TEAM: TeamMember[] = [
  {
    name: "Nandhu S Mahendran",
    role: "Founder & CEO",
    photo: "/images/team/nandhu.PNG",
    d: "Leads Zeshin from vision to delivery — product direction, partnerships and every CEO-level decision. If it shapes where the company goes, it starts here.",
    links: [
      { kind: "web", label: "Portfolio", href: null }, // TODO(owner): add portfolio
      { kind: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/in/nandhu-s-mahendran", handle: "nandhu-s-mahendran" },
      { kind: "instagram", label: "Instagram", href: "https://www.instagram.com/nandhu_s.m/", handle: "nandhu_s.m" },
    ],
  },
  {
    name: "Yogesh V",
    role: "Co-Founder & COO",
    photo: "/images/team/yogesh.jpg",
    d: "Runs all development operations and technical work — architecture, builds, releases, and keeping what we ship reliable day after day.",
    links: [
      { kind: "web", label: "Portfolio", href: "https://yogesh.zeshin.in", handle: "yogesh.zeshin.in" },
      { kind: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/in/yogesh-v-dev", handle: "yogesh-v-dev" },
      { kind: "instagram", label: "Instagram", href: "https://www.instagram.com/yo.geekz/", handle: "yo.geekz" },
    ],
  },
  {
    name: "Sulthan Syed Ibrahim J",
    role: "Co-Founder & CFO",
    photo: "/images/team/sulthan.png",
    d: "Owns the finances and client follow-ups — budgets, invoices, and making sure every client gets a clear answer, quickly.",
    links: [
      { kind: "web", label: "Portfolio", href: null }, // TODO(owner): add portfolio
      { kind: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/in/sulthan-syed-ibrahim-176396284", handle: "sulthan-syed-ibrahim-176396284" },
      { kind: "instagram", label: "Instagram", href: "https://www.instagram.com/h_.i_.m/", handle: "h_.i_.m" },
    ],
  },
];

export const BELIEFS = [
  { n: "01", t: "Plain words, plain software", d: "If we can't explain it simply, we haven't finished building it." },
  { n: "02", t: "Slow is fine. Fake is not.", d: "Our products page says exactly what's real. We'd rather ship late than pretend." },
  { n: "03", t: "We answer our own email", d: "No ticket numbers. When you write, a person who builds things writes back." },
  { n: "04", t: "Built where we live", d: "Ramanathapuram is home, not a pin on an outsourcing map. We're building for our neighbours first." },
];
