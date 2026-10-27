"use client";

import { HOLDING_AGENTS, SUBSIDIARY_AGENTS, AGENTS } from "../../lib/supabase";
import { StatusDot } from "../components/ui";

const RESPONSIBILITIES: Record<string, string> = {
  sage: "Calendar, WhatsApp, Gmail, LinkedIn, Telegram, reminders",
  atlas: "Operational oversight, agent health, commit tracking, daily reports",
  oracle: "Strategic advice, AI trends, innovation, mentoring",
  iris: "Web research, browser automation, captcha solving, page analysis",
  hera: "Agent onboarding, team announcements, platform setup",
  sentinel: "Error collection, technical debugging, daily issue reports",
  rex: "Chrome extension growth, review strategy, daily operations",
  prism: "Product strategy, roadmap, data-driven decisions",
  kit: "Extension Booster reviews, Chrome Web Store submissions",
  scout: "Competitor tracking, market research, review monitoring",
  echo: "Content creation, social media, campaigns, community",
};

function AgentCard({
  agent,
  highlight,
}: {
  agent: (typeof AGENTS)[number];
  highlight?: boolean;
}) {
  return (
    <div
      className={`bg-[var(--background)] border ${
        highlight ? `border-2` : "border-[var(--border)]"
      } rounded-xl p-4 text-center transition-all hover:scale-105`}
      style={highlight ? { borderColor: agent.color } : {}}
    >
      <span className="text-2xl">{agent.emoji}</span>
      <p className="font-bold mt-1 text-sm">{agent.name}</p>
      <p className="text-xs text-[var(--muted)]">{agent.role}</p>
    </div>
  );
}

export default function AgentsPage() {
  return (
    <div className="max-w-7xl mx-auto space-y-8">
      <div>
        <h1 className="text-2xl font-bold">AI Team</h1>
        <p className="text-sm text-[var(--muted)]">
          The BytArc Labs — 11 agents across holding + JobPilot AI
        </p>
      </div>

      {/* Org Chart */}
      <div className="bg-[var(--card)] border border-[var(--border)] rounded-xl p-6">
        <div className="flex flex-col items-center gap-4">
          {/* Founder */}
          <div className="bg-[var(--background)] border-2 border-[var(--border)] rounded-xl p-4 text-center">
            <span className="text-2xl">👤</span>
            <p className="font-bold mt-1">Tomás Batalha</p>
            <p className="text-xs text-[var(--muted)]">
              Founder & CEO — The BytArc Labs
            </p>
          </div>
          <div className="w-px h-6 bg-[var(--border)]" />

          {/* Holding Level */}
          <div className="w-full">
            <p className="text-xs font-semibold text-[var(--muted)] uppercase tracking-wider mb-3 text-center">
              Holding — The BytArc Labs
            </p>
            <div className="grid grid-cols-3 md:grid-cols-6 gap-3 max-w-4xl mx-auto">
              {HOLDING_AGENTS.map((agent) => (
                <AgentCard key={agent.id} agent={agent} />
              ))}
            </div>
          </div>

          <div className="w-px h-6 bg-[var(--border)]" />

          {/* Subsidiary: JobPilot AI */}
          <div className="w-full border border-[#f59e0b]/30 rounded-xl p-5 bg-[#f59e0b]/5">
            <p className="text-xs font-semibold text-[#f59e0b] uppercase tracking-wider mb-4 text-center">
              Subsidiary — JobPilot AI
            </p>

            {/* Rex as CEO */}
            <div className="flex flex-col items-center gap-3">
              <AgentCard agent={SUBSIDIARY_AGENTS[0]} highlight />
              <div className="w-px h-4 bg-[var(--border)]" />
              {/* Rex's reports */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 max-w-3xl mx-auto">
                {SUBSIDIARY_AGENTS.slice(1).map((agent) => (
                  <AgentCard key={agent.id} agent={agent} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Detailed Agent Cards */}
      <div>
        <h2 className="text-lg font-bold mb-4">Agent Details</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {AGENTS.map((agent) => (
            <div
              key={agent.id}
              className="bg-[var(--card)] border border-[var(--border)] rounded-xl p-5"
            >
              <div className="flex items-center gap-3 mb-3">
                <span className="text-3xl">{agent.emoji}</span>
                <div className="flex-1 min-w-0">
                  <h3 className="font-bold">{agent.name}</h3>
                  <p className="text-xs text-[var(--muted)]">{agent.role}</p>
                </div>
                <StatusDot status="active" size="md" />
              </div>

              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-[var(--muted)]">Level</span>
                  <span
                    className="text-xs px-2 py-0.5 rounded-full"
                    style={{
                      backgroundColor: agent.color + "20",
                      color: agent.color,
                    }}
                  >
                    {agent.level === "holding" ? "Holding" : "JobPilot AI"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[var(--muted)]">Model</span>
                  <span className="font-mono text-xs">gemini-2.5-flash</span>
                </div>
                <div>
                  <span className="text-[var(--muted)] text-xs">
                    Responsibilities
                  </span>
                  <p className="text-xs mt-1">
                    {RESPONSIBILITIES[agent.id] || "—"}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
