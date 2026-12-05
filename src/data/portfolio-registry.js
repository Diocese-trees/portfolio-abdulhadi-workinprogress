// Single Source of Truth for Abdul Hadi Lakhpatwala (Dani)
// Written in clear, simple English so anyone can read it in seconds.

export const CONTACT_CONFIG = {
  provider: 'web3forms',
  web3formsAccessKey: '',
  formspreeEndpoint: '',
};

export const IDENTITY = {
  name: 'Abdul Hadi',
  fullName: 'Abdul Hadi Lakhpatwala',
  alias: 'Dani',
  designation: 'Marketer',
  location: 'Karachi, Sindh, Pakistan',
  coordinates: '24.8607° N, 67.0011° E',
  languages: ['English', 'Urdu'],
  email: 'abdulhadi.45879@gmail.com',
  portraits: [
    { src: './assets/abdul-hadi-portrait.jpg', alt: 'Abdul Hadi Lakhpatwala', caption: 'Karachi, Pakistan · Marketer' },
  ],
  socials: [
    { label: 'WEBSITE', handle: 'diocese-trees.github.io', url: 'https://diocese-trees.github.io/discreet/' },
    { label: 'LINKEDIN', handle: 'in/abdulhadi-lakhpatwala', url: 'https://www.linkedin.com/in/abdulhadi-lakhpatwala/' },
    { label: 'GITHUB', handle: 'Diocese-trees', url: 'https://github.com/Diocese-trees' },
    { label: 'INSTAGRAM', handle: '@diocese.trees', url: 'https://www.instagram.com/diocese.trees/' },
  ],
  proofMetrics: [
    { value: '3+ Years', label: 'Social Media & Marketing' },
    { value: '31,000+', label: 'Real Organic Views' },
    { value: '700+', label: 'Event Signups' },
    { value: '30+ People', label: 'Teams & Events Led' },
  ],
  howIWork: {
    style: 'Remote or in-person, depending on what the job needs',
    messageRule: 'Add a clear subject line when you message me on Slack or WhatsApp',
    meetingRule: 'Send a short agenda before any call so we do not waste time',
    bestHoursPKT: ['3:00 PM – 12:00 AM PKT', '10:00 PM – 3:00 AM PKT'],
  },
};

export const STOIC_QUOTES = [
  { id: 'q1', theme: 'COMMITMENT', text: 'Do what must be done within capacity, based on what is possible.', cite: 'Personal Rule' },
  { id: 'q2', theme: 'STRATEGY', text: 'The impediment to action advances action. What stands in the way becomes the way.', cite: 'Marcus Aurelius · Meditations 5.20' },
  { id: 'q3', theme: 'CONFIDENCE', text: 'You have power over your mind—not outside events. Realize this, and you will find strength.', cite: 'Marcus Aurelius · Meditations' },
  { id: 'q4', theme: 'BRAND PRESENCE', text: 'Waste no more time arguing about what a good man should be. Be one.', cite: 'Marcus Aurelius · Meditations 10.16' },
  { id: 'q5', theme: 'STAYING TRUE TO WORD', text: 'If it is not right, do not do it; if it is not true, do not say it.', cite: 'Marcus Aurelius · Meditations 12.17' },
  { id: 'q6', theme: 'COMMITMENT', text: 'Concentrate every minute like a Roman—on doing what is in front of you with precise and genuine seriousness.', cite: 'Marcus Aurelius · Meditations 2.5' },
  { id: 'q7', theme: 'KINSHIP', text: 'We were made to work together, like feet, hands, and eyes, like the two rows of teeth, upper and lower.', cite: 'Marcus Aurelius · Meditations 2.1' },
  { id: 'q8', theme: 'STRATEGY', text: 'Look well into thyself; there is a source of strength which will always spring up if thou wilt always look.', cite: 'Marcus Aurelius · Meditations 7.59' },
  { id: 'q9', theme: 'CONFIDENCE', text: 'Nothing happens to any man that he is not formed by nature to bear.', cite: 'Marcus Aurelius · Meditations 5.18' },
  { id: 'q10', theme: 'DISCIPLINE', text: 'Objective judgment, now, at this very moment. Unselfish action, now, at this very moment.', cite: 'Marcus Aurelius · Meditations 9.6' },
];

