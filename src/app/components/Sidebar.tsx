"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { href: "/", label: "Dashboard", icon: "📊" },
  { href: "/live", label: "Sandra+Bruno", icon: "📡" },
  { href: "/tasks", label: "Tasks Board", icon: "📋" },
  { href: "/agents", label: "AI Team", icon: "🤖" },
  { href: "/activity", label: "Activity Log", icon: "📜" },
  { href: "/health", label: "Agent Health", icon: "💚" },
  { href: "/automations", label: "Automations", icon: "⚡" },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 h-screen w-60 bg-[var(--card)] border-r border-[var(--border)] flex flex-col z-50">
      {/* Logo */}
      <div className="p-5 border-b border-[var(--border)]">
        <h1 className="text-lg font-bold tracking-tight">🎯 Mission Control</h1>
        <p className="text-xs text-[var(--muted)] mt-1">JobPilot AI</p>
      </div>

      {/* Nav */}
      <nav className="flex-1 py-4 px-3 space-y-1">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${
                isActive
                  ? "bg-[var(--accent)]/15 text-[var(--accent)] font-medium"
                  : "text-[var(--muted)] hover:text-[var(--foreground)] hover:bg-[var(--card-hover)]"
              }`}
            >
              <span className="text-base">{item.icon}</span>
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* Status */}
      <div className="p-4 border-t border-[var(--border)]">
        <div className="flex items-center gap-2 text-xs text-[var(--muted)]">
          <span className="w-2 h-2 rounded-full bg-[var(--green)] animate-pulse" />
          OpenClaw Running
        </div>
        <div className="flex items-center gap-2 text-xs text-[var(--muted)] mt-1">
          <span className="w-2 h-2 rounded-full bg-[var(--green)]" />6 Agents
          Active
        </div>
      </div>
    </aside>
  );
}
