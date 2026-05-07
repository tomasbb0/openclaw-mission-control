"use client";

const CRON_JOBS = [
  {
    label: "Task Polling",
    schedule: "*/5 * * * *",
    description: "Poll Supabase for new tasks (zero AI tokens)",
    lastRun: "2 min ago",
    nextRun: "3 min",
    status: "active" as const,
  },
  {
    label: "Morning Brief",
    schedule: "0 8 * * *",
    description: "Daily status + review queue summary",
    lastRun: "2h ago",
    nextRun: "8:00 AM tomorrow",
    status: "active" as const,
  },
  {
    label: "EOD Report",
    schedule: "0 17 * * *",
    description: "End of day summary — work, pending, lessons",
    lastRun: "yesterday 5 PM",
    nextRun: "5:00 PM today",
    status: "active" as const,
  },
  {
    label: "Competitive Intel",
    schedule: "0 */3 * * *",
    description: "Scout scans competitor extensions",
    lastRun: "1h ago",
    nextRun: "2h",
    status: "active" as const,
  },
  {
    label: "Memory Backup",
    schedule: "0 */6 * * *",
    description: "Backup ~/.openclaw/ workspace (keeps 20)",
    lastRun: "4h ago",
    nextRun: "2h",
    status: "active" as const,
  },
];

const INTEGRATIONS = [
  { name: "OpenClaw", status: "active" as const, detail: "localhost:18789" },
  {
    name: "Supabase",
    status: "pending" as const,
    detail: "Awaiting credentials",
  },
  {
    name: "Ollama",
    status: "active" as const,
    detail: "llama3.2:1b @ localhost:11434",
  },
  {
    name: "Playwright MCP",
    status: "active" as const,
    detail: "@playwright/mcp installed",
  },
  {
    name: "Discord",
    status: "pending" as const,
    detail: "Awaiting bot tokens",
  },
  { name: "Telegram", status: "pending" as const, detail: "Awaiting setup" },
  {
    name: "Extension Booster",
    status: "idle" as const,
    detail: "app.extensionbooster.com",
  },
];

const statusColors = {
  active: "bg-[#22c55e]",
  pending: "bg-[#eab308]",
  error: "bg-[#ef4444]",
  idle: "bg-[#525252]",
};

export default function AutomationsPage() {
  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Automations</h1>
        <p className="text-sm text-[var(--muted)]">
          Cron jobs, integrations, and background processes
        </p>
      </div>

      {/* Cron Jobs */}
      <div className="bg-[var(--card)] border border-[var(--border)] rounded-xl overflow-hidden">
        <div className="p-4 border-b border-[var(--border)]">
          <h2 className="font-semibold">Cron Jobs</h2>
        </div>
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-[var(--border)] text-left text-[var(--muted)]">
              <th className="p-3 font-medium">Status</th>
              <th className="p-3 font-medium">Job</th>
              <th className="p-3 font-medium">Schedule</th>
              <th className="p-3 font-medium">Description</th>
              <th className="p-3 font-medium">Last Run</th>
              <th className="p-3 font-medium">Next Run</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--border)]">
            {CRON_JOBS.map((job) => (
              <tr
                key={job.label}
                className="hover:bg-[var(--card-hover)] transition-colors"
              >
                <td className="p-3">
                  <span
                    className={`inline-block w-2.5 h-2.5 rounded-full ${statusColors[job.status]}`}
                  />
                </td>
                <td className="p-3 font-medium">{job.label}</td>
                <td className="p-3 font-mono text-xs text-[var(--muted)]">
                  {job.schedule}
                </td>
                <td className="p-3 text-[var(--muted)]">{job.description}</td>
                <td className="p-3 text-xs text-[var(--muted)]">
                  {job.lastRun}
                </td>
                <td className="p-3 text-xs text-[var(--muted)]">
                  {job.nextRun}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Integrations */}
      <div className="bg-[var(--card)] border border-[var(--border)] rounded-xl overflow-hidden">
        <div className="p-4 border-b border-[var(--border)]">
          <h2 className="font-semibold">Integrations</h2>
        </div>
        <div className="divide-y divide-[var(--border)]">
          {INTEGRATIONS.map((int) => (
            <div key={int.name} className="px-4 py-3 flex items-center gap-4">
              <span
                className={`w-2.5 h-2.5 rounded-full shrink-0 ${statusColors[int.status]}`}
              />
              <div className="flex-1">
                <span className="font-medium text-sm">{int.name}</span>
                <span className="text-xs text-[var(--muted)] ml-3">
                  {int.detail}
                </span>
              </div>
              <span className="text-xs text-[var(--muted)] capitalize">
                {int.status}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Reference */}
      <div className="bg-[var(--card)] border border-[var(--border)] rounded-xl p-6">
        <h2 className="font-semibold mb-3">Quick Commands</h2>
        <div className="grid grid-cols-2 gap-3 text-sm">
          <div>
            <p className="text-[var(--muted)] mb-1">View cron jobs</p>
            <code className="bg-[var(--background)] px-2 py-1 rounded text-xs font-mono">
              crontab -l
            </code>
          </div>
          <div>
            <p className="text-[var(--muted)] mb-1">Check Ollama status</p>
            <code className="bg-[var(--background)] px-2 py-1 rounded text-xs font-mono">
              ollama list
            </code>
          </div>
          <div>
            <p className="text-[var(--muted)] mb-1">View backup logs</p>
            <code className="bg-[var(--background)] px-2 py-1 rounded text-xs font-mono">
              tail ~/backups/memory-backup.log
            </code>
          </div>
          <div>
            <p className="text-[var(--muted)] mb-1">Run security check</p>
            <code className="bg-[var(--background)] px-2 py-1 rounded text-xs font-mono">
              ./scripts/security-hardening.sh
            </code>
          </div>
        </div>
      </div>
    </div>
  );
}
