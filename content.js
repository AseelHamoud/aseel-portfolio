/* ============================================================
   CONTENT.JS — All portfolio content lives here.
   Edit this file to update the website. No design knowledge needed.

   Rules of this file (agreed with Aseel):
   - Never invent facts, dates, providers, durations, or results.
   - Anything unconfirmed is left as null and renders as a clear placeholder.
   - Every list below is meant to grow — add entries, the page follows.
   ============================================================ */

const TODO_VERIFY = null; // placeholder marker — renders as a clearly-labeled placeholder

const CONTENT = {

  meta: {
    title: "Aseel Hamoud — Operations Professional with a Business Mindset",
    description:
      "Aseel Hamoud combines hands-on operational experience with business thinking and digital problem-solving — building practical tools, improving workflows, and developing toward business, technology, and leadership roles.",
  },

  identity: {
    name: "Aseel Hamoud",
    headline: "Operations Professional with a Business Mindset",
    tagline: "Operations experience. Business mindset. Broader ambition.",
    intro:
      "I combine hands-on operational experience with business thinking and digital problem-solving. I focus on identifying practical problems, improving workflows, building useful tools, and continuously developing my skills across operations, business, safety, and technology, while strengthening my leadership, communication, and personal effectiveness.",
    photo: "assets/aseel.jpg?v=3", // professional portrait
  },

  /* ---- Availability ---- set `open: false` to hide the badge ---- */
  availability: {
    open: true,
    label: "Open to selected opportunities",
    kinds: ["Collaboration", "Development Programs", "Business Projects"],
  },

  links: {
    email: "bnhamoud22@gmail.com",
    linkedin: "https://www.linkedin.com/in/aseelhamoud/",
    cv: TODO_VERIFY,       // TODO: add CV file path — button stays visible either way
  },

  /* ---- Professional statistics ----
     Three cards: a figure, a title, and a short supporting line.
     Add or edit freely — the row adapts.                           */
  stats: [
    {
      /* Computed, never written by hand — a fixed figure here goes stale
         every year and nobody remembers to raise it. `since` is the month
         the career began: April 2018, Huawei part-time sales (Aseel
         confirmed 2026-12-30). script.js turns it into whole years and
         adds the "+", so the card raises itself each April. */
      since: "2018-04",
      label: "Years of Professional Experience",
      note: "Sales · Leadership · Operations",
    },
    {
      value: "413+",
      label: "Professional Learning Hours",
      note: "Continuous professional development",
    },
    {
      value: "82",
      label: "Volunteer Hours",
      note: "Community involvement and service",
    },
  ],

  about: [
    "My story didn’t start in a control room. It started in sales — consumer technology, retail leadership, and later co-running a specialty-coffee business — where I learned customers, teams, and what ownership really means.",

    "In 2019 I joined Saudi Aramco, and in 2021 I moved into hands-on field operations and DCS control-room work — alongside operational coordination, SAP, documentation, safety, and workflow improvement. Working the frontline showed me where the real friction lives — and I kept turning that friction into practical, documented tools that teams actually use.",
    "Today I’m studying Business Administration at Prince Musaid bin Abdulrahman University while working rotating shifts. My operational background is my foundation — my direction is growth into business, process improvement, digital transformation, AI, training, and leadership.",
  ],

  /* ---- Career journey (most recent first) ----
     An entry with `stages` renders as one employer containing an
     internal timeline — used for the connected Saudi Aramco journey.
     Stages follow the same direction: newest at the top.            */
  experience: [
    {
      company: "Saudi Aramco",
      website: "https://www.aramco.com",
      logo: "assets/logos/aramco.png",
      role: "Operations Department — September 2019 to Present",
      period: null,
      /* One employer, one connected internal journey. */
      stages: [
        {
          title: "DCS / Control Room Operations",
          subtitle: "2023 to Present",
          text: "Progressed into DCS and control-room operations, including process monitoring, operational coordination, communication with field teams, and operational decision support.",
          /* The highlight marks the current role — the top of the journey. */
          emphasis: true,
        },
        {
          title: "Plant Commissioning & Start-Up Team",
          subtitle: "Yanbu",
          text: "Contributed directly to the commissioning and start-up of a newly established plant. Supported commissioning activities, field coordination, operational readiness, and the transition from the start-up phase into live operations.",
        },
        {
          title: "Operations Assignment",
          subtitle: "Jeddah",
          text: "Gained frontline operations experience and supported daily operational activities during the Jeddah assignment.",
        },
        {
          title: "Truck Loading Compliance & Driver Evaluation",
          subtitle: "Rabigh",
          text: "Verified driver and vehicle certifications before loading activities, conducted safety and compliance checks, and evaluated driver readiness against facility requirements.",
        },
        {
          title: "Industrial Training Center — ITC",
          subtitle: "Apprenticeship Training",
          text: "Completed foundational technical and operational training in preparation for frontline operations responsibilities.",
        },
      ],
    },
    {
      company: "Al Nukaly",
      website: "https://alnukaly.com",
      logo: "assets/logos/alnukaly.png",
      role: "Branch Manager — 2019",
      period: null,
      points: [
        "Ran daily branch operations and kept the branch's day-to-day requirements covered.",
        "Coordinated the team, organised shifts and responsibilities, and kept the floor running.",
        "Held responsibility for customer service standards.",
        "Carried sales and business responsibility for the branch.",
      ],
    },
    {
      company: "Samsung",
      website: "https://www.samsung.com",
      logo: "assets/logos/samsung.png",
      role: "Sales & Marketing Representative",
      period: "Main Jeddah Branch — 2018",
      points: [
        "Owned the customer experience at the main branch, from first question to final purchase.",
        "Presented products and demonstrated features to help customers choose confidently.",
        "Supported marketing activities and in-branch promotions.",
        "Delivered on sales performance targets.",
      ],
    },
    {
      company: "Huawei",
      website: "https://www.huawei.com",
      logo: "assets/logos/huawei.png",
      role: "Part-Time Sales Representative",
      period: "2018", // April 2018 — the start of the career (confirmed 2026-12-30)
      points: [
        "Engaged customers directly on the sales floor, understanding their needs before recommending a product.",
        "Built detailed product knowledge across the range and presented features in terms customers cared about.",
        "Gained practical sales experience in a fast-moving consumer-technology environment.",
      ],
    },
    /* Kept for later — the specialty-coffee partnership (approx. 2021–2025,
       responsible for staff, operations, and supply). Re-add here when the
       public wording and dates are settled:
    {
      company: "Specialty coffee — partnership",
      logo: null,
      role: "Co-founder & Manager",
      period: "2021 — 2025",
      points: ["Responsible for staff, daily operations, and supply — from opening to handover."],
    },
    */
  ],

  /* ---- Projects & practical solutions ----
     No status labels. Use accurate contribution verbs only.
     `tags` are simple categories. `evidence` is optional.          */
  projects: [
    {
      /* This one uses the short layout: challenge, role, outcome.
         A project that supplies `role` and `outcome` instead of
         `contribution` renders that way; the others are unchanged. */
      title: "Electrical Isolation Points Reference Tool",
      featured: true,
      tags: ["Industrial Operations", "Digital Tool", "Safety Support"],
      challenge:
        "In industrial operations, electrical isolation information for equipment was spread across multiple sources, making it slower to locate and harder to cross-check.",
      role:
        "Initiated the project, gathered and verified the references, designed the record structure, and built the Excel-based tool.",
      outcome:
        "Consolidated 638+ equipment and isolation references into one protected, directly navigable source, making critical information faster and clearer to locate. Presented to management and used during a formal review.",
      /* `role` decides where an image sits in the card:
         "lead"       — full width, directly under the title
         "credential" — small, at the very end of the card
         no role      — the original side-by-side grid after the text */
      images: [
        {
          role: "lead",
          src: "assets/projects/isolation-tool-demo.jpg",
          alt: "Interface showing an equipment list beside a detail panel with tag number, location, electrical source and isolation point",
          caption: "This is not the real tool. It was recreated with invented sample data to protect company confidentiality. No actual equipment, locations, or operational information is shown.",
        },
        {
          role: "credential",
          src: "assets/projects/isolation-certificate.jpg",
          alt: "Certificate of Appreciation awarded to Aseel Hamoud, June 2024",
          caption: "Certificate of Appreciation — June 2024",
        },
      ],
    },
    /* Held back at Aseel's decision (2026-08-17): the checklist dashboard
       stays off the site until it is finished, put into use, and recognised.
       Restore this entry then — and delete the matching commented block in
       content-ar.js at the same time, so the two languages stay in step.
    {
      title: "Operational Checklist & Performance Dashboard",
      featured: true,
      tags: ["Digital Tool", "Process Improvement"],
      challenge:
        "Weekly, monthly, and quarterly tasks were tracked on fragmented paper records — hard to see what was current, and unclear who owned what.",
      contribution: "Designed and built the system end to end.",
      solution:
        "An Excel-based dashboard that manages recurring operational tasks with status tracking and a current-period view.",
      tools: ["Microsoft Excel", "Dashboard logic"],
      value:
        "One place to see the current period at a glance, with clearer ownership and easier follow-up.",
      evidence: null,
    },
    */
    {
      title: "Tank Calculation & Operational Decision Support",
      featured: true,
      tags: ["Digital Tool", "Operational Solution"],
      /* Challenge / role / outcome, matching the isolation card above —
         a project renders the short layout when it gives `role` and
         `outcome` and no `contribution`. Wording is Aseel's own. */
      challenge:
        "Operational calculations involve multiple inputs and constraints, increasing the risk of manual errors.",
      role:
        "Designed the calculation approach and developed Excel-based prototypes with input validation.",
      outcome:
        "Simplified complex tank calculations into a structured, easy-to-verify process, with built-in validation to minimize manual errors. The innovation also earned formal recognition.",
      images: [
        {
          role: "credential",
          src: "assets/projects/tank-calculation-certificate.jpg",
          alt: "Certificate of Appreciation awarded to Aseel Hamoud for creating a digital tank calculation tool",
          /* The certificate carries no printed date — TODO: VERIFY the date
             with Aseel, then match the format used on the isolation card. */
          caption: "Certificate of Appreciation",
        },
      ],
    },
    /* Removed from the site at Aseel's request (2026-09-17). Kept here, like
       the checklist dashboard above, so it can be restored without being
       rewritten — restore the matching block in content-ar.js at the same
       time, since that array overlays this one by position.
    {
      title: "Training & Progress Tracker",
      tags: ["Learning & Development", "Process Improvement"],
      challenge: "Training and development progress was hard to see in one view.",
      contribution: "Built the tracker structure.",
      solution:
        "A structured tracker showing training status and development progress together.",
      tools: ["Microsoft Excel"],
      value: "Makes development progress visible instead of scattered.",
      evidence: null,
    },
    */
    // More projects and practical solutions will be added here.
  ],

  /* ---- Learning ----
     `external` feeds the Licenses & Certifications section. `internal` and
     `categories` are kept for later use and are not rendered anywhere. */
  learning: {
    internal: {
      hours: 132,
      activities: 100,
      breakdown: [
        { value: 70, label: "e-Learning Activities" },
        { value: 30, label: "Instructor-Led / Classroom Activities" },
      ],
      note: "Recorded internal company learning. The 70 and 30 figures are activity counts and together make up the 100 internal learning activities.",
    },
    categories: ["Operations", "Safety", "Business & Leadership", "AI & Digital Tools", "Personal Development"],
    external: [
      {
        /* Every field below is read off the certificate itself and Aseel's
           own listing of it — nothing inferred. The issue date is the one
           printed on the certificate (2026-09-01), which is more precise
           than the "Sep 2026" shown on the listing. */
        title: "Problem Solving Skills",
        provider: "International Business Management Institute (IBMI)",
        providerUrl: null,     // deliberately none — providers are not linked
        credentialUrl: null,   // the certificate image is the evidence
        credentialId: "1293736-178-823-9857", // held, not displayed
        category: TODO_VERIFY,
        type: "Course Certificate",
        minutes: TODO_VERIFY,
        completed: "1 September 2026",
        certificate: "assets/credentials/problem-solving-skills-ibmi.jpg",
      },
      {
        title: "ChatGPT & Its Practical Use Cases",
        provider: "Skillsoft – T&D",
        providerUrl: "https://www.skillsoft.com",
        credentialUrl: null, // no public credential link yet
        category: "AI & Digital Tools",
        /* What kind of credential this is — "Course Completion",
           "Professional Certificate", "Certification", "License",
           "Accredited Qualification". Left unconfirmed: it is shown only
           when known, so a course is never dressed as a certification. */
        type: TODO_VERIFY,
        minutes: 67, // 1 h 07 m
        completed: "July 2026",
        certificate: null, // TODO: add certificate image/PDF path
      },
      {
        title: "GitHub Copilot — Learning Certificate",
        provider: TODO_VERIFY, // TODO: confirm provider name
        providerUrl: null,
        credentialUrl: null, // no public credential link yet
        category: "AI & Digital Tools",
        type: TODO_VERIFY,     // TODO: confirm the kind of credential
        minutes: TODO_VERIFY,  // TODO: confirm duration
        completed: "24 July 2026",
        certificate: null, // TODO: add certificate image/PDF path
      },
      // Add credentials here as they are confirmed. Do not add a course
      // until its provider, date, and duration are known.
    ],
  },

  /* ---- Education ----
     A list so further degrees can be added as more entries. With one entry
     the section renders exactly as it always has.                        */
  education: [
    {
      degree: "Bachelor of Business Administration",
      school: "Prince Musaid bin Abdulrahman University",
      /* No year or level — Aseel's decision (2026-09-24). */
      status: "Currently studying",
      gpa: "3.30 / 4.00",
      note: "Studying while working rotating shifts.",
    },
  ],

  skills: {
    "Operations": ["Field Operations", "DCS Operations", "Operational Coordination", "Safety Awareness", "Documentation"],
    "Business": ["Business Administration", "Process Improvement", "Project Coordination", "Business Development", "Customer Experience"],
    "Digital Tools": ["Microsoft Excel", "SAP", "Power BI", "Microsoft 365", "GitHub", "ChatGPT & AI Tools"],
  },

  /* ---- Professional recommendation ----
     `summary` is a faithful summary, not a verbatim quotation — so it is
     rendered without quotation marks. Replace with an exact excerpt later. */
  recommendation: {
    heading: "Professional Recommendation — YLAB 11 Application",
    by: "Ibrahim Al-Mohammadi",
    /* TODO: confirm against the exact title printed on the letter. */
    byTitle: "Senior Operations Leader | Saudi Aramco",
    byRelation: "Former Direct Supervisor",
    label: "Recommendation Highlights",
    summary:
      "Recognized for ownership, initiative, and continuous development, including his progression from Outside Operator to DCS Operator and his contribution to the start-up of Yanbu Distribution Hub. Ibrahim also highlighted Aseel’s ability to connect learning with execution, apply his Business Administration studies at work, and bring strong communication, customer focus, and organization from his commercial experience. He endorsed Aseel as someone who would represent the program with professionalism and integrity while creating value for employees and the organization.",
  },

  footer: {
    disclaimer: "Personal website — not affiliated with or endorsed by Saudi Aramco. Company names and logos are the property of their respective owners and are shown to identify past and current employers.",
  },
};
