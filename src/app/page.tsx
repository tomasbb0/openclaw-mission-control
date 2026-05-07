"use client";

import { useEffect, useState } from "react";
import { supabase, AgentLog, Task, AGENTS, getAgent } from "../lib/supabase";
import { MetricCard, StatusDot } from "./components/ui";

function timeAgo(dateStr: string): string {
  const diff = Date.now() - new Date(dateStr).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  return `${Math.floor(hours / 24)}d ago`;
}

const DEMO_LOGS: AgentLog[] = [
  {
    id: 1,
    created_at: new Date(Date.now() - 120000).toISOString(),
    agent_id: "rex",
    agent_name: "Rex",
    action_type: "review_draft",
    status: "ok",
    model_used: "gemini-2.5-flash",
    tokens_used: 1200,
    description: "Drafted review for TabTimer extension",
    metadata: {},
    session_id: null,
    duration_ms: 3400,
  },
  {
    id: 2,
    created_at: new Date(Date.now() - 360000).toISOString(),
    agent_id: "scout",
    agent_name: "Scout",
    action_type: "competitor_scan",
    status: "ok",
    model_used: "gemini-2.5-flash",
    tokens_used: 890,
    description: "Scanned 12 competitor extensions",
    metadata: {},
    session_id: null,
    duration_ms: 8200,
  },
  {
    id: 3,
    created_at: new Date(Date.now() - 600000).toISOString(),
    agent_id: "echo",
    agent_name: "Echo",
    action_type: "content_created",
    status: "ok",
    model_used: "gemini-2.5-flash",
    tokens_used: 2100,
    description: "LinkedIn post: 5 tips for Chrome extensions",
    metadata: {},
    session_id: null,
    duration_ms: 5600,
  },
  {
    id: 4,
    created_at: new Date(Date.now() - 900000).toISOString(),
    agent_id: "shield",
    agent_name: "Shield",
    action_type: "alert",
    status: "pending",
    model_used: "ollama/llama3",
    tokens_used: 0,
    description: "Rating dropped to 4.3 — monitoring",
    metadata: {},
    session_id: null,
    duration_ms: 1200,
  },
  {
    id: 5,
    created_at: new Date(Date.now() - 1800000).toISOString(),
    agent_id: "nav",
    agent_name: "Nav",
    action_type: "task_complete",
    status: "ok",
    model_used: "gemini-2.5-flash",
    tokens_used: 450,
    description: "Created Supabase project successfully",
    metadata: {},
    session_id: null,
    duration_ms: 45000,
  },
  {
    id: 6,
    created_at: new Date(Date.now() - 3600000).toISOString(),
    agent_id: "pixel",
    agent_name: "Pixel",
    action_type: "task_complete",
    status: "ok",
    model_used: "gemini-2.5-flash",
    tokens_used: 1800,
    description: "Created Chrome Web Store banner (1400x560)",
    metadata: {},
    session_id: null,
    duration_ms: 12000,
  },
];

const DEMO_TASKS: Task[] = [
  {
    id: 1,
    created_at: "",
    updated_at: "",
    title: "Review 3 extensions from queue",
    description: null,
    column: "doing",
    priority: "high",
    due_date: null,
    assignee: ["rex"],
    source_agent: "tomas",
    project: "review_exchange",
    deliverables: null,
    position: 0,
    started_at: null,
    completed_at: null,
    metadata: {},
  },
  {
    id: 2,
    created_at: "",
    updated_at: "",
    title: "Scan competitor pricing changes",
    description: null,
    column: "todo",
    priority: "medium",
    due_date: null,
    assignee: ["scout"],
    source_agent: "rex",
    project: "general",
    deliverables: null,
    position: 0,
    started_at: null,
    completed_at: null,
    metadata: {},
  },
  {
    id: 3,
    created_at: "",
    updated_at: "",
    title: "Draft LinkedIn post",
    description: null,
    column: "todo",
    priority: "medium",
    due_date: null,
    assignee: ["echo"],
    source_agent: "rex",
    project: "marketing",
    deliverables: null,
    position: 0,
    started_at: null,
    completed_at: null,
    metadata: {},
  },
  {
    id: 4,
    created_at: "",
    updated_at: "",
    title: "Create promo screenshot",
    description: null,
    column: "needs_input",
    priority: "low",
    due_date: null,
    assignee: ["pixel"],
    source_agent: "tomas",
    project: "marketing",
    deliverables: null,
    position: 0,
    started_at: null,
    completed_at: null,
    metadata: {},
  },
  {
    id: 5,
    created_at: "",
    updated_at: "",
    title: "Set up Discord bots",
    description: null,
    column: "todo",
    priority: "high",
    due_date: null,
    assignee: ["nav"],
    source_agent: "tomas",
    project: "general",
    deliverables: null,
    position: 0,
    started_at: null,
    completed_at: null,
    metadata: {},
  },
];

