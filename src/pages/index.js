import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import styles from './index.module.css';

const ENGINEERING_HANDBOOK = 'https://focusconsulting.github.io/core-eng-handbook/';

// The pages people look up most. Keep descriptions to what's actually on the page.
const lookups = [
  {to: '/pages/benefits', title: 'Benefits', text: 'Health, dental, vision, 401(k), FSA, and what Focus pays toward each.'},
  {to: '/pages/time-off', title: 'Time off & leave', text: 'PTO, sick leave, holidays, and paid family and medical leave.'},
  {to: '/pages/compensation', title: 'Pay & growth', text: 'Bonuses, raises, promotions, and how career moves happen.'},
  {to: '/pages/work-schedule#time-tracking--documentation', title: 'Timekeeping', text: 'Where and how to log your hours, billable and non-billable.'},
  {to: '/pages/travel', title: 'Travel & expenses', text: 'Getting trips approved, GSA per diem, and reimbursement.'},
  {to: '/pages/technology', title: 'Equipment & remote work', text: 'Laptops, accounts, security basics, and working from home.'},
  {to: '/pages/it-operations/ai-policy/', title: 'AI policy', text: 'Which AI tools you can use, on what data, and when to ask.'},
  {to: '/pages/workplace', title: 'Conduct & ethics', text: 'How we treat each other and how to report a problem.'},
];

const roles = [
  {
    title: 'New to Focus',
    text: 'Start with onboarding. It walks you through cohort week, your first 90 days, and who to ask for what.',
    links: [
      {to: '/pages/onboarding/', label: 'Onboarding overview'},
      {to: '/pages/onboarding/checklist', label: 'New hire checklist'},
      {to: '/pages/welcome', label: 'Welcome to Focus'},
    ],
  },
  {
    title: 'People managers',
    text: 'Job aids for coaching, feedback, exit interviews, and sensitive HR requests.',
    links: [
      {to: '/pages/management', label: 'Management & mentorship'},
      {to: '/pages/delivery-operations/job-aids/', label: 'Job aids'},
      {to: '/pages/performance', label: 'Performance & expectations'},
    ],
  },
  {
    title: 'Delivery leads & CDOs',
    text: 'How we run subcontracts, prime contracts, and joint ventures, from capture to closeout.',
    links: [
      {to: '/pages/delivery-operations/', label: 'Delivery practices'},
      {to: '/pages/delivery-operations/subcontract-ops/', label: 'Subcontracts'},
      {to: '/pages/delivery-operations/prime-contract-ops/', label: 'Prime contracts'},
    ],
  },
  {
    title: 'Contractors',
    text: 'Invoicing Focus, outside work, and the policies that apply to 1099 staff.',
    links: [
      {to: '/pages/contractors', label: 'Contractor policies'},
      {to: '/pages/work-schedule', label: 'Work schedule & time tracking'},
    ],
  },
];

const handbooks = [
  {title: 'Company handbook', text: 'Policies, benefits, and how we work. You are here.', to: '/pages/welcome', status: 'Live'},
  {title: 'Engineering handbook', text: 'Values, principles, and practices for Focus engineers.', href: ENGINEERING_HANDBOOK, status: 'Live'},
  {title: 'Delivery practices', text: 'Operating procedures for delivery leads, CDOs, and contract leads.', to: '/pages/delivery-operations/', status: 'In progress'},
  {title: 'Design handbook', text: 'How Focus designers research, design, and work with product teams.', status: 'Coming soon'},
];

function Card({to, href, title, text}) {
  return (
    <Link className={styles.card} to={to} href={href}>
      <span className={styles.cardTitle}>{title}</span>
      <span className={styles.cardText}>{text}</span>
    </Link>
  );
}

export default function Home() {
  return (
    <Layout
      title="Focus Handbook"
      description="Policies, benefits, and how we work at Focus Consulting.">
      <main>
        <section className={styles.hero}>
          <div className={styles.container}>
            <p className={styles.eyebrow}>Focus Handbook</p>
            <h1 className={styles.heroTitle}>How we work, and what you can count on from Focus.</h1>
            <p className={styles.heroLede}>
              Benefits, time off, pay, and the everyday policies that keep our client work running.
              If something here looks wrong or out of date, let People Ops know.
            </p>
            <div className={styles.heroActions}>
              <Link className={styles.btnPrimary} to="/pages/onboarding/">New here? Start with onboarding</Link>
              <Link className={styles.btnGhost} to="/pages/welcome">Browse the handbook</Link>
            </div>
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.container}>
            <h2 className={styles.sectionTitle}>Look something up</h2>
            <div className={styles.grid4}>
              {lookups.map((c) => <Card key={c.title} {...c} />)}
            </div>
          </div>
        </section>

        <section className={`${styles.section} ${styles.sectionWash}`}>
          <div className={styles.container}>
            <h2 className={styles.sectionTitle}>Start from your role</h2>
            <div className={styles.grid4}>
              {roles.map((r) => (
                <div key={r.title} className={styles.role}>
                  <h3 className={styles.roleTitle}>{r.title}</h3>
                  <p className={styles.roleText}>{r.text}</p>
                  <ul className={styles.roleLinks}>
                    {r.links.map((l) => (
                      <li key={l.to}><Link to={l.to}>{l.label}</Link></li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className={styles.section} id="handbooks">
          <div className={styles.container}>
            <h2 className={styles.sectionTitle}>Focus handbooks</h2>
            <p className={styles.sectionLede}>
              Each practice keeps its own handbook. This one covers everyone.
            </p>
            <div className={styles.grid4}>
              {handbooks.map((h) => {
                const inner = (
                  <>
                    <span className={`${styles.status} ${h.status === 'Live' ? styles.statusLive : ''}`}>{h.status}</span>
                    <span className={styles.cardTitle}>{h.title}</span>
                    <span className={styles.cardText}>{h.text}</span>
                  </>
                );
                return h.to || h.href ? (
                  <Link key={h.title} className={styles.card} to={h.to} href={h.href}>{inner}</Link>
                ) : (
                  <div key={h.title} className={`${styles.card} ${styles.cardMuted}`}>{inner}</div>
                );
              })}
            </div>
          </div>
        </section>

        <section className={styles.contact}>
          <div className={styles.container}>
            <h2 className={styles.contactTitle}>Can't find it?</h2>
            <p className={styles.contactText}>
              Email People Ops at <a href="mailto:people@focusconsulting.io">people@focusconsulting.io</a> or
              ask in Slack. If the answer should have been here, we'll add it.
            </p>
          </div>
        </section>
      </main>
    </Layout>
  );
}
