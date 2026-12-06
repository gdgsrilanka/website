// All page content lives here so the community can update it without touching layout code.
// Anything in [brackets] is a placeholder waiting for real details.

export type Tone = 'blue' | 'green' | 'yellow' | 'red';

export const nextEvent = {
  title: 'DevFest Sri Lanka 2026',
  date: '2026-12-19', // used for the live countdown
  dateLabel: '19 Dec 2026',
  venue: 'Monarch Imperial',
  blurb:
    'A day of talks, codelabs and community across AI, Cloud, Mobile and Web. Organised by GDG Sri Lanka, GDG Cloud Sri Lanka and Women Techmakers Sri Lanka.',
  ticketUrl: '#events',
  scheduleUrl: '#events',
  image: '', // e.g. '/images/events/devfest-2026.jpg'
};

export const stats: { label: string; value: number; suffix: string; tone: Tone; startYear?: number }[] = [
  { label: 'Community members', value: 20_000, suffix: '+', tone: 'blue' },
  { label: 'Years of community', value: 17, suffix: ' years', tone: 'red', startYear: 2009 },
];

export const whatWeDo: { title: string; body: string; tone: Tone; icon: 'mic' | 'code' | 'flag' | 'people' }[] = [
  { title: 'Meetups & tech talks', body: "Regular evenings with local and visiting speakers sharing what they've actually shipped.", tone: 'blue', icon: 'mic' },
  { title: 'Codelabs & study jams', body: 'Laptops open, mentors in the room. Learn a tool by building something with it.', tone: 'green', icon: 'code' },
  { title: 'DevFest Sri Lanka', body: 'Our flagship conference — a full day of tracks, workshops and the whole community under one roof.', tone: 'yellow', icon: 'flag' },
  { title: 'Women Techmakers', body: "Programs, mentoring and International Women's Day events that grow representation in tech.", tone: 'red', icon: 'people' },
];

type TechnologyLogo = {
  src: string;
  width: number;
  height: number;
};

type Technology = {
  name: string;
  blurb: string;
  logo: TechnologyLogo;
  // Product marks without an approved public wordmark are paired with a plain-text name.
  logoLabel?: string;
  secondaryLogo?: TechnologyLogo;
};

// Current full-colour marks and lockups from each product's official brand resources.
export const technologies: Technology[] = [
  {
    name: 'Gemini & Google AI',
    blurb: 'Gemini API, Google AI Studio and building with generative AI.',
    logo: { src: '/images/tech/gemini.webp', width: 128, height: 128 },
    logoLabel: 'Gemini',
  },
  {
    name: 'Android',
    blurb: 'Modern Android apps with Jetpack Compose and Material 3.',
    logo: { src: '/images/tech/android.svg', width: 152, height: 89 },
    logoLabel: 'Android',
  },
  {
    name: 'Kotlin',
    blurb: 'The language of modern Android, and of Kotlin Multiplatform.',
    logo: { src: '/images/tech/kotlin.svg', width: 174, height: 48 },
  },
  {
    name: 'Flutter',
    blurb: 'One codebase for mobile, web and desktop apps.',
    logo: { src: '/images/tech/flutter.svg', width: 585, height: 170 },
  },
  {
    name: 'Dart',
    blurb: 'The language behind Flutter, fast on every platform.',
    logo: { src: '/images/tech/dart.svg', width: 470, height: 150 },
  },
  {
    name: 'Firebase',
    blurb: 'Auth, Firestore, Hosting and Genkit for full-stack apps.',
    logo: { src: '/images/tech/firebase.svg', width: 749, height: 205 },
  },
  {
    name: 'Google Cloud',
    blurb: 'Cloud Run, Vertex AI, BigQuery and running apps at scale.',
    logo: { src: '/images/tech/google-cloud.svg', width: 1110, height: 192 },
  },
  {
    name: 'TensorFlow & Keras',
    blurb: 'Machine learning, from first model to production.',
    logo: { src: '/images/tech/tensorflow.svg', width: 286, height: 64 },
    secondaryLogo: { src: '/images/tech/keras.png', width: 1200, height: 348 },
  },
  {
    name: 'Web & Chrome',
    blurb: 'The open web platform, Chrome DevTools and web performance.',
    logo: { src: '/images/tech/chrome.webp', width: 128, height: 128 },
    logoLabel: 'Google Chrome',
  },
  {
    name: 'Angular',
    blurb: 'Building fast, scalable web apps with Angular.',
    logo: { src: '/images/tech/angular.png', width: 2560, height: 800 },
  },
  {
    name: 'Go',
    blurb: 'Simple, reliable backends and cloud-native tooling.',
    logo: { src: '/images/tech/go.svg', width: 207, height: 78 },
  },
  {
    name: 'Google Maps Platform',
    blurb: 'Maps, routes and places in your apps.',
    logo: { src: '/images/tech/google-maps.webp', width: 192, height: 192 },
    logoLabel: 'Google Maps',
  },
];

