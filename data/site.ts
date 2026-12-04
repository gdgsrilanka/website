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

export const stats: { label: string; value: string; tone: Tone }[] = [
  { label: 'Community members', value: '[#]', tone: 'blue' },
  { label: 'Events hosted', value: '[#]', tone: 'green' },
  { label: 'Speakers on our stages', value: '[#]', tone: 'yellow' },
  { label: 'Years of community', value: '[#]', tone: 'red' },
];

export const whatWeDo: { title: string; body: string; tone: Tone; icon: 'mic' | 'code' | 'flag' | 'people' }[] = [
  { title: 'Meetups & tech talks', body: "Regular evenings with local and visiting speakers sharing what they've actually shipped.", tone: 'blue', icon: 'mic' },
  { title: 'Codelabs & study jams', body: 'Laptops open, mentors in the room. Learn a tool by building something with it.', tone: 'green', icon: 'code' },
  { title: 'DevFest Sri Lanka', body: 'Our flagship conference — a full day of tracks, workshops and the whole community under one roof.', tone: 'yellow', icon: 'flag' },
  { title: 'Women Techmakers', body: "Programs, mentoring and International Women's Day events that grow representation in tech.", tone: 'red', icon: 'people' },
];

// Technologies we talk about. To show an official logo, put the file in
// public/images/tech/ (SVG or PNG from the product's brand page) and set `logo`,
// e.g. logo: '/images/tech/flutter.svg'. Without a logo a neutral tile is shown.
export const technologies: { name: string; blurb: string; logo?: string }[] = [
  { name: 'Gemini & Google AI', blurb: 'Gemini API, Google AI Studio and building with generative AI.' },
  { name: 'Android', blurb: 'Modern Android apps with Jetpack Compose and Material 3.' },
  { name: 'Kotlin', blurb: 'The language of modern Android, and of Kotlin Multiplatform.' },
  { name: 'Flutter', blurb: 'One codebase for mobile, web and desktop apps.' },
  { name: 'Dart', blurb: 'The language behind Flutter, fast on every platform.' },
  { name: 'Firebase', blurb: 'Auth, Firestore, Hosting and Genkit for full-stack apps.' },
  { name: 'Google Cloud', blurb: 'Cloud Run, Vertex AI, BigQuery and running apps at scale.' },
  { name: 'TensorFlow & Keras', blurb: 'Machine learning, from first model to production.' },
  { name: 'Web & Chrome', blurb: 'The open web platform, Chrome DevTools and web performance.' },
  { name: 'Angular', blurb: 'Building fast, scalable web apps with Angular.' },
  { name: 'Go', blurb: 'Simple, reliable backends and cloud-native tooling.' },
  { name: 'Google Maps Platform', blurb: 'Maps, routes and places in your apps.' },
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
export const gallery: { label: string; span: [number, number]; image?: string }[] = [
  { label: 'DevFest keynote crowd', span: [2, 2] },
  { label: 'Codelab tables', span: [1, 1] },
  { label: 'Volunteer team photo', span: [1, 2] },
  { label: 'Speaker Q&A', span: [1, 1] },
  { label: 'Women Techmakers panel', span: [2, 1] },
  { label: 'Swag & stickers', span: [1, 1] },
  { label: 'Early meetup, archive photo', span: [1, 1] },
  { label: 'Group photo, all chapters', span: [2, 1] },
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
  { title: 'Partner', body: 'Sponsor DevFest or host a meetup.', tone: 'yellow', icon: 'handshake', url: '#involved' },
];

export const joinUrl = '#join'; // e.g. the chapter page on gdg.community.dev

export const hashtags = ['#DevFest', '#DevFestSriLanka', '#DevFestColombo', '@googledevs', 'GDG Sri Lanka'];

export const footerLinks: { heading: string; links: { label: string; url: string }[] }[] = [
  { heading: 'Community', links: [ { label: 'About us', url: '#about' }, { label: 'Chapters', url: '#chapters' }, { label: 'Code of conduct', url: '#involved' } ] },
  { heading: 'Events', links: [ { label: 'Upcoming', url: '#events' }, { label: 'Past events', url: '#archive' }, { label: 'Gallery', url: '#gallery' } ] },
  { heading: 'Get involved', links: [ { label: 'Speak', url: '#involved' }, { label: 'Volunteer', url: '#involved' }, { label: 'Partner with us', url: '#involved' } ] },
  { heading: 'Follow', links: [ { label: '[LinkedIn]', url: '#top' }, { label: '[Facebook]', url: '#top' }, { label: '[YouTube]', url: '#top' } ] },
];

export const navLinks = [
  { label: 'About', url: '#about' },
  { label: 'Technologies', url: '#technologies' },
  { label: 'Events', url: '#events' },
  { label: 'Past events', url: '#archive' },
  { label: 'Gallery', url: '#gallery' },
  { label: 'Chapters', url: '#chapters' },
  { label: 'Get involved', url: '#involved' },
];

export const toneColor: Record<Tone, string> = {
  blue: 'var(--primary)',
  green: 'var(--green)',
  yellow: 'var(--yellow)',
  red: 'var(--red)',
};
