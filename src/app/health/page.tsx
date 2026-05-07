"use client";

import { AGENTS } from "../../lib/supabase";

const HEALTH_CHECKS = [
  { label: "Last heartbeat < 2h", check: () => true },
  { label: "Memory updated today", check: () => true },
  { label: "Soul file < 100 lines", check: () => true },
  { label: "No raw API keys", check: () => true },
  { label: "Task completion > 80%", check: () => true },
  { label: "Avg response < 30s", check: () => true },
  { label: "Error rate < 5%", check: () => true },
  { label: "Memory flush enabled", check: () => true },
  { label: "Session memory enabled", check: () => true },
  { label: "Daily log exists", check: () => true },
  { label: "No pending escalations", check: () => true },
  { label: "Last backup < 12h", check: () => true },
];

// Demo health data per agent
const AGENT_HEALTH: Record<string, boolean[]> = {
  rex:    [true, true, true, true, true, true, true, true, true, true, true, true],
  scout:  [true, true, true, true, true, true, false, true, true, true, true, true],
  echo:   [true, true, true, true, false, true, true, true, true, false, true, true],
  shield: [true, true, true, true, true, true, true, true, true, true, true, true],
  pixel:  [true, false, true, true, true, true, true, true, true, false, true, true],
  nav:    [true, true, true, true, true, true, true, true, true, true, false, true],
};

function getGrade(score: number): { letter: string; color: string } {
  if (score >= 90) return { letter: "A", color: "#22c55e" };
  if (score >= 80) return { letter: "B", color: "#84cc16" };
  if (score >= 70) return { letter: "C", color: "#eab308" };
  return { letter: "D", color: "#ef4444" };
}

export default function HealthPage() {
  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Agent Health & Alignment</h1>
        <p className="text-sm text-[var(--muted)]">12-point health check per agent · Demo data</p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {AGENTS.map((agent) => {
          const checks = AGENT_HEALTH[agent.id] || Array(12).fill(true);
          const passing = checks.filter(Boolean).length;
          const score = Math.round((passing / 12) * 100);
          const grade = getGrade(score);

          return (
            <div key={agent.id} className="bg-[var(--card)] border border-[var(--border)] rounded-xl p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{agent.emoji}</span>
                  <div>
                    <h3 className="font-bold">{agent.name}</h3>
                    <p className="text-xs text-[var(--muted)]">{agent.role}</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-3xl font-bold" style={{ color: grade.color }}>
                    {grade.letter}
                  </div>
                  <div className="text-xs text-[var(--muted)]">{score}%</div>
                </div>
              </div>

              {/* Progress bar */}
              <div className="w-full h-2 bg-[var(--border)] rounded-full mb-4">
                <div
                  className="h-2 rounded-full transition-all"
                  style={{ width: `${score}%`, backgroundColor: grade.color }}
                />
              </div>

              {/* Health checks grid */}
              <div className="grid grid-cols-2 gap-1.5">
                {HEALTH_CHECKS.map((hc, i) => (
                  <div key={i} className="flex items-center gap-2 text-xs">
                    <span
                      className={`w-2 h-2 rounded-full shrink-0 ${
                        checks[i] ? "bg-[#22c55e]" : "bg-[#ef4444]"
                      }`}
                    />
                    <span className={checks[i] ? "text-[var(--muted)]" : "text-[#ef4444]"}>
                      {hc.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
