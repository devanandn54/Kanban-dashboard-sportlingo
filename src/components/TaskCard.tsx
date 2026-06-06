import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { Pencil, Trash2 } from 'lucide-react'
import type { Task, TeamMember } from '@/types'
import { DEFAULT_LABELS } from '@/types'
import { getDueStatus, initials } from '@/lib/utils'

interface Props {
  task:        Task
  teamMembers: TeamMember[]
  onClick:     () => void
  onEdit:      () => void
  onDelete:    () => void
  isDragging?: boolean
}

export function TaskCard({ task, teamMembers, onClick, onEdit, onDelete, isDragging }: Props) {
  const {
    attributes, listeners, setNodeRef,
    transform, transition, isDragging: isSortDragging,
  } = useSortable({ id: task.id })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  }

  const due = getDueStatus(task.due_date, task.status)
  const shortId = task.id.slice(0, 6).toUpperCase()

  const priorityDot: Record<string, string> = {
    high:   '#ef4444',
    normal: '#f59e0b',
    low:    '#55556a',
  }

  return (
    <div
      ref={setNodeRef}
      style={{
        ...style,
        background: 'var(--surface)',
        border: '1px solid var(--border)',
        borderRadius: 'var(--radius-sm)',
        padding: '0.85rem',
        cursor: isSortDragging ? 'grabbing' : 'grab',
        opacity: isSortDragging ? 0.4 : 1,
        transform: isDragging ? 'rotate(2deg)' : style.transform,
        boxShadow: isDragging ? '0 20px 40px rgba(0,0,0,0.5)' : undefined,
        userSelect: 'none',
        position: 'relative',
      }}
      onClick={onClick}
      {...attributes}
      {...listeners}
    >
      {/* Top row */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '0.5rem', marginBottom: '0.45rem' }}>
        <span style={{ fontSize: '0.88rem', fontWeight: 500, color: 'var(--text)', lineHeight: 1.4, flex: 1 }}>
          {task.title}
        </span>
        <div style={{
          width: 8, height: 8, borderRadius: '50%', flexShrink: 0, marginTop: 5,
          background: priorityDot[task.priority] ?? priorityDot.normal,
          boxShadow: task.priority === 'high' ? '0 0 6px rgba(239,68,68,0.5)' : undefined,
        }} title={task.priority + ' priority'} />
      </div>

      {/* Description */}
      {task.description && (
        <div style={{
          fontSize: '0.78rem', color: 'var(--text2)', marginBottom: '0.55rem',
          lineHeight: 1.5, display: '-webkit-box', WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical', overflow: 'hidden',
        }}>
          {task.description}
        </div>
      )}

      {/* Labels + Due */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', flexWrap: 'wrap', marginBottom: '0.55rem' }}>
        {(task.labels ?? []).map(l => {
          const def = DEFAULT_LABELS.find(x => x.name === l)
          return def ? (
            <span key={l} style={{
              fontSize: '0.68rem', padding: '0.12rem 0.45rem', borderRadius: 20,
              background: def.bg, color: def.color, fontWeight: 500,
            }}>{l}</span>
          ) : null
        })}
        {due && (
          <span style={{
            fontSize: '0.68rem', padding: '0.12rem 0.45rem', borderRadius: 20, fontWeight: 500,
            background: due.type === 'overdue' ? 'rgba(239,68,68,0.12)' : due.type === 'soon' ? 'rgba(245,158,11,0.12)' : 'rgba(16,185,129,0.08)',
            color: due.type === 'overdue' ? '#f87171' : due.type === 'soon' ? '#fbbf24' : '#6ee7b7',
          }}>
            {due.type === 'overdue' ? '⏰ ' : '📅 '}{due.label}
          </span>
        )}
      </div>

      {/* Footer */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '0.5rem', borderTop: '1px solid var(--border)' }}>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: 'var(--text3)' }}>#{shortId}</span>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          {/* Assignee avatars */}
          <div style={{ display: 'flex' }}>
            {(task.assignees ?? []).slice(0, 3).map(aid => {
              const m = teamMembers.find(x => x.id === aid)
              if (!m) return null
              return (
                <div key={aid} title={m.name} style={{
                  width: 20, height: 20, borderRadius: '50%',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '0.58rem', fontWeight: 600,
                  border: '1.5px solid var(--surface)',
                  marginLeft: -4, firstChild: 0,
                  background: `rgba(124,106,247,0.2)`, color: '#a78bfa',
                }}>
                  {initials(m.name)}
                </div>
              )
            })}
          </div>

          {/* Action buttons */}
          <div
            className="task-actions"
            onClick={e => e.stopPropagation()}
            style={{ display: 'flex', gap: '0.2rem', opacity: 0 }}
          >
            <button
              onClick={onEdit}
              style={{ background: 'var(--bg4)', border: 'none', borderRadius: 4, width: 20, height: 20, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: 'var(--text2)' }}
            >
              <Pencil size={11} />
            </button>
            <button
              onClick={onDelete}
              style={{ background: 'var(--bg4)', border: 'none', borderRadius: 4, width: 20, height: 20, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: 'var(--text2)' }}
            >
              <Trash2 size={11} />
            </button>
          </div>
        </div>
      </div>

      <style>{`
        .task-card-wrap:hover .task-actions { opacity: 1 !important; }
        div[data-task]:hover .task-actions { opacity: 1 !important; }
      `}</style>
    </div>
  )
}