export default function DashboardPage() {
  const [logs, setLogs] = useState<AgentLog[]>(DEMO_LOGS);
  const [tasks, setTasks] = useState<Task[]>(DEMO_TASKS);
  const [isDemo, setIsDemo] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const { data: logData } = await supabase
          .from("agent_logs")
          .select("*")
          .order("created_at", { ascending: false })
          .limit(20);
        const { data: taskData } = await supabase
          .from("tasks")
          .select("*")
          .order("created_at", { ascending: false });
        if (logData && logData.length > 0) {
          setLogs(logData);
          setIsDemo(false);
        }
        if (taskData && taskData.length > 0) {
          setTasks(taskData);
          setIsDemo(false);
        }
      } catch {
        /* Supabase not connected — use demo data */
      }
    }
    fetchData();
  }, []);

  const activeTasks = tasks.filter((t) => t.column === "doing").length;
  const todoTasks = tasks.filter((t) => t.column === "todo").length;
  const totalTokens = logs.reduce((sum, l) => sum + (l.tokens_used || 0), 0);

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Dashboard</h1>
          <p className="text-sm text-[var(--muted)]">
            {isDemo
              ? "Demo mode — connect Supabase to see live data"
              : "Live data from Supabase"}
          </p>
        </div>
        {isDemo && (
          <span className="px-3 py-1 text-xs rounded-full bg-[#eab308]/20 text-[#eab308]">
            Demo Mode
          </span>
        )}
      </div>

      <div className="grid grid-cols-4 gap-4">
        <MetricCard label="Active Tasks" value={activeTasks} icon="🔥" />
        <MetricCard label="Queued Tasks" value={todoTasks} icon="📋" />
        <MetricCard
          label="Tokens Today"
          value={totalTokens.toLocaleString()}
          icon="🪙"
        />
        <MetricCard label="Agents Online" value={AGENTS.length} icon="🤖" />
      </div>

      <div className="grid grid-cols-6 gap-3">
        {AGENTS.map((agent) => {
          const agentLogs = logs.filter((l) => l.agent_id === agent.id);
          const lastLog = agentLogs[0];
          const hasError = agentLogs.some((l) => l.status === "error");
          return (
            <div
              key={agent.id}
              className="bg-[var(--card)] border border-[var(--border)] rounded-xl p-4"
            >
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xl">{agent.emoji}</span>
                <span className="font-medium text-sm">{agent.name}</span>
                <StatusDot
                  status={hasError ? "error" : lastLog ? "active" : "idle"}
                />
              </div>
              <p className="text-xs text-[var(--muted)] truncate">
                {agent.role}
              </p>
              {lastLog && (
                <p className="text-xs text-[var(--muted)] mt-1">
                  {timeAgo(lastLog.created_at)}
                </p>
              )}
            </div>
          );
        })}
      </div>

      <div className="bg-[var(--card)] border border-[var(--border)] rounded-xl">
        <div className="p-4 border-b border-[var(--border)]">
          <h2 className="font-semibold">Recent Activity</h2>
        </div>
        <div className="divide-y divide-[var(--border)]">
          {logs.map((log) => {
            const agent = getAgent(log.agent_id);
            return (
              <div key={log.id} className="px-4 py-3 flex items-center gap-4">
                <span className="text-lg">{agent?.emoji || "❓"}</span>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-sm">
                      {log.agent_name}
                    </span>
                    <span className="text-xs text-[var(--muted)]">
                      {log.action_type}
                    </span>
                    <StatusDot
                      status={
                        log.status === "ok"
                          ? "active"
                          : log.status === "error"
                            ? "error"
                            : "pending"
                      }
                    />
                  </div>
                  <p className="text-sm text-[var(--muted)] truncate">
                    {log.description}
                  </p>
                </div>
                <div className="text-right shrink-0">
                  <div className="text-xs text-[var(--muted)]">
                    {timeAgo(log.created_at)}
                  </div>
                  {log.tokens_used ? (
                    <div className="text-xs text-[var(--muted)]">
                      {log.tokens_used.toLocaleString()} tokens
                    </div>
                  ) : null}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
