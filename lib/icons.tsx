import type { SVGProps } from "react";

type IconKey =
  | "sprint-health"
  | "crispr"
  | "jarvis"
  | "scoliosis"
  | "medico"
  | "numberplate"
  | "heart"
  | "tictactoe"
  | "2048fruit"
  | "mirrorbeam"
  | "pixeldream";

const commonProps: SVGProps<SVGSVGElement> = {
  viewBox: "0 0 32 32",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.4,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

export function ProjectIcon({ icon, className }: { icon: IconKey | string; className?: string }) {
  switch (icon) {
    case "sprint-health":
      return (
        <svg {...commonProps} className={className}>
          <path d="M6 25V18M13 25V11M20 25V15M27 25V8" />
          <path d="M6 13l7-4 7 3 7-8" strokeOpacity={0.55} />
        </svg>
      );
    case "crispr":
      return (
        <svg {...commonProps} className={className}>
          <path d="M10 4c0 6 12 6 12 12s-12 6-12 12" />
          <path d="M22 4c0 6-12 6-12 12s12 6 12 12" strokeOpacity={0.55} />
          <path d="M10.5 9h11M9.7 15.5h12.6M10.5 23h11" />
        </svg>
      );
    case "jarvis":
      return (
        <svg {...commonProps} strokeWidth={1.6} className={className}>
          <path d="M6 16v4M11 11v10M16 6v20M21 11v10M26 16v4" />
        </svg>
      );
    case "scoliosis":
      return (
        <svg {...commonProps} className={className}>
          <path d="M16 3c-5 3-5 6 0 9s5 6 0 9-5 6 0 8" />
          <circle cx={16} cy={3} r={1.3} fill="currentColor" stroke="none" />
          <circle cx={19.3} cy={9} r={1.3} fill="currentColor" stroke="none" />
          <circle cx={12.7} cy={15} r={1.3} fill="currentColor" stroke="none" />
          <circle cx={19.3} cy={21} r={1.3} fill="currentColor" stroke="none" />
          <circle cx={15} cy={28} r={1.3} fill="currentColor" stroke="none" />
        </svg>
      );
    case "medico":
      return (
        <svg {...commonProps} className={className}>
          <rect x={5} y={5} width={22} height={22} rx={2} />
          <path d="M16 11v10M11 16h10" />
        </svg>
      );
    case "numberplate":
      return (
        <svg {...commonProps} className={className}>
          <rect x={4} y={10} width={24} height={12} rx={1.5} />
          <path d="M8 16h4M16 16h8" strokeOpacity={0.6} />
          <circle cx={6.3} cy={12.3} r={0.6} fill="currentColor" stroke="none" />
          <circle cx={25.7} cy={19.7} r={0.6} fill="currentColor" stroke="none" />
        </svg>
      );
    case "heart":
      return (
        <svg {...commonProps} className={className}>
          <path d="M4 18h5l2.5-7 4 14 3-11 2 4h7.5" />
        </svg>
      );
    case "tictactoe":
      return (
        <svg {...commonProps} className={className}>
          <path d="M12 5v22M20 5v22M5 12h22M5 20h22" strokeOpacity={0.55} />
          <path d="M6.5 6.5l3 3M9.5 6.5l-3 3" />
          <circle cx={16} cy={16} r={2} />
          <path d="M22.5 22.5l3 3M25.5 22.5l-3 3" />
        </svg>
      );
    case "2048fruit":
      return (
        <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth={1.4} strokeLinejoin="round" className={className}>
          <rect x={5} y={5} width={10} height={10} rx={1.5} />
          <rect x={17} y={5} width={10} height={10} rx={1.5} strokeOpacity={0.55} />
          <rect x={5} y={17} width={10} height={10} rx={1.5} strokeOpacity={0.55} />
          <rect x={17} y={17} width={10} height={10} rx={1.5} />
        </svg>
      );
    case "mirrorbeam":
      return (
        <svg {...commonProps} className={className}>
          <path d="M4 8h12l-6 10h18" strokeOpacity={0.6} />
          <path d="M13 5l6 6M7 15l6 6" />
          <circle cx={28} cy={18} r={1.5} fill="currentColor" stroke="none" />
        </svg>
      );
    case "pixeldream":
      return (
        <svg viewBox="0 0 32 32" fill="currentColor" stroke="none" className={className}>
          <rect x={6} y={6} width={5} height={5} />
          <rect x={13.5} y={6} width={5} height={5} opacity={0.5} />
          <rect x={21} y={6} width={5} height={5} />
          <rect x={6} y={13.5} width={5} height={5} opacity={0.5} />
          <rect x={13.5} y={13.5} width={5} height={5} />
          <rect x={21} y={13.5} width={5} height={5} opacity={0.5} />
          <rect x={6} y={21} width={5} height={5} />
          <rect x={13.5} y={21} width={5} height={5} opacity={0.5} />
          <rect x={21} y={21} width={5} height={5} />
        </svg>
      );
    default:
      return null;
  }
}

type SectionIconKey = "about" | "experience" | "education" | "volunteering" | "beyond";

export function SectionIcon({ icon, className }: { icon: SectionIconKey; className?: string }) {
  switch (icon) {
    case "about":
      return (
        <svg {...commonProps} className={className}>
          <path d="M4 24c4 0 4-6 8-6s4 6 8 6 4-10 8-10" />
          <circle cx={4} cy={24} r={1.3} fill="currentColor" stroke="none" />
          <circle cx={28} cy={14} r={1.3} fill="currentColor" stroke="none" />
        </svg>
      );
    case "experience":
      return (
        <svg {...commonProps} className={className}>
          <path d="M4 26h6v-6h6v-6h6v-6h6" />
        </svg>
      );
    case "education":
      return (
        <svg {...commonProps} className={className}>
          <path d="M4 8c4-2 8-2 12 1v15c-4-3-8-3-12-1z" />
          <path d="M28 8c-4-2-8-2-12 1v15c4-3 8-3 12-1z" strokeOpacity={0.6} />
        </svg>
      );
    case "volunteering":
      return (
        <svg {...commonProps} className={className}>
          <path d="M16 28V14" />
          <path d="M16 18c-5 0-8-3-8-8 5 0 8 3 8 8z" />
          <path d="M16 14c5 0 8-3 8-8-5 0-8 3-8 8z" strokeOpacity={0.6} />
        </svg>
      );
    case "beyond":
      return (
        <svg viewBox="0 0 32 32" fill="currentColor" stroke="none" className={className}>
          <path d="M16 4c0 6 2 8 8 8-6 0-8 2-8 8 0-6-2-8-8-8 6 0 8-2 8-8z" />
        </svg>
      );
    default:
      return null;
  }
}
