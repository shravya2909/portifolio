export type EducationItem = {
  title: string;
  org: string;
  date: string;
};

export const education: EducationItem[] = [
  {
    title: "B.E. Computer Science",
    org: "SRM Valliammai Engineering College · CGPA 8.8",
    date: "Nov 2022 – May 2026",
  },
  {
    title: "CBSE",
    org: "Chinmaya Vidyalaya, Annanagar · 473/500",
    date: "Apr 2010 – May 2022",
  },
];

export type Certification = {
  name: string;
  issuer: string;
};

export const dataAiCertifications: Certification[] = [
  { name: "Getting Started with Enterprise-grade AI", issuer: "IBM · Jul 2024" },
  { name: "Data Analytics and Visualization Job Simulation", issuer: "Accenture North America (Forage) · Jun 2024" },
  { name: "Introduction to Data Analytics", issuer: "Simplilearn · Jun 2024" },
  { name: "Google Analytics for Beginners", issuer: "Google · Jun 2024" },
  { name: "Data Science with Python", issuer: "Great Learning · May 2024" },
];

export const claudeTrackCourses: string[] = [
  "Claude 101",
  "AI Capabilities & Limitations",
  "AI Fluency: Framework & Foundations",
  "Building with the Claude API",
  "Introduction to Model Context Protocol (MCP)",
  "MCP: Advanced Topics",
  "Claude Code 101",
  "Claude Code in Action",
  "Introduction to Claude Cowork",
  "Claude with Amazon Bedrock",
  "Claude with Google Cloud Vertex AI",
  "Introduction to Agent Skills",
];