export const upcoming: { month: string; day: string; kind: string; tone: Tone; title: string; meta: string; url?: string }[] = [
  { month: '[MON]', day: '[DD]', kind: 'Meetup', tone: 'green', title: '[Next meetup title]', meta: '[Venue] · [Time]' },
  { month: '[MON]', day: '[DD]', kind: 'Study jam', tone: 'yellow', title: '[Study jam / codelab title]', meta: '[Venue or online] · [Time]' },
];

export const pastEvents: { year: string; kind: string; tone: Tone; title: string; meta: string; image?: string; url?: string }[] = [
  { year: '2025', kind: 'devfest', tone: 'blue', title: 'DevFest Sri Lanka 2025', meta: '[Date] · [Venue] · [#] attendees' },
  { year: '2025', kind: 'io extended', tone: 'green', title: 'Google I/O Extended 2025', meta: '[Date] · [Venue]' },
  { year: '2025', kind: 'iwd', tone: 'red', title: 'International Women’s Day 2025', meta: '[Date] · [Venue]' },
  { year: '2024', kind: 'devfest', tone: 'blue', title: 'DevFest Sri Lanka 2024', meta: '[Date] · [Venue] · [#] attendees' },
  { year: '2024', kind: 'cloud', tone: 'yellow', title: 'Cloud Community Day 2024', meta: '[Date] · [Venue]' },
  { year: '2023', kind: 'devfest', tone: 'blue', title: 'DevFest Sri Lanka 2023', meta: '[Date] · [Venue] · [#] attendees' },
];

export const yearFilters = ['All', '2025', '2024', '2023', '2022', 'Earlier'];

// span: [columns, rows] in the gallery grid
export const gallery: { label: string; span: [number, number]; image: string; url: string }[] = [
  {
    label: 'Build with AI Sri Lanka 2025 community group',
    span: [2, 2],
    image: '/images/gallery/build-with-ai-2025-group.webp',
    url: 'https://www.facebook.com/media/set/?set=a.1159136329578282&type=3',
  },
  {
    label: 'Attendee welcome desk at DevFest Sri Lanka 2025',
    span: [1, 1],
    image: '/images/gallery/devfest-2025-welcome-desk.webp',
    url: 'https://www.facebook.com/media/set/?set=a.1342263674598879&type=3',
  },
  {
    label: 'Build with AI Sri Lanka 2025 speaker session',
    span: [1, 2],
    image: '/images/gallery/build-with-ai-2025-speaker.webp',
    url: 'https://www.facebook.com/media/set/?set=a.1159136329578282&type=3',
  },
  {
    label: 'Community sticker station at DevFest Sri Lanka 2025',
    span: [1, 1],
    image: '/images/gallery/devfest-2025-sticker-station.webp',
    url: 'https://www.facebook.com/media/set/?set=a.1342263674598879&type=3',
  },
  {
    label: 'Audience at DevFest Sri Lanka 2025',
    span: [2, 1],
    image: '/images/gallery/devfest-2025-audience.webp',
    url: 'https://www.facebook.com/media/set/?set=a.1342263674598879&type=3',
  },
  {
    label: 'Swag pickup at DevFest Sri Lanka 2025',
    span: [1, 1],
    image: '/images/gallery/devfest-2025-swag-pickup.webp',
    url: 'https://www.facebook.com/media/set/?set=a.1342263674598879&type=3',
  },
  {
    label: 'Networking at Build with AI Sri Lanka 2025',
    span: [1, 1],
    image: '/images/gallery/build-with-ai-2025-networking.webp',
    url: 'https://www.facebook.com/media/set/?set=a.1159136329578282&type=3',
  },
  {
    label: 'Attendees at DevFest Sri Lanka 2025',
    span: [2, 1],
    image: '/images/gallery/devfest-2025-attendees.webp',
    url: 'https://www.facebook.com/media/set/?set=a.1342263674598879&type=3',
  },
  {
    label: 'Community check-in at DevFest Sri Lanka 2025',
    span: [1, 1],
    image: '/images/gallery/devfest-2025-check-in.webp',
    url: 'https://www.facebook.com/media/set/?set=a.1342263674598879&type=3',
  },
  {
    label: 'Community conversations at DevFest Sri Lanka 2025',
    span: [1, 1],
    image: '/images/gallery/devfest-2025-community.webp',
    url: 'https://www.facebook.com/media/set/?set=a.1342263674598879&type=3',
  },
];

