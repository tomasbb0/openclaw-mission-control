interface StatusDotProps {
  status: "active" | "pending" | "error" | "idle";
  size?: "sm" | "md";
}

export function StatusDot({ status, size = "sm" }: StatusDotProps) {
  const colors = {
    active: "bg-[#22c55e]",
    pending: "bg-[#eab308]",
    error: "bg-[#ef4444]",
    idle: "bg-[#525252]",
  };

  const sizes = {
    sm: "w-2 h-2",
    md: "w-3 h-3",
  };

  return (
    <span
      className={`inline-block rounded-full ${colors[status]} ${sizes[size]} ${
        status === "active" ? "animate-pulse" : ""
      }`}
    />
  );
}

interface MetricCardProps {
  label: string;
  value: string | number;
  icon: string;
  trend?: string;
  trendUp?: boolean;
}

export function MetricCard({
  label,
  value,
  icon,
  trend,
  trendUp,
}: MetricCardProps) {
  return (
    <div className="bg-[var(--card)] border border-[var(--border)] rounded-xl p-5">
      <div className="flex items-center justify-between mb-3">
        <span className="text-[var(--muted)] text-sm">{label}</span>
        <span className="text-xl">{icon}</span>
      </div>
      <div className="text-2xl font-bold">{value}</div>
      {trend && (
        <div
          className={`text-xs mt-1 ${
            trendUp ? "text-[#22c55e]" : "text-[#ef4444]"
          }`}
        >
          {trendUp ? "↑" : "↓"} {trend}
        </div>
      )}
    </div>
  );
}

interface AgentBadgeProps {
  agentId: string;
  name: string;
  emoji: string;
}

export function AgentBadge({ name, emoji }: AgentBadgeProps) {
  return (
    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[var(--border)] text-xs">
      {emoji} {name}
    </span>
  );
}

interface PriorityBadgeProps {
  priority: "urgent" | "high" | "medium" | "low";
}

export function PriorityBadge({ priority }: PriorityBadgeProps) {
  const colors = {
    urgent: "bg-[#ef4444]/20 text-[#ef4444]",
    high: "bg-[#f97316]/20 text-[#f97316]",
    medium: "bg-[#eab308]/20 text-[#eab308]",
    low: "bg-[#525252]/20 text-[#a3a3a3]",
  };

  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${colors[priority]}`}
    >
      {priority}
    </span>
  );
}
