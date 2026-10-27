import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "https://placeholder.supabase.co";
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "placeholder-key";

export const supabase = createClient(supabaseUrl, supabaseKey);

// Type definitions matching our Supabase schema
export interface AgentLog {
  id: number;
  created_at: string;
  agent_id: string;
  agent_name: string;
  action_type: string;
  status: string;
  model_used: string | null;
  tokens_used: number | null;
  description: string | null;
  metadata: Record<string, unknown>;
  session_id: string | null;
  duration_ms: number | null;
}

export interface Task {
  id: number;
  created_at: string;
  updated_at: string;
  title: string;
  description: string | null;
  column: "todo" | "doing" | "needs_input" | "done" | "cancelled";
  priority: "urgent" | "high" | "medium" | "low";
  due_date: string | null;
  assignee: string[];
  source_agent: string | null;
  project: string;
  deliverables: string[] | null;
  position: number;
  started_at: string | null;
  completed_at: string | null;
  metadata: Record<string, unknown>;
}

export interface Review {
  id: number;
  created_at: string;
  extension_name: string;
  extension_url: string | null;
  developer: string | null;
  rating: number | null;
  review_text: string | null;
  status: string;
  rejection_reason: string | null;
  submitted_at: string | null;
  session_id: string | null;
}

export interface DailyMetric {
  day: string;
  agent_id: string;
  total_actions: number;
  successful: number;
  errors: number;
  total_tokens: number | null;
  avg_duration_ms: number | null;
}

// Agent definitions — The BytArc Labs full org
export const HOLDING_AGENTS = [
  {
    id: "sage",
    name: "Sage",
    emoji: "📋",
    role: "Secretary",
    color: "#a78bfa",
    level: "holding" as const,
  },
  {
    id: "atlas",
    name: "Atlas",
    emoji: "🏛️",
    role: "COO",
    color: "#64748b",
    level: "holding" as const,
  },
  {
    id: "oracle",
    name: "Oracle",
    emoji: "🧠",
    role: "VP Strategy / Mentor",
    color: "#c084fc",
    level: "holding" as const,
  },
  {
    id: "iris",
    name: "Iris",
    emoji: "👁️",
    role: "Browser Contextualizer",
    color: "#2dd4bf",
    level: "holding" as const,
  },
  {
    id: "hera",
    name: "Hera",
    emoji: "👩‍💼",
    role: "HR",
    color: "#fb7185",
    level: "holding" as const,
  },
  {
    id: "sentinel",
    name: "Sentinel",
    emoji: "🔧",
    role: "Tech Ops / SRE",
    color: "#f97316",
    level: "holding" as const,
  },
  {
    id: "sandra",
    name: "Sandra",
    emoji: "💁‍♀️",
    role: "Personal Secretary (WhatsApp + Voice)",
    color: "#ec4899",
    level: "holding" as const,
  },
  {
    id: "bruno",
    name: "Bruno",
    emoji: "🕵️",
    role: "Research & Job Discovery",
    color: "#0ea5e9",
    level: "holding" as const,
  },
  {
    id: "mateus",
    name: "Mateus",
    emoji: "🖥️",
    role: "Mac Agent",
    color: "#84cc16",
    level: "holding" as const,
  },
] as const;

export const SUBSIDIARY_AGENTS = [
  {
    id: "rex",
    name: "Rex",
    emoji: "⭐",
    role: "CEO, JobPilot AI",
    color: "#f59e0b",
    level: "subsidiary" as const,
  },
  {
    id: "prism",
    name: "Prism",
    emoji: "💎",
    role: "VP Strategy",
    color: "#818cf8",
    level: "subsidiary" as const,
  },
  {
    id: "kit",
    name: "Kit",
    emoji: "📝",
    role: "Review Exchange Intern",
    color: "#fbbf24",
    level: "subsidiary" as const,
  },
  {
    id: "scout",
    name: "Scout",
    emoji: "🔍",
    role: "Intelligence",
    color: "#3b82f6",
    level: "subsidiary" as const,
  },
  {
    id: "echo",
    name: "Echo",
    emoji: "📢",
    role: "Marketing & Growth",
    color: "#10b981",
    level: "subsidiary" as const,
  },
] as const;

// Combined list for backward compatibility
export const AGENTS = [...HOLDING_AGENTS, ...SUBSIDIARY_AGENTS] as const;

export function getAgent(id: string) {
  return AGENTS.find((a) => a.id === id);
}
