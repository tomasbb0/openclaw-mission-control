"use client";

import { useEffect, useState } from "react";
import { supabase, AgentLog, AGENTS, getAgent } from "../../lib/supabase";
import { StatusDot } from "../components/ui";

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
    created_at: new Date(Date.now() - 60000).toISOString(),
    agent_id: "rex",
    agent_name: "Rex",
    action_type: "heartbeat",
    status: "ok",
    model_used: "ollama/llama3",
    tokens_used: 0,
    description: "Heartbeat check — all systems nominal",
    metadata: {},
    session_id: "s1",
    duration_ms: 200,
  },
  {
    id: 2,
    created_at: new Date(Date.now() - 120000).toISOString(),
    agent_id: "rex",
    agent_name: "Rex",
    action_type: "review_draft",
    status: "ok",
    model_used: "gemini-2.5-flash",
    tokens_used: 1200,
    description: "Drafted review for TabTimer extension (4/5 stars)",
    metadata: {},
    session_id: "s1",
    duration_ms: 3400,
  },
  {
    id: 3,
    created_at: new Date(Date.now() - 240000).toISOString(),
    agent_id: "scout",
    agent_name: "Scout",
    action_type: "competitor_scan",
    status: "ok",
    model_used: "gemini-2.5-flash",
    tokens_used: 890,
    description: "Scanned 12 competitor extensions — 2 new entries found",
    metadata: {},
    session_id: "s2",
    duration_ms: 8200,
  },
  {
    id: 4,
    created_at: new Date(Date.now() - 400000).toISOString(),
    agent_id: "echo",
    agent_name: "Echo",
    action_type: "content_created",
    status: "ok",
    model_used: "gemini-2.5-flash",
    tokens_used: 2100,
    description: "LinkedIn post: 5 tips for Chrome extensions",
    metadata: {},
    session_id: "s3",
    duration_ms: 5600,
  },
  {
    id: 5,
    created_at: new Date(Date.now() - 600000).toISOString(),
    agent_id: "shield",
    agent_name: "Shield",
    action_type: "alert",
    status: "pending",
    model_used: "ollama/llama3",
    tokens_used: 0,
    description: "Rating dropped to 4.3 stars — monitoring for further changes",
    metadata: {},
    session_id: "s4",
    duration_ms: 1200,
  },
  {
    id: 6,
    created_at: new Date(Date.now() - 900000).toISOString(),
    agent_id: "nav",
    agent_name: "Nav",
    action_type: "task_start",
    status: "ok",
    model_used: "gemini-2.5-flash",
    tokens_used: 200,
    description: "Starting: Create Supabase project",
    metadata: {},
    session_id: "s5",
    duration_ms: 500,
  },
  {
    id: 7,
    created_at: new Date(Date.now() - 1200000).toISOString(),
    agent_id: "nav",
    agent_name: "Nav",
    action_type: "task_complete",
    status: "ok",
    model_used: "gemini-2.5-flash",
    tokens_used: 450,
    description: "Completed: Supabase project created, credentials saved",
    metadata: {},
    session_id: "s5",
    duration_ms: 45000,
  },
  {
    id: 8,
    created_at: new Date(Date.now() - 1800000).toISOString(),
    agent_id: "pixel",
    agent_name: "Pixel",
    action_type: "task_complete",
    status: "ok",
    model_used: "gemini-2.5-flash",
    tokens_used: 1800,
    description: "Created Chrome Web Store banner (1400x560)",
    metadata: {},
    session_id: "s6",
    duration_ms: 12000,
  },
  {
    id: 9,
    created_at: new Date(Date.now() - 3600000).toISOString(),
    agent_id: "rex",
    agent_name: "Rex",
    action_type: "review_submit",
    status: "ok",
    model_used: "gemini-2.5-flash",
    tokens_used: 300,
    description: "Submitted review for QuickTabs Pro (5/5 stars)",
    metadata: {},
    session_id: "s7",
    duration_ms: 2000,
  },
  {
    id: 10,
    created_at: new Date(Date.now() - 7200000).toISOString(),
    agent_id: "scout",
    agent_name: "Scout",
    action_type: "competitor_scan",
    status: "error",
    model_used: "gemini-2.5-flash",
    tokens_used: 150,
    description: "Failed: Chrome Web Store rate limited (429)",
    metadata: {},
    session_id: "s8",
    duration_ms: 500,
  },
];

