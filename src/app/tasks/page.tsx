"use client";

import { useEffect, useState } from "react";
import { supabase, Task, AGENTS, getAgent } from "../../lib/supabase";
import { PriorityBadge, AgentBadge } from "../components/ui";

const COLUMNS = [
  { id: "todo", label: "To Do", emoji: "📋" },
  { id: "doing", label: "In Progress", emoji: "🔥" },
  { id: "needs_input", label: "Needs Input", emoji: "⏸️" },
  { id: "done", label: "Done", emoji: "✅" },
] as const;

const DEMO_TASKS: Task[] = [
  { id: 1, created_at: "2026-04-01", updated_at: "2026-04-01", title: "Review 3 extensions from Extension Booster queue", description: "Check Extension Booster dashboard. Draft reviews for all available extensions.", column: "doing", priority: "high", due_date: "2026-04-01", assignee: ["rex"], source_agent: "tomas", project: "review_exchange", deliverables: ["Submitted reviews"], position: 0, started_at: "2026-04-01T10:00:00Z", completed_at: null, metadata: {} },
  { id: 2, created_at: "2026-04-01", updated_at: "2026-04-01", title: "Competitor feature analysis — 3 new extensions", description: "Analyze features, pricing, reviews of new job search extensions.", column: "todo", priority: "high", due_date: "2026-04-02", assignee: ["scout"], source_agent: "rex", project: "general", deliverables: ["Comparison table", "Threat assessment"], position: 0, started_at: null, completed_at: null, metadata: {} },
  { id: 3, created_at: "2026-04-01", updated_at: "2026-04-01", title: "LinkedIn post: 5 Chrome extension tips", description: "Write engaging LinkedIn post about Chrome extension development tips.", column: "todo", priority: "medium", due_date: "2026-04-02", assignee: ["echo"], source_agent: "rex", project: "marketing", deliverables: ["LinkedIn post draft"], position: 1, started_at: null, completed_at: null, metadata: {} },
  { id: 4, created_at: "2026-04-01", updated_at: "2026-04-01", title: "Create Chrome Web Store promotional banner", description: "Design 1400x560 promotional banner for JobPilot AI.", column: "needs_input", priority: "medium", due_date: "2026-04-03", assignee: ["pixel"], source_agent: "tomas", project: "marketing", deliverables: ["Banner PNG"], position: 0, started_at: null, completed_at: null, metadata: {} },
  { id: 5, created_at: "2026-04-01", updated_at: "2026-04-01", title: "Set up Discord agent bots", description: "Create 5 Discord bots in Developer Portal, get tokens, save to .env.", column: "todo", priority: "high", due_date: "2026-04-01", assignee: ["nav"], source_agent: "tomas", project: "general", deliverables: ["Bot tokens in .env"], position: 2, started_at: null, completed_at: null, metadata: {} },
  { id: 6, created_at: "2026-03-31", updated_at: "2026-04-01", title: "Morning brief report", description: "Automated morning brief.", column: "done", priority: "low", due_date: null, assignee: ["rex"], source_agent: "cron", project: "general", deliverables: ["Brief delivered"], position: 0, started_at: "2026-04-01T08:00:00Z", completed_at: "2026-04-01T08:02:00Z", metadata: {} },
];

export default function TasksPage() {
  const [tasks, setTasks] = useState<Task[]>(DEMO_TASKS);
  const [isDemo, setIsDemo] = useState(true);
  const [filter, setFilter] = useState<string>("all");

  useEffect(() => {
    async function fetchTasks() {
      try {
        const { data } = await supabase
          .from("tasks")
          .select("*")
          .order("priority", { ascending: true })
          .order("position", { ascending: true });
        if (data && data.length > 0) { setTasks(data); setIsDemo(false); }
      } catch { /* demo mode */ }
    }
    fetchTasks();
  }, []);

  const filteredTasks = filter === "all" ? tasks : tasks.filter((t) => t.assignee.includes(filter));

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Tasks Board</h1>
          <p className="text-sm text-[var(--muted)]">
            {isDemo ? "Demo data — connect Supabase for live tasks" : `${tasks.length} tasks`}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="bg-[var(--card)] border border-[var(--border)] rounded-lg px-3 py-1.5 text-sm"
          >
            <option value="all">All Agents</option>
            {AGENTS.map((a) => (
              <option key={a.id} value={a.id}>{a.emoji} {a.name}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-4">
        {COLUMNS.map((col) => {
          const colTasks = filteredTasks.filter((t) => t.column === col.id);
          return (
            <div key={col.id} className="space-y-3">
              <div className="flex items-center gap-2 px-1">
                <span>{col.emoji}</span>
                <span className="font-medium text-sm">{col.label}</span>
                <span className="text-xs text-[var(--muted)] ml-auto">{colTasks.length}</span>
              </div>
              <div className="space-y-2 min-h-[200px]">
                {colTasks.map((task) => (
                  <div
                    key={task.id}
                    className="bg-[var(--card)] border border-[var(--border)] rounded-xl p-4 hover:border-[var(--accent)]/50 transition-colors cursor-pointer"
                  >
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <h3 className="text-sm font-medium leading-tight">{task.title}</h3>
                      <PriorityBadge priority={task.priority} />
                    </div>
                    {task.project !== "general" && (
                      <p className="text-xs text-[var(--muted)] mb-2">{task.project}</p>
                    )}
                    <div className="flex items-center gap-1 flex-wrap">
                      {task.assignee.map((a) => {
                        const agent = getAgent(a);
                        return agent ? (
                          <AgentBadge key={a} agentId={a} name={agent.name} emoji={agent.emoji} />
                        ) : null;
                      })}
                    </div>
                    {task.due_date && (
                      <p className="text-xs text-[var(--muted)] mt-2">Due: {task.due_date}</p>
                    )}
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
