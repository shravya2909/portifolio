export type SkillColumn = {
  title: string;
  description: string;
  tags: string[];
  icon: "delivery" | "enterprise" | "technical";
};

export const skillColumns: SkillColumn[] = [
  {
    title: "Delivery & Coordination",
    description: "Keeping live engagements on track and honest.",
    tags: ["Project tracking", "Stakeholder management", "Requirements gathering", "Executive reporting"],
    icon: "delivery",
  },
  {
    title: "Enterprise & Data",
    description: "SAP, and turning data into decisions.",
    tags: [
      "SAP / ERP: AMS, WRICEF, BTP, IDoc, RFC, Solution Manager",
      "Power BI",
      "Tableau",
      "Excel",
      "SQL",
    ],
    icon: "enterprise",
  },
  {
    title: "Technical",
    description: "Hands-on enough to build it myself.",
    tags: ["Python", "Django", "REST APIs", "Git / GitHub", "ML & computer vision", "Figma"],
    icon: "technical",
  },
];