export default function ActivityPage() {
  const [logs, setLogs] = useState<AgentLog[]>(DEMO_LOGS);
  const [isDemo, setIsDemo] = useState(true);
  const [filterAgent, setFilterAgent] = useState<string>("all");
  const [filterStatus, setFilterStatus] = useState<string>("all");

  useEffect(() => {
    async function fetchLogs() {
      try {
        const { data } = await supabase
          .from("agent_logs")
          .select("*")
          .order("created_at", { ascending: false })
          .limit(100);
        if (data && data.length > 0) {
          setLogs(data);
          setIsDemo(false);
        }
      } catch {
        /* demo */
      }
    }
    fetchLogs();
    const interval = setInterval(fetchLogs, 30000); // auto-refresh 30s
    return () => clearInterval(interval);
  }, []);

  const filtered = logs
    .filter((l) => filterAgent === "all" || l.agent_id === filterAgent)
    .filter((l) => filterStatus === "all" || l.status === filterStatus);

  const totalTokens = filtered.reduce(
    (sum, l) => sum + (l.tokens_used || 0),
    0,
  );
  const errorCount = filtered.filter((l) => l.status === "error").length;

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">AI Activity Log</h1>
          <p className="text-sm text-[var(--muted)]">
            {isDemo ? "Demo data" : "Live — auto-refreshes every 30s"} ·{" "}
            {filtered.length} entries · {totalTokens.toLocaleString()} tokens ·{" "}
            {errorCount} errors
          </p>
        </div>
        <div className="flex items-center gap-2">
          <select
            value={filterAgent}
            onChange={(e) => setFilterAgent(e.target.value)}
            className="bg-[var(--card)] border border-[var(--border)] rounded-lg px-3 py-1.5 text-sm"
          >
            <option value="all">All Agents</option>
            {AGENTS.map((a) => (
              <option key={a.id} value={a.id}>
                {a.emoji} {a.name}
              </option>
            ))}
          </select>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="bg-[var(--card)] border border-[var(--border)] rounded-lg px-3 py-1.5 text-sm"
          >
            <option value="all">All Status</option>
            <option value="ok">OK</option>
            <option value="error">Error</option>
            <option value="pending">Pending</option>
          </select>
        </div>
      </div>

      <div className="bg-[var(--card)] border border-[var(--border)] rounded-xl overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-[var(--border)] text-left text-[var(--muted)]">
              <th className="p-3 font-medium">Time</th>
              <th className="p-3 font-medium">Agent</th>
              <th className="p-3 font-medium">Action</th>
              <th className="p-3 font-medium">Status</th>
              <th className="p-3 font-medium">Description</th>
              <th className="p-3 font-medium text-right">Model</th>
              <th className="p-3 font-medium text-right">Tokens</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--border)]">
            {filtered.map((log) => {
              const agent = getAgent(log.agent_id);
              return (
                <tr
                  key={log.id}
                  className="hover:bg-[var(--card-hover)] transition-colors"
                >
                  <td className="p-3 text-xs text-[var(--muted)] whitespace-nowrap">
                    {timeAgo(log.created_at)}
                  </td>
                  <td className="p-3">
                    <span className="inline-flex items-center gap-1">
                      {agent?.emoji}{" "}
                      <span className="font-medium">{log.agent_name}</span>
                    </span>
                  </td>
                  <td className="p-3 font-mono text-xs">{log.action_type}</td>
                  <td className="p-3">
                    <div className="flex items-center gap-1.5">
                      <StatusDot
                        status={
                          log.status === "ok"
                            ? "active"
                            : log.status === "error"
                              ? "error"
                              : "pending"
                        }
                      />
                      <span className="text-xs">{log.status}</span>
                    </div>
                  </td>
                  <td className="p-3 max-w-xs truncate">{log.description}</td>
                  <td className="p-3 text-right font-mono text-xs text-[var(--muted)]">
                    {log.model_used || "—"}
                  </td>
                  <td className="p-3 text-right font-mono text-xs">
                    {log.tokens_used?.toLocaleString() || "0"}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
