// status: "live" → full case-study card with demo and repo links.
//         "building" → compact card, no links until the repo exists.
export const projects = [
  {
    id: "loonly",
    status: "live",
    title: "Loonly",
    category: "Personal finance for Canadian freelancers",
    headline:
      "Track every dollar and be ready for tax time — expenses, income, GST/HST and a yearly T2125 summary in one place.",
    why: "Freelancers and side hustlers mix personal and business money, and tax season turns into guesswork. I wanted one app that keeps both apart from day one and does the Canadian tax maths for you.",
    features: [
      "Expenses marked as business, personal or partly business",
      "Income tracking with monthly earned vs. spent",
      "GST/HST card with registration limit and quarterly balance",
      "Yearly T2125 summary grouped by tax line",
      "Monthly budget, CSV export, data download and account deletion",
    ],
    decisions: [
      "Business share stored per expense, so a phone bill can be 40% business and the T2125 picks up only that part",
      "Dates kept as plain YYYY-MM-DD end to end, avoiding the classic off-by-one-day timezone bug",
      "Input validation on every route, rate-limited login and a strict CORS allow-list",
      "Schema changes shipped as re-runnable SQL migrations",
    ],
    stack: [
      "React 19",
      "Tailwind CSS",
      "Node.js",
      "Express 5",
      "PostgreSQL (Neon)",
      "JWT",
      "Vercel + Render",
    ],
    image: "/projects/loonly-dashboard.png",
    // ?demo opens a private demo account with sample data straight away.
    demo: "https://every-penni.vercel.app/?demo",
    demoNote: "No sign-up: opens a private demo account with sample data.",
    github: "https://github.com/darojasrm/Every-Penni",
  },
  {
    id: "service-ops",
    status: "building",
    title: "Service Operations Platform",
    category: "Business workflow system",
    headline:
      "A platform for service businesses to log customer requests, assign technicians and follow every job from open to done.",
    stack: ["React", "Node.js", "Express", "PostgreSQL"],
  },
];
