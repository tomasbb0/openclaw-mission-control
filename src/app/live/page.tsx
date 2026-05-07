"use client";

import { useEffect, useState } from "react";
import { StatusDot } from "../components/ui";

interface Call {
  streamSid: string;
  caller: string;
  duration_s: number;
}

interface BriefingItem {
  score: number;
  type: string;
  title: string;
  company: string | null;
  source: string;
}

interface AgentsStatus {
  timestamp: string;
  sandra: {
    status: string;
    uptime_s: number;
    activeCalls: number;
    calls: Call[];
    contacts: number;
    pid: number;
  };
  bruno: {
    status: string;
    ok?: boolean;
    port?: number;
    error?: string;
    briefing: {
      generated_at: string;
      items: number;
      degraded: boolean;
      top: BriefingItem[];
    } | null;
    codex: { count: number } | null;
  };
}

const STATUS_URL = "https://sandra.burnaylabs.pt/agents/status";

function formatUptime(s: number): string {
  if (s < 60) return `${s}s`;
  if (s < 3600) return `${Math.floor(s / 60)}m`;
  if (s < 86400) return `${Math.floor(s / 3600)}h ${Math.floor((s % 3600) / 60)}m`;
  return `${Math.floor(s / 86400)}d`;
}

function formatAgo(iso: string): string {
  const ms = Date.now() - new Date(iso).getTime();
  const m = Math.floor(ms / 60000);
  if (m < 1) return "just now";
  if (m < 60) return `${m}m ago`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h}h ago`;
  return `${Math.floor(h / 24)}d ago`;
}

export default function LivePage() {
  const [data, setData] = useState<AgentsStatus | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [lastFetch, setLastFetch] = useState<Date | null>(null);

  useEffect(() => {
    let cancelled = false;
    const fetchStatus = async () => {
      try {
        const r = await fetch(STATUS_URL, { cache: "no-store" });
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        const json = await r.json();
        if (!cancelled) {
          setData(json);
          setError(null);
          setLastFetch(new Date());
        }
      } catch (e) {
        if (!cancelled) setError(e instanceof Error ? e.message : "fetch failed");
      }
    };
    fetchStatus();
    const id = setInterval(fetchStatus, 5000);
    return () => {
      cancelled = true;
      clearInterval(id);
    };
  }, []);

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="flex items-baseline justify-between">
        <div>
          <h1 className="text-2xl font-bold">Sandra + Bruno — Live</h1>
          <p className="text-sm text-[var(--muted)]">
            Polling sandra.burnaylabs.pt every 5s
          </p>
        </div>
        {lastFetch && (
          <span className="text-xs text-[var(--muted)]">
            Last sync: {lastFetch.toLocaleTimeString()}
          </span>
        )}
      </div>

      {error && (
        <div className="bg-[var(--card)] border border-[#ef4444] rounded-xl p-4">
          <p className="text-sm text-[#ef4444]">⚠️ {error}</p>
        </div>
      )}

      {!data && !error && (
        <div className="bg-[var(--card)] border border-[var(--border)] rounded-xl p-8 text-center">
          <p className="text-sm text-[var(--muted)]">Loading…</p>
        </div>
      )}

      {data && (
        <div className="grid md:grid-cols-2 gap-6">
          {/* Sandra */}
          <div className="bg-[var(--card)] border border-[var(--border)] rounded-xl p-5 space-y-3">
            <div className="flex items-center gap-2">
              <span className="text-2xl">💁‍♀️</span>
              <h2 className="text-lg font-bold">Sandra</h2>
              <StatusDot
                status={data.sandra.status === "online" ? "active" : "error"}
                size="md"
              />
            </div>
            <div className="grid grid-cols-3 gap-3 text-center text-sm">
              <div>
                <p className="text-[var(--muted)] text-xs">Uptime</p>
                <p className="font-bold">{formatUptime(data.sandra.uptime_s)}</p>
              </div>
              <div>
                <p className="text-[var(--muted)] text-xs">Active calls</p>
                <p className="font-bold">{data.sandra.activeCalls}</p>
              </div>
              <div>
                <p className="text-[var(--muted)] text-xs">PID</p>
                <p className="font-mono text-xs">{data.sandra.pid}</p>
              </div>
            </div>

            {data.sandra.calls.length > 0 && (
              <div className="pt-3 border-t border-[var(--border)]">
                <p className="text-xs text-[var(--muted)] mb-2">📞 Active calls</p>
                {data.sandra.calls.map((c) => (
                  <div
                    key={c.streamSid}
                    className="bg-[var(--background)] rounded p-2 text-sm flex justify-between items-center"
                  >
                    <span className="font-mono">{c.caller}</span>
                    <span className="text-[var(--muted)] text-xs">
                      {c.duration_s}s
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Bruno */}
          <div className="bg-[var(--card)] border border-[var(--border)] rounded-xl p-5 space-y-3">
            <div className="flex items-center gap-2">
              <span className="text-2xl">🕵️</span>
              <h2 className="text-lg font-bold">Bruno</h2>
              <StatusDot
                status={data.bruno.status === "online" ? "active" : "error"}
                size="md"
              />
            </div>
            <div className="grid grid-cols-2 gap-3 text-center text-sm">
              <div>
                <p className="text-[var(--muted)] text-xs">Codex finds</p>
                <p className="font-bold">{data.bruno.codex?.count ?? "—"}</p>
              </div>
              <div>
                <p className="text-[var(--muted)] text-xs">Last briefing</p>
                <p className="font-bold text-xs">
                  {data.bruno.briefing
                    ? formatAgo(data.bruno.briefing.generated_at)
                    : "—"}
                </p>
              </div>
            </div>

            {data.bruno.briefing && data.bruno.briefing.top.length > 0 && (
              <div className="pt-3 border-t border-[var(--border)] space-y-2">
                <p className="text-xs text-[var(--muted)]">
                  Top {data.bruno.briefing.top.length} of{" "}
                  {data.bruno.briefing.items}
                </p>
                {data.bruno.briefing.top.map((it, idx) => (
                  <div
                    key={idx}
                    className="bg-[var(--background)] rounded p-2 text-xs"
                  >
                    <div className="flex justify-between gap-2 items-baseline">
                      <span className="font-bold">{it.title}</span>
                      <span className="text-[#22c55e] font-mono">
                        {it.score}
                      </span>
                    </div>
                    <p className="text-[var(--muted)] mt-1">
                      {it.company ?? "—"} · {it.type} ·{" "}
                      {it.source === "codex-deep-research" ? "🔬 codex" : "discovery"}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {data.bruno.error && (
              <p className="text-xs text-[#ef4444]">{data.bruno.error}</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
