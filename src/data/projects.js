export const projects = [
  {
    id: 1,

    title: "Service Operations Platform",

    category: "Business Workflow System",

    headline:
      "A full-stack platform designed to streamline service requests, technician assignment, and operational tracking.",

    description:
      "This platform helps service-based businesses organize customer requests, manage technicians, and track operational progress through a centralized dashboard system.",

    why: "I wanted to explore how software could improve operational workflows for service businesses by centralizing communication, scheduling, and ticket management.",

    features: [
      "Ticket creation and management",
      "Technician assignment system",
      "Authentication and protected routes",
      "Status tracking dashboard",
      "Customer and service records",
    ],

    challenges: [
      "Designing scalable backend routes",
      "Managing application state",
      "Structuring business workflows logically",
    ],

    improvements: [
      "Real-time notifications",
      "Role-based permissions",
      "Analytics dashboard",
    ],

    stack: ["React", "Node.js", "Express", "MongoDB", "REST API"],

    image: "/projects/service-platform.png",

    demo: "#",

    github: "#",

    featured: true,
  },

  {
    id: 2,

    title: "Expense Tracker Dashboard",

    category: "Financial Management App",

    headline:
      "A dashboard-focused finance application for tracking expenses, categories, and spending behavior.",

    description:
      "A personal finance platform designed to help users manage expenses, visualize spending patterns, and organize financial activity.",

    why: "I wanted to build a data-driven dashboard application focused on clean UI design and practical usability.",

    features: [
      "Expense categorization",
      "Monthly summaries",
      "Authentication system",
      "Charts and visual analytics",
      "Responsive dashboard layout",
    ],

    challenges: [
      "Handling financial data visualization",
      "Designing intuitive dashboard layouts",
      "Improving responsive behavior",
    ],

    improvements: [
      "Budget planning tools",
      "Savings goals",
      "Exportable reports",
    ],

    stack: ["React", "PostgreSQL", "Chart.js", "Express"],

    image: "/projects/expense-dashboard.png",

    demo: "#",

    github: "#",

    featured: true,
  },
];
