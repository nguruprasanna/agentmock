// ─── Core Domain Types ───────────────────────────────────────────────────────

export type AgentSource = 'svarm' | 'flowise' | 'embedded' | 'external-api';
export type AgentCategory = 'banking' | 'devops' | 'ai-workflows' | 'productivity';
export type ExecutionMode = 'manual' | 'scheduled' | 'event-driven';
export type ExecutionStatus = 'pending' | 'running' | 'completed' | 'failed' | 'cancelled';
export type OrgRole = 'admin' | 'user' | 'viewer';
export type AgentVisibility = 'public' | 'private' | 'org';
export type ApprovalStatus = 'pending' | 'approved' | 'rejected';

export interface Agent {
  id: string;
  name: string;
  slug: string;
  description: string;
  longDescription: string;
  category: AgentCategory;
  source: AgentSource;
  visibility: AgentVisibility;
  approvalStatus: ApprovalStatus;
  version: string;
  avatar: string;
  coverColor: string;
  problemSolved: string;
  inputFormat: string;
  outputFormat: string;
  tokenEstimate: { min: number; max: number };
  rating: number;
  reviewCount: number;
  usageCount: number;
  tags: string[];
  author: { name: string; orgId: string; verified: boolean };
  pricing: { model: 'free' | 'per-token' | 'flat'; pricePerRun?: number };
  capabilities: string[];
  llmRequirements?: { provider?: string; model?: string; minContext?: number };
  createdAt: string;
  updatedAt: string;
}

export interface Organization {
  id: string;
  name: string;
  slug: string;
  logo?: string;
  plan: 'free' | 'pro' | 'enterprise';
  tokenBalance: number;
  members: OrgMember[];
  settings: OrgSettings;
  createdAt: string;
}

export interface OrgMember {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  role: OrgRole;
  joinedAt: string;
}

export interface OrgSettings {
  defaultLlmProvider: string;
  defaultLlmModel: string;
  ssoEnabled: boolean;
  ssoProvider?: 'microsoft' | 'google';
}

export interface HiredAgent {
  id: string;
  agentId: string;
  agent: Agent;
  orgId: string;
  hiredBy: string;
  hiredAt: string;
  executionCount: number;
  lastExecutedAt?: string;
  config?: Record<string, unknown>;
}

export interface AgentExecution {
  id: string;
  agentId: string;
  agentName: string;
  orgId: string;
  triggeredBy: string;
  mode: ExecutionMode;
  status: ExecutionStatus;
  input: Record<string, unknown>;
  output?: Record<string, unknown>;
  tokensUsed: number;
  cost: number;
  startedAt: string;
  completedAt?: string;
  duration?: number; // ms
  logs?: ExecutionLog[];
}

export interface ExecutionLog {
  timestamp: string;
  level: 'info' | 'warn' | 'error' | 'debug';
  message: string;
}

export interface Workflow {
  id: string;
  name: string;
  description: string;
  orgId: string;
  createdBy: string;
  nodes: WorkflowNode[];
  edges: WorkflowEdge[];
  status: 'draft' | 'active' | 'paused';
  lastRunAt?: string;
  createdAt: string;
  updatedAt: string;
}

export interface WorkflowNode {
  id: string;
  type: 'agent' | 'trigger' | 'condition' | 'output';
  position: { x: number; y: number };
  data: {
    agentId?: string;
    agentName?: string;
    agentAvatar?: string;
    label: string;
    config?: Record<string, unknown>;
  };
}

export interface WorkflowEdge {
  id: string;
  source: string;
  target: string;
  label?: string;
  condition?: string;
}

export interface TokenUsage {
  date: string;
  agentId: string;
  agentName: string;
  tokensUsed: number;
  cost: number;
  executions: number;
}

export interface TokenPackage {
  id: string;
  name: string;
  tokens: number;
  price: number;
  discount: number;
  popular?: boolean;
}

export interface LlmProvider {
  id: string;
  name: string;
  provider: 'openai' | 'azure-openai' | 'local' | 'anthropic';
  models: LlmModel[];
  isDefault: boolean;
  apiKeyConfigured: boolean;
}

export interface LlmModel {
  id: string;
  name: string;
  contextWindow: number;
  costPer1kTokens: number;
}

// ─── Dashboard Stats ─────────────────────────────────────────────────────────

export interface DashboardStats {
  hiredAgents: number;
  availableAgents: number;
  activeWorkflows: number;
  tokenBalance: number;
  tokensUsedToday: number;
  recentExecutions: AgentExecution[];
  usageTrend: { date: string; tokens: number; cost: number }[];
  topAgents: { name: string; executions: number; tokens: number }[];
}
