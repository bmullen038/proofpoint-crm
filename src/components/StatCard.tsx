import { LucideIcon } from "lucide-react";

interface StatCardProps {
  title: string;
  value: string;
  subtitle?: string;
  icon: LucideIcon;
  trend?: { value: string; positive: boolean };
  color?: "blue" | "green" | "purple" | "amber";
}

const colorMap = {
  blue: {
    bg: "bg-primary-50",
    icon: "text-primary-600",
  },
  green: {
    bg: "bg-emerald-50",
    icon: "text-emerald-600",
  },
  purple: {
    bg: "bg-violet-50",
    icon: "text-violet-600",
  },
  amber: {
    bg: "bg-amber-50",
    icon: "text-amber-600",
  },
};

export default function StatCard({
  title,
  value,
  subtitle,
  icon: Icon,
  trend,
  color = "blue",
}: StatCardProps) {
  const colors = colorMap[color];
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500">{title}</p>
          <p className="mt-1 text-2xl font-bold text-slate-900">{value}</p>
          {subtitle && (
            <p className="mt-0.5 text-xs text-slate-400">{subtitle}</p>
          )}
          {trend && (
            <p
              className={`mt-1 text-xs font-medium ${
                trend.positive ? "text-emerald-600" : "text-red-500"
              }`}
            >
              {trend.positive ? "+" : ""}
              {trend.value}
            </p>
          )}
        </div>
        <div className={`rounded-lg ${colors.bg} p-2.5`}>
          <Icon size={20} className={colors.icon} />
        </div>
      </div>
    </div>
  );
}