// `logo` is the file base name in public/images/logos (from github.com/gdgsrilanka/brand-assets);
// each has a -light and a -dark version.
export const chapters: { name: string; body: string; logo: string; url: string }[] = [
  { name: 'GDG Sri Lanka', body: 'The main chapter — Android, Web, Firebase, Flutter and AI meetups, and home of DevFest Sri Lanka.', logo: 'gdg-sri-lanka', url: '#join' },
  { name: 'GDG Cloud Sri Lanka', body: 'For builders on Google Cloud — infrastructure, data, DevOps and Cloud Community Days.', logo: 'gdg-cloud-sri-lanka', url: '#join' },
  { name: 'Women Techmakers Sri Lanka', body: 'Visibility, community and resources for women in technology, from IWD to mentoring circles.', logo: 'women-techmakers-sri-lanka', url: '#join' },
];

export const involvement: { title: string; body: string; tone: Tone; icon: 'mic' | 'heart' | 'handshake'; url: string }[] = [
  { title: 'Speak', body: 'Submit a talk to our call for papers.', tone: 'blue', icon: 'mic', url: '#involved' },
  { title: 'Volunteer', body: 'Help on the day or join an organising team.', tone: 'green', icon: 'heart', url: '#involved' },
  { title: 'Partner', body: 'Sponsor DevFest or host a meetup.', tone: 'yellow', icon: 'handshake', url: '#partners' },
];

export const joinUrl = '/#membership';

export const hashtags = ['#DevFest', '#DevFestSriLanka', '#DevFestColombo', '@googledevs', 'GDG Sri Lanka'];

export const footerLinks: { heading: string; links: { label: string; url: string }[] }[] = [
  { heading: 'Community', links: [ { label: 'About us', url: '/#about' }, { label: 'Chapters', url: '/#chapters' }, { label: 'Team', url: '/#team' }, { label: 'Partners', url: '/#partners' }, { label: 'Code of conduct', url: '/code-of-conduct/' } ] },
  { heading: 'Events', links: [ { label: 'Upcoming', url: '/#events' }, { label: 'Gallery', url: '/#gallery' } ] },
  { heading: 'Get involved', links: [ { label: 'Speak', url: '/#involved' }, { label: 'Volunteer', url: '/#involved' }, { label: 'Partner with us', url: '/#partners' } ] },
  {
    heading: 'Follow',
    links: [
      { label: 'Facebook', url: 'https://www.facebook.com/GDGSriLanka/' },
      { label: 'X / Twitter', url: 'https://twitter.com/GDGLK' },
      { label: 'Instagram', url: 'https://www.instagram.com/gdgsrilanka' },
      { label: 'LinkedIn', url: 'https://www.linkedin.com/company/gdglk' },
      { label: 'YouTube', url: 'https://www.youtube.com/c/GDGSriLankaChapter' },
      { label: 'GitHub', url: 'https://github.com/GDGSriLanka' },
      { label: 'Medium', url: 'https://medium.com/gdgsrilanka' },
    ],
  },
];

export const navLinks = [
  { label: 'About', url: '/#about' },
  { label: 'Technologies', url: '/#technologies' },
  { label: 'Events', url: '/#events' },

  { label: 'Gallery', url: '/#gallery' },
  { label: 'Chapters', url: '/#chapters' },
  { label: 'Team', url: '/#team' },
  { label: 'Partners', url: '/#partners' },
  { label: 'Code of conduct', url: '/code-of-conduct/' },
  { label: 'Get involved', url: '/#involved' },
];

export const toneColor: Record<Tone, string> = {
  blue: 'var(--primary)',
  green: 'var(--green)',
  yellow: 'var(--yellow)',
  red: 'var(--red)',
};
