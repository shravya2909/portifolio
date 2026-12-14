export type Project = {
  slug: string;
  tag: string;
  title: string;
  image?: string;
  imageAlt?: string;
  /** Short framing of the problem — doubles as the case-study dek. */
  summary: string;
  /** "What I built" bullets. */
  approach?: string[];
  impact?: string;
  metric?: string;
  stack: string[];
  repo?: string;
  featured?: boolean;
  size?: "xl" | "lg" | "md" | "sm";
};

const GH = "https://github.com/shravya2909/";

export const projects: Project[] = [
  {
    slug: "sprint-health",
    tag: "Featured · Full-stack",
    title: "Sprint Health Dashboard",
    image: "/img/projects/sprint-health.jpg",
    imageAlt:
      "Sprint Health Dashboard team view with velocity, completion and carryover cards above a velocity chart",
    summary:
      "Engineering managers had no single, honest view of how their teams' sprints were actually going — velocity, carryover and risk lived in scattered tools and gut feel.",
    approach: [
      "Built CSV import plus live sync with Linear and Azure DevOps",
      "Added AI-assisted column mapping with the Claude API so messy exports map cleanly",
      "Set up trend alerts for rising carryover, growing bug share and falling velocity",
    ],
    impact: "One honest read on how every team's sprints are going, with risks flagged early.",
    stack: ["React", "Express", "Postgres", "Claude API"],
    repo: GH + "sprint-health-dashboard",
    featured: true,
    size: "xl",
  },
  {
    slug: "crispr",
    tag: "Featured · Deep learning",
    title: "Deep Learning-Based Prediction of CRISPR gRNA Efficiency and Off-Target Risk",
    summary:
      "Picking a CRISPR guide RNA by hand is slow and error-prone — researchers need to estimate both how well a guide will cut and how likely it is to cut somewhere it shouldn't, before committing to costly lab work.",
    approach: [
      "Trained a CNN on guide RNA sequence data to jointly predict on-target efficiency and off-target risk",
    ],
    impact: "Helps researchers narrow down guide candidates before running costly lab experiments.",
    stack: ["CNN", "Deep learning", "Bioinformatics"],
    repo: GH + "CRISPR-predictor",
    featured: true,
    size: "xl",
  },
  {
    slug: "jarvis",
    tag: "Jan – Mar 2025 · AI assistant",
    title: "JARVIS: Voice-Activated Personal AI Assistant",
    summary:
      "Routine desktop tasks — searching the web, drafting an email, setting a reminder — all cost a context switch away from keyboard and mouse.",
    approach: ["Built a desktop assistant combining speech recognition, NLP and task-specific APIs"],
    impact: "Turns routine desktop tasks into hands-free commands.",
    stack: ["Speech recognition", "NLP", "APIs"],
    size: "lg",
  },
  {
    slug: "scoliosis",
    tag: "Mar – Jun 2025 · Medical imaging",
    title: "Scoliosis Detection using Machine Learning",
    summary:
      "Grading spinal curvature (the Cobb angle) from an X-ray is normally a manual, time-consuming measurement.",
    approach: [
      "Built a computer-vision pipeline that measures the Cobb angle directly from a spine image and grades severity as normal, mild, moderate or severe",
    ],
    impact:
      "Tested on synthetic spines only (about 1.4 degrees mean error on 300 held-out cases); a learning project, not a medical device.",
    stack: ["Python", "NumPy", "SciPy", "Computer vision"],
    size: "lg",
  },
  {
    slug: "medico",
    tag: "Aug 2025 – Present · In progress",
    title: "Medico: AI-Integrated Hospital Management System",
    summary:
      "Hospital staff lose time to manual admin — appointments, records and reporting handled by hand instead of by a system.",
    approach: [
      "Building a hospital platform with AI-driven modules for appointments, records and analytics",
    ],
    impact: "Cuts manual admin so staff can spend more time on patient care.",
    stack: ["AI modules", "Workflow automation"],
    size: "md",
  },
  {
    slug: "numberplate",
    tag: "Aug 2025 · Computer vision",
    title: "Number Plate Detection using YOLOv8 and EasyOCR",
    summary:
      "Parking, toll and access systems need to reliably find and read vehicle plates without manual entry.",
    approach: [
      "Trained a custom YOLOv8 model to find plates and paired it with EasyOCR to read them end to end",
    ],
    impact: "Automates plate reading end to end, the building block for parking, toll and access systems.",
    stack: ["Python", "YOLOv8", "EasyOCR"],
    size: "md",
  },
  {
    slug: "heart",
    tag: "Machine learning",
    title: "Heart Disease Prediction using Machine Learning",
    summary:
      "Picking a single model for risk prediction without comparing alternatives risks trusting the wrong one.",
    approach: [
      "Benchmarked four models — SVM, Random Forest, XGBoost and Logistic Regression — on the UCI Cleveland dataset",
    ],
    metric: "About 84% accuracy, 0.91 ROC AUC (cross-validated)",
    impact: "Shows why comparing several models matters before trusting one.",
    stack: ["Python", "SVM", "Random Forest", "XGBoost", "Logistic Regression"],
    repo: GH + "Heart-Disease-Project",
    size: "sm",
  },
  {
    slug: "tictactoe",
    tag: "Jun 2024 · Game",
    title: "Interactive Tic-Tac-Toe Game (Java + Swing)",
    image: "/img/projects/tictactoe.jpg",
    imageAlt: "Tic-Tac-Toe window showing X wins on a pink and green board",
    summary:
      "A desktop two-player game needed a genuinely unbeatable \"hard\" difficulty, not just a scripted AI.",
    approach: [
      "Implemented negamax search with alpha-beta pruning for the unbeatable difficulty",
      "Added two-player mode and three difficulty levels",
      "Unit-tested, with CI",
    ],
    stack: ["Java", "Swing", "Minimax"],
    repo: GH + "TicTacToe-Game-Java",
  },
  {
    slug: "2048fruit",
    tag: "Game",
    title: "2048: Fruit Edition",
    image: "/img/projects/2048-fruit.jpg",
    imageAlt: "2048 Fruit Market board with cherry, grape, strawberry and lemon tiles on a wooden crate",
    summary: "A fruit-themed 2048: matching fruit merge up from Cherry to the Golden Mango.",
    stack: ["HTML", "CSS", "JavaScript"],
    repo: GH + "2048-fruit",
  },
  {
    slug: "mirrorbeam",
    tag: "Game",
    title: "Lumen98",
    image: "/img/projects/lumen98.jpg",
    imageAlt: "Lumen98 world select screen with a Y2K desktop look",
    summary:
      "A Y2K-style laser puzzle game: rotate mirrors, route beams through splitters, colour filters and portals, and light every crystal.",
    approach: ["24 levels, with a built-in solver that verifies each level and powers hints"],
    stack: ["React", "TypeScript", "Vite", "Tailwind"],
    repo: GH + "lumen98",
  },
  {
    slug: "pixeldream",
    tag: "Game",
    title: "pixel.dream",
    image: "/img/projects/pixel-dream.jpg",
    imageAlt: "pixel.dream nonogram puzzle in progress with a Windows 98 style window",
    summary:
      "A Y2K-themed Nonogram (Picross) game with 12 puzzles from 5x5 to 15x15, hidden pixel art, undo/redo, keyboard and touch play.",
    stack: ["React", "TypeScript", "Zustand", "Framer Motion"],
    repo: GH + "pixel-dream",
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export const featuredProjects = projects.filter((p) => p.featured);
export const mainProjects = projects.filter((p) => p.size);
export const smallProjects = projects.filter((p) => !p.size);
