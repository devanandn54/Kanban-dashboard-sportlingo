import { useDroppable } from '@dnd-kit/core'
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable'
import type { Column, Task, TeamMember } from '@/types'
import { TaskCard } from './TaskCard'
import { Plus } from 'lucide-react'

interface Props {
  column:      Column
  tasks:       Task[]
  loading:     boolean
  teamMembers: TeamMember[]
  onCardClick: (t: Task) => void
  onEdit:      (t: Task) => void
  onDelete:    (id: string) => void
  onAddTask:   () => void
}

export function KanbanColumn({ column, tasks, loading, teamMembers, onCardClick, onEdit, onDelete, onAddTask }: Props) {
  const { setNodeRef, isOver } = useDroppable({ id: column.id })

  return (
    <div style={{ width: 288, flexShrink: 0, display: 'flex', flexDirection: 'column' }}>
      {/* Column header */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: '0.6rem',
        padding: '0.75rem 1rem',
        background: 'var(--bg3)', border: '1px solid var(--border)',
        borderBottom: 'none', borderRadius: 'var(--radius) var(--radius) 0 0',
      }}>
        <div style={{ width: 8, height: 8, borderRadius: '50%', background: column.color, flexShrink: 0 }} />
        <span style={{ fontSize: '0.78rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em', color: column.color, flex: 1 }}>
          {column.label}
        </span>
        <span style={{
          fontSize: '0.75rem', color: 'var(--text3)', background: 'var(--bg4)',
          borderRadius: 20, padding: '0.1rem 0.5rem', fontWeight: 500,
        }}>
          {tasks.length}
        </span>
      </div>

      {/* Drop zone */}
      <div ref={setNodeRef} style={{
        background: isOver ? 'var(--bg3)' : 'var(--bg2)',
        border: `1px solid ${isOver ? 'var(--accent)' : 'var(--border)'}`,
        borderTop: 'none',
        borderRadius: '0 0 var(--radius) var(--radius)',
        padding: '0.75rem',
        minHeight: 480,
        display: 'flex',
        flexDirection: 'column',
        gap: '0.6rem',
        transition: 'background 0.15s, border-color 0.15s',
      }}>
        {loading ? (
          // Skeleton cards
          [72, 96, 60].map((h, i) => (
            <div key={i} style={{
              height: h, borderRadius: 'var(--radius-sm)',
              background: 'linear-gradient(90deg, var(--bg3) 25%, var(--bg4) 50%, var(--bg3) 75%)',
              backgroundSize: '200% 100%',
              animation: 'shimmer 1.2s infinite',
            }} />
          ))
        ) : tasks.length === 0 ? (
          <div style={{ padding: '2rem 1rem', textAlign: 'center', color: 'var(--text3)', fontSize: '0.82rem', lineHeight: 1.6 }}>
            <div style={{ fontSize: '1.25rem', marginBottom: '0.4rem', opacity: 0.4 }}>○</div>
            No tasks here.<br />Drop one or create new.
          </div>
        ) : (
          <SortableContext items={tasks.map(t => t.id)} strategy={verticalListSortingStrategy}>
            {tasks.map(task => (
              <TaskCard
                key={task.id}
                task={task}
                teamMembers={teamMembers}
                onClick={() => onCardClick(task)}
                onEdit={() => onEdit(task)}
                onDelete={() => onDelete(task.id)}
              />
            ))}
          </SortableContext>
        )}

        <button onClick={onAddTask} style={{
          background: 'transparent', border: '1px dashed var(--border2)',
          borderRadius: 'var(--radius-sm)', padding: '0.55rem 0.75rem',
          color: 'var(--text3)', fontSize: '0.8rem', cursor: 'pointer',
          width: '100%', display: 'flex', alignItems: 'center', gap: '0.4rem',
          fontFamily: 'var(--font-sans)', marginTop: 'auto',
          transition: 'all 0.15s',
        }}
          onMouseOver={e => { (e.currentTarget as HTMLButtonElement).style.borderColor = 'var(--accent)'; (e.currentTarget as HTMLButtonElement).style.color = 'var(--accent2)'; }}
          onMouseOut={e => { (e.currentTarget as HTMLButtonElement).style.borderColor = 'var(--border2)'; (e.currentTarget as HTMLButtonElement).style.color = 'var(--text3)'; }}
        >
          <Plus size={13} /> Add task
        </button>
      </div>
    </div>
  )
}
