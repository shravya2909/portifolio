export type ExperienceItem = {
  role: string;
  org: string;
  date: string;
  current?: boolean;
  description: string;
};

export const experience: ExperienceItem[] = [
  {
    role: "Project Coordinator",
    org: "KaarTech",
    date: "Jul 2026 – Present",
    current: true,
    description:
      "Coordinating delivery across three UK & Ireland SAP accounts: BAE Systems and Ramsay Health Care (AMS/support) and Life Health Foods (ECC to S/4HANA).",
  },
  {
    role: "Customer Success Engineer (AI Automation), Intern",
    org: "Ktern",
    date: "May 2026 – Jul 2026",
    description:
      "Onboarded SAP customers onto AI agents and led an AMS baseline assessment for a global manufacturer, building the framework and KPI reporting.",
  },
  {
    role: "Machine Learning Intern",
    org: "Spydx",
    date: "Jun 2025 – Jul 2025",
    description: "Learned how ML and deep learning get applied to real-world projects.",
  },
  {
    role: "Project Manager",
    org: "Wizoona",
    date: "Aug 2024 – Oct 2024",
    description: "Led early-stage product delivery across UI/UX, prototyping and strategy.",
  },
  {
    role: "Project Management Intern",
    org: "Foruppo",
    date: "Jul 2024 – Oct 2024",
    description: "Coordinated delivery across distributed teams, tracking milestones and dependencies.",
  },
  {
    role: "Technical Support Engineer",
    org: "Sruthi Industrial Plastics",
    date: "Sep 2023 – Present",
    current: true,
    description: "Replaced manual manufacturing and inventory tracking with data-driven dashboards.",
  },
];
