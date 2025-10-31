import { Check } from "lucide-react";

interface ProgressRingProps {
  progress: number;
  size?: "sm" | "md" | "lg";
  showCheck?: boolean;
}

export default function ProgressRing({ progress, size = "md", showCheck = true }: ProgressRingProps) {
  const sizes = {
    sm: { diameter: 48, strokeWidth: 4, fontSize: "text-xs" },
    md: { diameter: 64, strokeWidth: 5, fontSize: "text-sm" },
    lg: { diameter: 80, strokeWidth: 6, fontSize: "text-base" },
  };

  const { diameter, strokeWidth, fontSize } = sizes[size];
  const radius = (diameter - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (progress / 100) * circumference;
  const isComplete = progress >= 100;

  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: diameter, height: diameter }}>
      <svg width={diameter} height={diameter} className="transform -rotate-90">
        <circle
          cx={diameter / 2}
          cy={diameter / 2}
          r={radius}
          stroke="hsl(var(--muted))"
          strokeWidth={strokeWidth}
          fill="none"
        />
        <circle
          cx={diameter / 2}
          cy={diameter / 2}
          r={radius}
          stroke="hsl(var(--primary))"
          strokeWidth={strokeWidth}
          fill="none"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          className="transition-all duration-700 ease-out"
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        {isComplete && showCheck ? (
          <Check className="w-6 h-6 text-primary" />
        ) : (
          <span className={`font-semibold text-foreground ${fontSize}`}>
            {Math.round(progress)}%
          </span>
        )}
      </div>
    </div>
  );
}
