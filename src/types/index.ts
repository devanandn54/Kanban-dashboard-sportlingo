export type Priority = 'low' | 'normal' | 'high'
export type Status = 'todo' | 'in_progress' | 'in_review' | 'done'

export interface Task {
  id: string
  title: string
  description: string | null
  status: Status
  priority: Priority
  due_date: string | null
  user_id: string
  assignees: string[]
  labels: string[]
  created_at: string
  updated_at: string
}

export interface Comment {
  id: string
  task_id: string
  user_id: string
  body: string
  created_at: string
}

export interface ActivityLog {
  id: string
  task_id: string
  user_id: string
  action: string
  from_value: string | null
  to_value: string | null
  created_at: string
}

export interface TeamMember {
  id: string
  user_id: string
  name: string
  color: string
  created_at: string
}

export interface Column {
  id: Status
  label: string
  color: string
}

export const COLUMNS: Column[] = [
  { id: 'todo',        label: 'To Do',       color: '#3b82f6' },
  { id: 'in_progress', label: 'In Progress',  color: '#f59e0b' },
  { id: 'in_review',   label: 'In Review',    color: '#8b5cf6' },
  { id: 'done',        label: 'Done',         color: '#10b981' },
]

export const DEFAULT_LABELS = [
  { name: 'Bug',     bg: 'rgba(239,68,68,0.12)',    color: '#f87171' },
  { name: 'Feature', bg: 'rgba(59,130,246,0.12)',   color: '#93c5fd' },
  { name: 'Design',  bg: 'rgba(139,92,246,0.12)',   color: '#c4b5fd' },
  { name: 'Backend', bg: 'rgba(245,158,11,0.12)',   color: '#fcd34d' },
  { name: 'Docs',    bg: 'rgba(16,185,129,0.12)',   color: '#6ee7b7' },
]

export const MEMBER_COLORS = ['a', 'b', 'c', 'd', 'e'] as const
