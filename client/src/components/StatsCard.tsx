import { Card } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";

interface StatsCardProps {
  icon: LucideIcon;
  value: string | number;
  label: string;
  testId?: string;
}

export default function StatsCard({ icon: Icon, value, label, testId }: StatsCardProps) {
  return (
    <Card className="p-4" data-testid={testId}>
      <div className="flex flex-col gap-2">
        <Icon className="w-5 h-5 text-primary" />
        <div className="flex flex-col gap-0.5">
          <span className="text-2xl font-bold text-foreground" data-testid={`${testId}-value`}>{value}</span>
          <span className="text-xs text-muted-foreground">{label}</span>
        </div>
      </div>
    </Card>
  );
}
