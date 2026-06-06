import { formatDistanceToNow } from 'date-fns'

export function timeAgo(ts: string): string {
  return formatDistanceToNow(new Date(ts), { addSuffix: true })
}

export function getDueStatus(dueDate: string | null, status: string) {
  if (!dueDate || status === 'done') return null
  const today = new Date().toISOString().slice(0, 10)
  const diff = Math.ceil((new Date(dueDate).getTime() - new Date(today).getTime()) / 86_400_000)
  if (diff < 0)  return { type: 'overdue', label: `${Math.abs(diff)}d overdue` } as const
  if (diff <= 3) return { type: 'soon',    label: `${diff}d left` }            as const
  return           { type: 'ok',      label: dueDate }                         as const
}

export function formatStatus(s: string): string {
  return s.replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase())
}

export function escHtml(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

export function initials(name: string): string {
  return name.slice(0, 2).toUpperCase()
}