export function rollStoicQuote(prevId) {
  const pool = STOIC_QUOTES.filter((q) => q.id !== prevId);
  return pool[Math.floor(Math.random() * pool.length)] || STOIC_QUOTES[0];
}

export const WHO_DATA = {
  bioLines: [
    'I am a marketer who starts every project with clear writing.',
    'For the past three years, I have helped brands grow through honest copy, short-form video, and real-world events.',
    'I have worked with agencies, startups, and teams of 30+ people in Karachi and online.',
  ],
  credentials: [
    'BBA in Marketing — FUUAST Karachi (2023–2027)',
    '31,000+ organic views across personal brands and short videos',
    '1st Place — 2025 HVP Inter-University Viral Reel Contest (HWIT)',
    'Award-nominated 60-second AI short film — Absolutely AI (Brisbane)',
    'Google AI & Prompting Essentials · DigiSkills BI & Marketing',
  ],
};

const randomPct = () => 38 + Math.floor(Math.random() * 59);

export const WHEN_DATA = {
  currentProjects: [
    {
      id: 'brandvegen',
      name: 'Brandvegen (Advegen)',
      role: 'Content Strategist & Partnerships',
      period: 'Oct 2026 – Now',
      progress: randomPct(),
      brandColor: '#381652',
      brandSecondary: '#43225E',
      brandAccent: '#C1A4D2',
      logo: './assets/advegen-mark-white.png',
      modalLogo: './assets/advegen-light.jpg',
      logoSurface: 'transparent',
      modalLogoSurface: '#F3F0F6',
      logoMode: 'full-lockup',
      tagline: 'Branding built on strategy.',
      palette: [
        { name: 'Deep Purple', hex: '#2D133D' },
        { name: 'Advegen Purple', hex: '#43225E' },
        { name: 'Lilac', hex: '#C1A4D2' },
        { name: 'Mist', hex: '#F3F0F6' },
      ],
      brandRules: 'Flat white mark on Deep Purple (#2D133D) or Advegen Purple (#43225E) only. No gradients, glow, or drop shadows on the logo.',
      summary: 'Part of Advegen — branding built on strategy. Writing clear brand plans, social posts, and a 17-page guide for honest ads.',
      details: [
        'Planned social content, company profiles, and LinkedIn carousels.',
        'Built a 100-point checklist to check ads before they go live.',
        'Every claim must be real — never make up fake numbers or discounts.',
      ],
    },
    {
      id: 'emplowise',
      name: 'Emplowise',
      role: 'Co-Founder',
      period: 'Ongoing',
      progress: randomPct(),
      brandColor: '#081B3E',
      brandSecondary: '#009B65',
      brandAccent: '#5EEAD4',
      logo: './assets/emplowise-full-white.png',
      modalLogo: './assets/emplowise-logo.png',
      logoSurface: 'transparent',
      modalLogoSurface: '#FFFFFF',
      logoMode: 'full-banner',
      tagline: 'Clarity built on structure.',
      palette: [
        { name: 'Emplowise Navy', hex: '#081B3E' },
        { name: 'Growth Emerald', hex: '#009B65' },
        { name: 'Aqua Highlight', hex: '#5EEAD4' },
        { name: 'Ice Teal Mist', hex: '#F0F9F9' },
      ],
      brandRules: 'Flat navy, emerald, teal, and white only. No gradients, drop shadows, or busy photo backgrounds behind the hexagonal E mark.',
      url: 'https://diocese-trees.github.io/Emplowise-Website-Phase-I/',
      summary: 'Clarity built on structure. Helping small and growing Pakistani businesses (5 to 100 people) set up simple remote HR.',
      details: [
        'Created easy steps for hiring, screening, and onboarding remote staff.',
        'Built the first public website and brand message for local business owners.',
      ],
    },
    {
      id: 'emplowstart',
      name: 'Emplowstart',
      role: 'Co-Founder · Free Career Course',
      period: 'Ongoing',
      progress: randomPct(),
      brandColor: '#0A3A40',
      brandSecondary: '#081B3E',
      brandAccent: '#5EEAD4',
      logo: './assets/emplostart-full-white.png',
      modalLogo: './assets/emplostart-logo.png',
      logoSurface: 'transparent',
      modalLogoSurface: '#FFFFFF',
      logoMode: 'full-banner',
      tagline: 'Empower people. Simplify work. Build momentum.',
      palette: [
        { name: 'Deep Slate Teal', hex: '#0A3A40' },
        { name: 'Emplowise Navy', hex: '#081B3E' },
        { name: 'Growth Emerald', hex: '#009B65' },
        { name: 'Aqua Highlight', hex: '#5EEAD4' },
      ],
      brandRules: 'Part of the Emplowise family: flat Deep Teal, Navy, Growth Emerald, and Aqua Highlight. No gradients or drop shadows.',
      url: 'https://diocese-trees.github.io/Emplowise-Website-Phase-I/',
      summary: 'A free six-part career guide from Emplowise that helps young people get ready for real jobs.',
      details: [
        'Covers writing a clear CV, reaching out to companies, and doing well in interviews.',
        'Connects learners directly with the hiring teams using Emplowise.',
      ],
    },
    {
      id: 'tcn',
      name: 'The Creative Nexus',
      role: 'Founding Member · Growth Lead',
      period: 'Oct 2026 – Now',
      progress: randomPct(),
      brandColor: '#102849',
      brandSecondary: '#0B192C',
      brandAccent: '#D4AF37',
      logo: './assets/tcn-full-transparent.png',
      modalLogo: './assets/tcn-logo.png',
      logoSurface: 'transparent',
      modalLogoSurface: '#FFFFFF',
      logoMode: 'full-banner',
      tagline: 'Creative connections built with purpose.',
      palette: [
        { name: 'Midnight Navy', hex: '#0B192C' },
        { name: 'Nexus Gold', hex: '#D4AF37' },
        { name: 'Pure White', hex: '#FFFFFF' },
      ],
      brandRules: 'Primary navy wordmark sits on Pure White (#FFFFFF); reverse white wordmark sits on Midnight Navy (#102849). Never recolor, stretch, or add shadows.',
      url: 'https://diocese-trees.github.io/the-creative-nexus/index.html',
      summary: 'Creative connections built with purpose. A Karachi community for young creators and builders across six active groups.',
      details: [
        'Six groups: TCN Speak, TCN Write, TCN Films, TCN Network, TCN Lounge, and ELITE.',
        'Ran online campaigns for big local events like Nexora Esports 2026 and CEGA Animation Frame.',
      ],
    },
    {
      id: 'elite',
      name: 'ELITE',
      role: 'TCN Leadership Group',
      period: 'Ongoing',
      progress: randomPct(),
      brandColor: '#1E4E5F',
      brandSecondary: '#111318',
      brandAccent: '#C89B3C',
      logo: './assets/elite-full-transparent.png',
      modalLogo: './assets/elite-wordmark.jpg',
      logoSurface: 'transparent',
      modalLogoSurface: '#1E4E5F',
      logoMode: 'full-banner',
      tagline: 'Transmorphing Minds into Self',
      palette: [
        { name: 'Teal Tether', hex: '#1E4E5F' },
        { name: 'Sovereign Gold', hex: '#C89B3C' },
        { name: 'Obsidian Ego', hex: '#111318' },
        { name: 'Alabaster Self', hex: '#F6F4EF' },
      ],
      brandRules: 'Use the standalone E monogram below 110px width and the full wordmark on Teal Tether (#1E4E5F) when wider. Keep Sovereign Gold under 5% and never use it for small text on light backgrounds. No shadows, glows, or gradients.',
      url: 'https://diocese-trees.github.io/the-creative-nexus/elite.html',
      summary: 'Transmorphing Minds into Self — the leadership and speaking wing inside The Creative Nexus. Networking comes first.',
      details: [
        'Hosts focused talks, helps members sharpen how they speak and write, and connects peers.',
        'Built on Teal Tether (#1E4E5F) with restrained Sovereign Gold (#C89B3C) accents.',
      ],
    },
    {
      id: 'abdul-hadi',
      name: 'Abdul Hadi',
      role: 'Personal Work & Audits',
      period: '2024 – Now',
      progress: 200,
      brandColor: '#050806',
      brandSecondary: '#064E3B',
      brandAccent: '#00FF41',
      tagline: 'Clear words. Honest work.',
      palette: [
        { name: 'Decipher Obsidian', hex: '#050806' },
        { name: 'Signal Green', hex: '#00FF41' },
        { name: 'Terminal Ink', hex: '#F8FAFC' },
      ],
      brandRules: 'Industrial Decipher style: sharp geometry, deep obsidian ground, Signal Green (#00FF41) highlights.',
      summary: 'My own marketing work: helping brands fix their social media, write better copy, and run 48-hour audits.',
      details: [
        '31,000+ real organic views built across founder accounts and short videos.',
        '700+ event signups brought in through clear posts and on-ground teamwork.',
      ],
    },
    {
      id: 'discreet',
      name: 'DISCREET',
      role: 'Flagship Project',
      period: 'Ongoing',
      progress: randomPct(),
      brandColor: '#111111',
      brandSecondary: '#18181B',
      brandAccent: '#E4E4E7',
      logo: './assets/discreet-seal-clean.png',
      modalLogo: './assets/discreet-handshake.jpg',
      logoSurface: 'transparent',
      modalLogoSurface: '#FFFFFF',
      logoMode: 'full-banner',
      tagline: 'Built by learners, for learners.',
      palette: [
        { name: 'Pure Black', hex: '#000000' },
        { name: 'Zinc', hex: '#18181B' },
        { name: 'Chalk White', hex: '#E4E4E7' },
      ],
      brandRules: 'Handshake circle emblem on clean contrast ground.',
      url: 'https://diocese-trees.github.io/discreet/',
      summary: 'A clean black-and-white career project built by learners, for learners.',
      details: [
        'Shares practical notes, guides, and honest career lessons in one open library.',
        'Live and running on GitHub Pages.',
      ],
    },
    {
      id: 'alfaaz-commons',
      name: 'Alfaaz Commons',
      role: 'Creative & Writing Collective',
      period: 'Ongoing',
      progress: randomPct(),
      brandColor: '#113326',
      brandSecondary: '#1B4D3E',
      brandAccent: '#E08E55',
      logo: './assets/alfaaz-full-transparent.png',
      modalLogo: './assets/alfaaz-commons.jpg',
      logoSurface: 'transparent',
      modalLogoSurface: '#FFFFFF',
      logoMode: 'full-banner',
      tagline: 'Words, art, and shared creative space.',
      palette: [
        { name: 'Forest Green', hex: '#113326' },
        { name: 'Terracotta', hex: '#E08E55' },
        { name: 'Warm Cream', hex: '#F3D5B5' },
      ],
      brandRules: 'Alfaaz Art Studio emblem centered in a clean circular seal on forest green or white.',
      summary: 'An art and writing commons bringing together visual artists, storytellers, and creative voices.',
      details: [
        'Connects writers, visual artists, and creative builders around honest expression.',
        'Blends visual studio work with community storytelling.',
      ],
    },
    {
      id: 'mamas-nuggets',
      name: "Mama's Nuggets",
      role: 'Brand Activation Partner',
      period: 'Ongoing',
      progress: 100,
      brandColor: '#7F1D1D',
      brandSecondary: '#3B160E',
      brandAccent: '#F59E0B',
      logo: './assets/mamas-nuggets-transparent.png',
      modalLogo: './assets/mamas-nuggets.jpg',
      logoSurface: 'transparent',
      modalLogoSurface: '#FFFFFF',
      logoMode: 'full-banner',
      tagline: 'Warm brand storytelling that drives hungry footfall.',
      palette: [
        { name: 'Diner Crimson', hex: '#7F1D1D' },
        { name: 'Espresso Outline', hex: '#3B160E' },
        { name: 'Golden Crisp', hex: '#F59E0B' },
        { name: 'Warm Cream', hex: '#FEF3C7' },
      ],
      brandRules: "Full Mama's Nuggets illustrated mascot crest on Diner Crimson (#7F1D1D) or Clean White (#FFFFFF) ground with Golden Crisp accents.",
      summary: "Partnering with Mama's Nuggets on brand activation, local buzz, and crave-worthy social storytelling.",
      details: [
        'Plans on-ground brand activation moments, tasting hooks, and creator outreach.',
        'Keeps social copy playful, warm, and focused on real customer turnout.',
      ],
    },
  ],
  pastProjects: [
    {
      id: 'naqsh-media',
      name: 'Naqsh Media & Baithak 2.0',
      role: 'Content Strategist',
      period: 'Jul 2026 – Present',
      brandColor: '#312E81',
      brandAccent: '#818CF8',
      summary: 'Got 20,000+ real views for a founder brand and helped bring 500+ signups to Freelancers Baithak 2.0 at JS Auditorium.',
      details: [
        'Wrote daily posts and short video scripts for Syed Kawish Raza and Naqsh Objects.',
        'Worked with creators to promote the live auditorium event across Karachi.',
      ],
    },
    {
      id: 'content-kitchen',
      name: 'Content Kitchen',
      role: 'Social Media Strategist',
      period: 'Jul – Aug 2026',
      brandColor: '#7C2D12',
      brandAccent: '#FB923C',
      summary: 'Took a brand-new social channel from zero to 11,000+ organic views with zero ad spend.',
      details: [
        'Tested different 3-second video openings to see what made people keep watching.',
        'Cleaned up social bios and links so visitors turned into leads.',
      ],
    },
    {
      id: 'nexora-esports',
      name: 'Nexora Esports Championship',
      role: 'Core Team & Volunteer Lead',
      period: 'Jun – Nov 2026',
      brandColor: '#4C1D95',
      brandAccent: '#C084FC',
      summary: 'Helped run live gaming tournaments at 8 venues across Karachi (including IoBM), leading 10 to 30+ helpers.',
      details: [
        'Kept match schedules, setups, and crowd flow running smoothly.',
        'Brought together 20+ content creators and locked in 5 event vendors.',
      ],
    },
    {
      id: 'plf-pimec',
      name: 'PLF & PIMEC 2025 Events',
      role: 'Ambassador Lead · Networking',
      period: 'Jun 2025 – Jun 2026',
      brandColor: '#1E3A8A',
      brandAccent: '#60A5FA',
      summary: 'Guided 30+ remote ambassadors across Pakistan and arranged 15 business meetings at Expo Center Karachi.',
      details: [
        'Helped pick and guide student teams across the country for Pakistan Legal Forum.',
        'Helped 10+ international guests and 7 vendors meet smoothly at PIMEC 2025.',
      ],
    },
    {
      id: 'hwit-nya',
      name: 'HWIT & NYA FUUAST',
      role: 'Event Lead · Marketing Director',
      period: 'Jan 2025 – Now',
      brandColor: '#14532D',
      brandAccent: '#4ADE80',
      summary: 'Won 1st Place in the 2025 HVP viral reel contest and reached 500+ students across 15 universities.',
      details: [
        'Planned student reels, campus talks, and a 2-day public speaking workshop.',
        'Helped run the All Karachi Inter-University Quiz with 25+ volunteers.',
      ],
    },
    {
      id: 'absolutely-ai',
      name: 'Absolutely AI (Brisbane)',
      role: 'Remote AI Video Intern',
      period: 'May – Jun 2025',
      brandColor: '#831843',
      brandAccent: '#F472B6',
      summary: 'Made an award-nominated 60-second AI short film with mentor Jamie van Leeuwen.',
      details: [
        'Used Midjourney, Runway, and Kling to turn storyboards into a short movie.',
        'Delivered scenes on tight weekly deadlines.',
      ],
    },
  ],
  targetBrands: [
    {
      id: 'target-fintech',
      name: 'Growing Fintech Apps',
      role: 'Trust & Clear Words',
      period: 'OPEN TO TALK',
      brandColor: '#065F46',
      brandAccent: '#34D399',
      summary: 'Making money and finance apps easy for everyday people to understand and trust.',
      details: [
        'Idea 1: Turn confusing product features into simple 30-second videos people actually finish watching.',
        'Idea 2: Check every ad before launch so nothing sounds fake or pushy.',
        'Idea 3: Run campus and local community campaigns that bring real signups.',
      ],
    },
    {
      id: 'target-ai-studio',
      name: 'AI Video & Software Teams',
      role: 'AI Stories & Growth',
      period: 'OPEN TO TALK',
      brandColor: '#3730A3',
      brandAccent: '#A5B4FC',
      summary: 'Showing real people what your AI product actually does without buzzwords.',
      details: [
        'Idea 1: Make crisp short videos showing real use cases instead of generic AI hype.',
        'Idea 2: Rewrite website and social copy in plain English so buyers get it in 5 seconds.',
        'Idea 3: Build creator partnerships to spread word-of-mouth.',
      ],
    },
    {
      id: 'target-consumer',
      name: 'Everyday Consumer Brands',
      role: 'Social & Real Events',
      period: 'OPEN TO TALK',
      brandColor: '#991B1B',
      brandAccent: '#FCA5A5',
      summary: 'Connecting daily Instagram/TikTok videos with real-world campus and pop-up events.',
      details: [
        'Idea 1: Fix your profile, bio, and top posts in 48 hours before spending money on ads.',
        'Idea 2: Build student ambassador teams like I did for UniPadel (260 participants).',
        'Idea 3: Track which posts actually bring people to buy or sign up.',
      ],
    },
  ],
};

