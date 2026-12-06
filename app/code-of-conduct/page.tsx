import type { Metadata } from 'next';
import Footer from '@/components/Footer';
import Icon from '@/components/Icon';
import Nav from '@/components/Nav';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'Code of Conduct | GDG Sri Lanka',
  description:
    'The community standards and anti-harassment policy for GDG Sri Lanka events, programs and online spaces.',
  alternates: { canonical: '/code-of-conduct/' },
  openGraph: {
    title: 'Code of Conduct | GDG Sri Lanka',
    description:
      'How we keep GDG Sri Lanka events, programs and online spaces welcoming, respectful and safe.',
    url: '/code-of-conduct/',
    type: 'article',
  },
};

const contents = [
  ['commitment', 'Our commitment'],
  ['expected-behaviour', 'Expected behaviour'],
  ['unacceptable-behaviour', 'Unacceptable behaviour'],
  ['reporting', 'Reporting a concern'],
  ['response', 'How organizers may respond'],
  ['scope', 'Where this policy applies'],
  ['partners', 'Partners and exhibitors'],
  ['attribution', 'Sources and attribution'],
] as const;

const principles = [
  {
    title: 'Be excellent to each other',
    body: 'Treat every person with respect. Make room for different backgrounds, experience levels and ways of participating.',
  },
  {
    title: 'Speak up and support others',
    body: 'If it is safe to do so, name disrespectful behaviour calmly, check in with the person affected and involve an organizer.',
  },
  {
    title: 'Harassment is not tolerated',
    body: 'Stop immediately when asked. Intent does not erase impact, and repeated or serious misconduct may lead to removal.',
  },
  {
    title: 'Build on one another’s ideas',
    body: 'Listen with curiosity, disagree with ideas rather than people and help create a space where everyone can contribute.',
  },
] as const;

