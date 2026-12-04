// The handbook has two sidebars:
//   handbook  – company policies and how we work (everyone)
//   delivery  – delivery practices for delivery leads, CDOs and contract leads
// To add a page: create the .md file under pages/, then add its id here.
// The id is the file path under pages/ without ".md" (index.md -> "folder/index").

const doc = (id, label) => (label ? {type: 'doc', id, label} : {type: 'doc', id});

/** @type {import('@docusaurus/plugin-content-docs').SidebarsConfig} */
const sidebars = {
  handbook: [
    {
      type: 'category',
      label: 'Getting started',
      collapsible: false,
      items: [doc('welcome', 'Welcome to Focus'), doc('our-work', 'Our work')],
    },
    {
      type: 'category',
      label: 'Onboarding',
      link: {type: 'doc', id: 'onboarding/index'},
      items: [
        doc('onboarding/company', 'Company onboarding'),
        doc('onboarding/practice', 'Practice onboarding'),
        doc('onboarding/contract', 'Contract onboarding'),
        doc('onboarding/checklist', 'New hire checklist'),
        doc('onboarding/buddies', 'Onboarding buddies'),
      ],
    },
    {
      type: 'category',
      label: 'How we work',
      items: [
        doc('how-we-work', 'Communication & availability'),
        doc('management', 'Management & mentorship'),
        doc('practices', 'Practices'),
      ],
    },
    {
      type: 'category',
      label: 'Employment',
      items: [
        doc('employment', 'Categories & policies'),
        doc('work-schedule', 'Work schedule & overtime'),
        doc('performance', 'Performance & expectations'),
        doc('compensation', 'Compensation & growth'),
        doc('levels-and-salary', 'Levels & salary'),
        doc('bonus-guide', 'Bonuses'),
        doc('w2-policy', 'W-2 policy'),
        doc('clearance-guide', 'Security clearances'),
      ],
    },
    {
      type: 'category',
      label: 'Benefits & time off',
      items: [
        doc('benefits', 'Benefits'),
        doc('time-off', 'Time off & leave'),
        doc('bereavement', 'Bereavement leave'),
      ],
    },
    {
      type: 'category',
      label: 'Workplace policies',
      items: [
        doc('workplace', 'Conduct & ethics'),
        doc('technology', 'Technology & remote work'),
        doc('travel', 'Travel policy'),
        doc('contractors', 'Contractor policies'),
      ],
    },
    {
      type: 'category',
      label: 'IT operations',
      items: [
        doc('it-operations/index', 'IT operations'),
        {
          type: 'category',
          label: 'AI policy',
          link: {type: 'doc', id: 'it-operations/ai-policy/index'},
          items: [
            doc('it-operations/ai-policy/addendum-template', 'Addendum template'),
            doc('it-operations/ai-policy/nj-ui', 'Addendum: NJ UI'),
            doc('it-operations/ai-policy/mn-paid-leave', 'Addendum: MN Paid Leave'),
          ],
        },
      ],
    },
    {
      type: 'category',
      label: 'State & local policies',
      collapsed: true,
      link: {type: 'doc', id: 'states/index'},
      items: [
        doc('states/arizona', 'Arizona'),
        doc('states/california', 'California'),
        doc('states/dc', 'District of Columbia'),
        doc('states/delaware', 'Delaware'),
        doc('states/florida', 'Florida'),
        doc('states/maryland', 'Maryland'),
        doc('states/new-jersey', 'New Jersey'),
        doc('states/new-york', 'New York'),
        doc('states/vermont', 'Vermont'),
        doc('states/virginia', 'Virginia'),
      ],
    },
    doc('acknowledgment', 'Handbook acknowledgment'),
  ],

  delivery: [
    doc('delivery-operations/index', 'Overview'),
    doc('delivery-operations/compliance', 'Compliance'),
    doc('delivery-operations/incident-response', 'Incident response'),
    {
      type: 'category',
      label: 'Job aids',
      link: {type: 'doc', id: 'delivery-operations/job-aids/index'},
      items: [
        doc('delivery-operations/job-aids/coaching-performance-systemic-issues', '01 · Coaching, performance, or systemic?'),
        doc('delivery-operations/job-aids/giving-effective-feedback', '02 · Giving effective feedback'),
        doc('delivery-operations/job-aids/exit-interviews', '03 · Exit interviews'),
        doc('delivery-operations/job-aids/handling-sensitive-hr-requests', '04 · Sensitive HR requests'),
      ],
    },
    {
      type: 'category',
      label: 'Subcontracts',
      link: {type: 'doc', id: 'delivery-operations/subcontract-ops/index'},
      items: [
        doc('delivery-operations/subcontract-ops/compliance', 'Subcontract compliance'),
        doc('delivery-operations/subcontract-ops/on-program-escalations', 'On-program escalations'),
        doc('delivery-operations/subcontract-ops/internal-transfers', 'Internal transfers'),
        doc('delivery-operations/subcontract-ops/staffing-transitions', 'Staffing transitions'),
        doc('delivery-operations/subcontract-ops/lcat-management', 'LCAT management'),
        doc('delivery-operations/subcontract-ops/compliance-investigations', 'Investigations & data calls'),
        doc('delivery-operations/subcontract-ops/evidence-capture', 'Evidence capture'),
        doc('delivery-operations/subcontract-ops/operating-at-risk', 'Operating at risk'),
        doc('delivery-operations/subcontract-ops/rollout', 'Delivery lead rollout'),
      ],
    },
    {
      type: 'category',
      label: 'Prime contracts',
      link: {type: 'doc', id: 'delivery-operations/prime-contract-ops/index'},
      items: [
        doc('delivery-operations/prime-contract-ops/cdo-engagement-model', 'CDO engagement model'),
        {
          type: 'category',
          label: 'Lifecycle phases',
          items: [
            doc('delivery-operations/prime-contract-ops/phases/0-capture-kp-notification', '0 · Capture & KP notification'),
            doc('delivery-operations/prime-contract-ops/phases/1-award-bd-handoff', '1 · Award & BD handoff'),
            doc('delivery-operations/prime-contract-ops/phases/2-staffing-recruiting', '2 · Staffing & recruiting'),
            doc('delivery-operations/prime-contract-ops/phases/3-transition-planning', '3 · Transition planning'),
            doc('delivery-operations/prime-contract-ops/phases/4-internal-kickoff-team-formation', '4 · Internal kickoff'),
            doc('delivery-operations/prime-contract-ops/phases/5-client-kickoff', '5 · Client kickoff'),
            doc('delivery-operations/prime-contract-ops/phases/6-first-90-day-plan', '6 · First 90 days'),
            doc('delivery-operations/prime-contract-ops/phases/7-steady-state-delivery', '7 · Steady-state delivery'),
            doc('delivery-operations/prime-contract-ops/phases/8-option-years-recompetes', '8 · Option years & recompetes'),
            doc('delivery-operations/prime-contract-ops/phases/9-closeout-continuity', '9 · Closeout & continuity'),
          ],
        },
      ],
    },
    doc('delivery-operations/joint-venture-ops/index', 'Joint ventures'),
  ],
};

export default sidebars;