export const DOSSIER_DOCS = {
  cvs: [
    {
      id: 'europass-cv',
      title: 'Europass Format CV',
      subtitle: 'Standard Europass CV (.pdf)',
      pdfUrl: './docs/Europass_CV_Abdul_Hadi.pdf',
      filename: 'Europass_CV_Abdul_Hadi.pdf',
    },
    {
      id: 'master-cv',
      title: 'Master CV',
      subtitle: 'Full history of work, events & projects (.pdf)',
      pdfUrl: './docs/Master_CV_Abdul_Hadi.pdf',
      filename: 'Master_CV_Abdul_Hadi.pdf',
    },
  ],
  resumes: [
    {
      id: 'social-media-strategist',
      title: 'Social Media Strategist',
      focus: '31,000+ organic views, content plans & short videos',
      pdfUrl: './docs/Social_Media_Strategist_Resume_Abdul_Hadi.pdf',
      mdUrl: './docs/Social_Media_Strategist_Resume_Abdul_Hadi.md',
      mdPreview: `# Abdul Hadi — Social Media Strategist
Karachi, PK | abdulhadi.45879@gmail.com | linkedin.com/in/abdulhadi-lakhpatwala

## Summary
3+ years turning brand stories into social posts and short videos across LinkedIn, Instagram, TikTok, and YouTube (31,000+ views, 700+ event signups).

## Experience
- Advegen / Brandvegen — Content Strategist (Oct 2026 – Now)
- Naqsh Media — Content Strategist (Jul 2026 – Now) · 20K+ founder brand views
- Content Kitchen — Social Media Strategist · 11K+ short-video views`,
    },
    {
      id: 'marketer',
      title: 'Marketer',
      focus: 'Clear writing, ad guides, organic growth & live events',
      pdfUrl: './docs/Marketer_Resume_Abdul_Hadi.pdf',
      mdUrl: './docs/Marketer_Resume_Abdul_Hadi.md',
      mdPreview: `# Abdul Hadi — Marketer
Karachi, PK | abdulhadi.45879@gmail.com

## Summary
A marketer who leads with clear words, honest ads, and strong teamwork online and in person.

## Highlights
- Brandvegen (Advegen): 17-page Google & Meta Ads writing guide
- Pakistan Legal Forum: Led 30+ remote ambassadors across Pakistan
- PIMEC 2025: Helped run 15 international business meetings at Expo Center`,
    },
    {
      id: 'content-strategist',
      title: 'Content Strategist',
      focus: 'Everyday copy, content calendars & AI short films',
      pdfUrl: './docs/Content_Strategist_Resume_Abdul_Hadi.pdf',
      mdUrl: './docs/Content_Strategist_Resume_Abdul_Hadi.md',
      mdPreview: `# Abdul Hadi — Content Strategist
Karachi, PK | abdulhadi.45879@gmail.com

## Highlights
- Naqsh Media: Daily copy & 500+ Baithak 2.0 event signups
- Absolutely AI (Brisbane): Award-nominated 60s AI short film
- HWIT: 1st Place, 2025 HVP Inter-University Viral Reel Contest`,
    },
    {
      id: 'master-resume',
      title: 'Master Resume',
      focus: 'One-page summary of all projects and work',
      pdfUrl: './docs/Master_Resume_Abdul_Hadi.pdf',
      mdUrl: './docs/Master_Resume_Abdul_Hadi.md',
      mdPreview: `# Abdul Hadi Lakhpatwala (Dani) — Master Resume
Role: Marketer | Karachi, Sindh, Pakistan

## Ongoing Projects
Brandvegen · Emplowise · Emplowstart · The Creative Nexus · ELITE · Abdul Hadi · DISCREET`,
    },
  ],
};