export default function CodeOfConductPage() {
  return (
    <>
      <a className={styles.skipLink} href="#code-of-conduct-title">
        Skip to the code of conduct
      </a>
      <Nav alwaysVisible currentPath="/code-of-conduct/" />
      <main className={styles.main}>
        <header className={`band ${styles.hero}`}>
          <div className={`container ${styles.heroInner}`}>
            <nav className={styles.breadcrumbs} aria-label="Breadcrumbs">
              <ol>
                <li><a href="/">Home</a></li>
                <li>
                  <a href="/code-of-conduct/" aria-current="page">
                    Code of conduct
                  </a>
                </li>
              </ol>
            </nav>

            <p className={styles.eyebrow}>
              <span className={styles.heroIcon} aria-hidden="true">
                <Icon name="shield" size={28} />
              </span>
              Community standard
            </p>
            <h1 id="code-of-conduct-title" tabIndex={-1} className={styles.title}>
              Code of Conduct
            </h1>
            <p className={styles.intro}>
              Everyone deserves a welcoming, respectful and harassment-free experience at GDG Sri Lanka. This policy explains the behaviour we expect, how to raise a concern and how organizers may respond.
            </p>
            <p className={styles.updated}>Last updated 6 December 2026</p>
          </div>
        </header>

        <div className={`container ${styles.layout}`}>
          <aside className={styles.toc}>
            <nav aria-label="On this page">
              <p className={styles.tocTitle}>On this page</p>
              <ol>
                {contents.map(([id, label]) => (
                  <li key={id}><a href={`#${id}`}>{label}</a></li>
                ))}
              </ol>
            </nav>
          </aside>

          <article className={styles.article}>
            <section id="commitment">
              <p className="kicker">// our promise</p>
              <h2>Our commitment</h2>
              <p>
                GDG Sri Lanka is committed to an inclusive community experience for everyone, regardless of gender identity or expression, sexual orientation, disability, neurodiversity, physical appearance, body size, ethnicity, nationality, race, age, religion, pregnancy, level of experience or any other protected characteristic.
              </p>
              <p>
                Harassment, discrimination and demeaning behaviour are not accepted. Every participant has the right to learn, share and connect without fear of intimidation, hostility or condescension.
              </p>
            </section>

            <section id="expected-behaviour">
              <p className="kicker">// how we show up</p>
              <h2>Expected behaviour</h2>
              <ol className={styles.principles}>
                {principles.map((principle, index) => (
                  <li key={principle.title}>
                    <span className={styles.number} aria-hidden="true">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <h3>{principle.title}</h3>
                    <p>{principle.body}</p>
                  </li>
                ))}
              </ol>
            </section>

            <section id="unacceptable-behaviour">
              <p className="kicker">// zero tolerance</p>
              <h2>Unacceptable behaviour</h2>
              <p>Harassment includes, but is not limited to:</p>
              <ul className={styles.list}>
                <li>Discriminatory, insulting or demeaning comments, jokes, gestures or imagery.</li>
                <li>Sexualized language, images, attention, advances or conduct.</li>
                <li>Deliberate intimidation, threats, stalking or unwanted following.</li>
                <li>Unwanted photography, recording, disclosure of personal information or sustained online contact.</li>
                <li>Sustained disruption of talks, workshops, discussions or other community activities.</li>
                <li>Inappropriate physical contact or invading another person’s physical boundaries.</li>
                <li>Encouraging any of these behaviours, retaliating against a report or refusing a reasonable request to stop.</li>
              </ul>
              <p>
                A participant asked to stop unacceptable behaviour is expected to comply immediately.
              </p>
            </section>

            <section id="reporting">
              <p className="kicker">// tell us</p>
              <h2>Reporting a concern</h2>
              <div className={styles.reportBox}>
                <span className={styles.reportIcon} aria-hidden="true">
                  <Icon name="shield" size={28} />
                </span>
                <div>
                  <h3>Your safety comes first</h3>
                  <p>You never have to confront someone whose behaviour makes you feel unsafe.</p>
                </div>
              </div>
              <p>
                If you experience or witness concerning behaviour, contact a GDG Sri Lanka organizer or event staff member as soon as you are comfortable. Staff are normally identifiable by their badge, shirt or event role. Before or after an event, use the official contact method shown on that event’s registration or announcement page and ask to speak privately with an organizer.
              </p>
              <p>
                Share only the information you are comfortable providing. Helpful details can include what happened, when and where it happened, who was involved and whether anyone else witnessed it. Reports may be made about conduct affecting you or another participant.
              </p>
              <p>
                Organizers will limit information sharing to the people needed to review and respond. Absolute confidentiality cannot be guaranteed when immediate safety, legal obligations or a fair review require limited disclosure. If anyone is in immediate danger, contact venue security or local emergency services first.
              </p>
            </section>

            <section id="response">
              <p className="kicker">// what happens next</p>
              <h2>How organizers may respond</h2>
              <p>
                Every concern will be taken seriously and reviewed in context. Depending on the circumstances, organizers may:
              </p>
              <ul className={styles.list}>
                <li>Speak with the people involved and request that behaviour stop.</li>
                <li>Issue a warning or remove content from an official community space.</li>
                <li>Remove a participant from an activity without a refund.</li>
                <li>Restrict participation in future GDG Sri Lanka activities.</li>
                <li>Contact a venue, platform, security team or relevant authority when appropriate.</li>
              </ul>
              <p>
                Organizers decide the appropriate response based on safety, available information, the severity and pattern of behaviour, and the needs of those affected. Retaliation against anyone who reports a concern or helps with a review is itself a violation of this policy.
              </p>
            </section>

            <section id="scope">
              <p className="kicker">// everywhere we gather</p>
              <h2>Where this policy applies</h2>
              <p>
                This policy applies to attendees, speakers, organizers, volunteers, partners, sponsors, exhibitors, vendors and guests at all GDG Sri Lanka activities.
              </p>
              <p>
                It covers talks, workshops, codelabs, study groups, social events, hallway conversations and event-related travel, as well as official chat groups, social media, livestreams, video calls, repositories and direct messages connected to community participation.
              </p>
            </section>

            <section id="partners">
              <p className="kicker">// shared responsibility</p>
              <h2>Partners and exhibitors</h2>
              <p>
                Partners, sponsors, exhibitors and vendors are subject to the same standards. Booths, presentations, activities, clothing and promotional material must not create a sexualized, hostile or exclusionary environment. Representatives asked to stop inappropriate behaviour are expected to comply immediately.
              </p>
            </section>

            <section id="attribution" className={styles.attribution}>
              <p className="kicker">// source material</p>
              <h2>Sources and attribution</h2>
              <p>
                This policy was adapted for GDG Sri Lanka from the official Google Developer Groups Event Code of Conduct and Anti-Harassment Policy template, which is released under Creative Commons Zero, and informed by Google’s event policy presentation.
              </p>
              <ul className={styles.sources}>
                <li>
                  <a href="https://support.google.com/developergroups/answer/3340512?hl=en" target="_blank" rel="noreferrer">
                    Official GDG Code of Conduct template ↗
                  </a>
                </li>
                <li>
                  <a href="https://developers.google.com/events/gdd-india/code-of-conduct" target="_blank" rel="noreferrer">
                    Google Developer Days India Code of Conduct ↗
                  </a>
                </li>
              </ul>
            </section>
          </article>
        </div>
      </main>
      <Footer />
    </>
  );
}
