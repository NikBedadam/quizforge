import { LucideIcon } from "lucide-react";

interface StatsCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: LucideIcon;
  gradient?: boolean;
}

const StatsCard = ({ title, value, subtitle, icon: Icon, gradient }: StatsCardProps) => (
  <div className={`rounded-xl border border-border/50 p-5 transition-all duration-300 hover:shadow-lg ${gradient ? "[background:var(--gradient-primary)] text-primary-foreground" : "bg-card text-card-foreground"}`}
    style={gradient ? undefined : { boxShadow: "var(--shadow-card)" }}>
    <div className="flex items-center justify-between">
      <div>
        <p className={`text-sm font-medium ${gradient ? "text-primary-foreground/80" : "text-muted-foreground"}`}>{title}</p>
        <p className="mt-1 text-3xl font-bold">{value}</p>
        {subtitle && <p className={`mt-1 text-xs ${gradient ? "text-primary-foreground/70" : "text-muted-foreground"}`}>{subtitle}</p>}
      </div>
      <div className={`rounded-lg p-3 ${gradient ? "bg-primary-foreground/20" : "bg-muted"}`}>
        <Icon className="h-5 w-5" />
      </div>
    </div>
  </div>
);

export default StatsCard;