export const FREE_RESOURCES = [
  {
    title: '48-Hour Social Checkup',
    tag: 'FREE AUDIT',
    summary: 'Send your social handle and I will point out 3 easy fixes in plain English within 48 hours.',
    actionLabel: 'Request Free Audit',
    targetSubject: 'Free Social Media Audit',
  },
  {
    title: 'Emplowstart Career Suite',
    tag: 'FREE 6-PART GUIDE',
    summary: 'Six simple lessons on writing a clean CV, reaching out to companies, and getting ready for interviews.',
    actionLabel: 'Open Emplowstart',
    url: 'https://diocese-trees.github.io/Emplowise-Website-Phase-I/',
  },
  {
    title: 'Ad Writing Checklist (Advegen)',
    tag: 'PLAYBOOK SUMMARY',
    summary: 'Never make up fake numbers or urgency. Write for the customer’s real decision and check results after enough data.',
    actionLabel: 'Ask for Marketing Audit',
    targetSubject: 'Free Marketing Audit',
  },
];

export const TEARDOWNS = [
  {
    id: 'td-content-kitchen',
    project: 'Content Kitchen',
    tag: 'SHORT-FORM VIDEO',
    before: 'Brand-new channel with slow openings and low early watch time.',
    changed: 'Tested sharper 3-second video hooks and cleaned up the social bio and link flow.',
    result: '11,000+ real organic views with zero ad spend.',
  },
  {
    id: 'td-advegen',
    project: 'Advegen & Brandvegen',
    tag: 'AD COPY & STRATEGY',
    before: 'Generic marketing hype and vague claims that weaken buyer trust.',
    changed: 'Wrote a 17-page honest ad guide and a 100-point checklist banning fake numbers or urgency.',
    result: 'Clearer, policy-safe Google and Meta ads built around real customer decisions.',
  },
  {
    id: 'td-naqsh',
    project: 'Naqsh Media & Baithak 2.0',
    tag: 'FOUNDER BRAND + EVENT',
    before: 'Valuable founder insights stayed offline with low local reach across Karachi.',
    changed: 'Wrote daily posts, short video scripts, and worked directly with local creators for event promotion.',
    result: '20,000+ founder brand views and 500+ signups at JS Auditorium.',
  },
];
