import { useState, useEffect } from 'react'
import { X } from 'lucide-react'
import type { Task, TeamMember, Status, Priority } from '@/types'
import { DEFAULT_LABELS } from '@/types'

interface Props {
  task?:          Task | null
  defaultStatus?: Status
  teamMembers:    TeamMember[]
  userId:         string
  onSave:         (payload: Omit<Task, 'id' | 'created_at' | 'updated_at'>) => Promise<void>
  onClose:        () => void
}

export function TaskModal({ task, defaultStatus = 'todo', teamMembers, userId, onSave, onClose }: Props) {
  const [title,     setTitle]     = useState(task?.title ?? '')
  const [desc,      setDesc]      = useState(task?.description ?? '')
  const [status,    setStatus]    = useState<Status>(task?.status ?? defaultStatus)
  const [priority,  setPriority]  = useState<Priority>(task?.priority ?? 'normal')
  const [dueDate,   setDueDate]   = useState(task?.due_date ?? '')
  const [labels,    setLabels]    = useState<string[]>(task?.labels ?? [])
  const [assignees, setAssignees] = useState<string[]>(task?.assignees ?? [])
  const [saving,    setSaving]    = useState(false)

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [onClose])

  function toggleLabel(l: string) {
    setLabels(prev => prev.includes(l) ? prev.filter(x => x !== l) : [...prev, l])
  }

  function toggleAssignee(id: string) {
    setAssignees(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id])
  }

  async function handleSubmit() {
    if (!title.trim()) return
    setSaving(true)
    await onSave({
      title: title.trim(),
      description: desc.trim() || null,
      status, priority,
      due_date: dueDate || null,
      labels, assignees,
      user_id: userId,
    })
    setSaving(false)
  }

  const inp: React.CSSProperties = {
    background: 'var(--bg3)', border: '1px solid var(--border2)',
    borderRadius: 'var(--radius-sm)', padding: '0.65rem 0.85rem',
    color: 'var(--text)', fontFamily: 'var(--font-sans)', fontSize: '0.9rem',
    outline: 'none', width: '100%',
  }

  return (
    <div
      onClick={e => { if (e.target === e.currentTarget) onClose() }}
      style={{
        position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)',
        backdropFilter: 'blur(4px)', zIndex: 1000,
        display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem',
      }}
    >
      <div style={{
        background: 'var(--surface)', border: '1px solid var(--border2)',
        borderRadius: 16, padding: '2rem', width: '100%', maxWidth: 540,
        maxHeight: '90vh', overflowY: 'auto',
        boxShadow: '0 40px 80px rgba(0,0,0,0.5)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
          <h2 style={{ fontSize: '1.05rem', fontWeight: 600 }}>{task ? 'Edit Task' : 'New Task'}</h2>
          <button onClick={onClose} style={{ background: 'none', border: 'none', color: 'var(--text2)', cursor: 'pointer' }}>
            <X size={18} />
          </button>
        </div>

        {/* Title */}
        <div style={{ marginBottom: '1rem' }}>
          <label style={{ fontSize: '0.75rem', fontWeight: 500, color: 'var(--text2)', textTransform: 'uppercase', letterSpacing: '0.05em', display: 'block', marginBottom: '0.4rem' }}>Title *</label>
          <input style={inp} value={title} onChange={e => setTitle(e.target.value)} placeholder="What needs to be done?" autoFocus />
        </div>

        {/* Description */}
        <div style={{ marginBottom: '1rem' }}>
          <label style={{ fontSize: '0.75rem', fontWeight: 500, color: 'var(--text2)', textTransform: 'uppercase', letterSpacing: '0.05em', display: 'block', marginBottom: '0.4rem' }}>Description</label>
          <textarea style={{ ...inp, minHeight: 80, resize: 'vertical' }} value={desc} onChange={e => setDesc(e.target.value)} placeholder="Add details..." />
        </div>

        {/* Status + Priority */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', marginBottom: '1rem' }}>
          <div>
            <label style={{ fontSize: '0.75rem', fontWeight: 500, color: 'var(--text2)', textTransform: 'uppercase', letterSpacing: '0.05em', display: 'block', marginBottom: '0.4rem' }}>Status</label>
            <select style={{ ...inp, appearance: 'none' }} value={status} onChange={e => setStatus(e.target.value as Status)}>
              <option value="todo">To Do</option>
              <option value="in_progress">In Progress</option>
              <option value="in_review">In Review</option>
              <option value="done">Done</option>
            </select>
          </div>
          <div>
            <label style={{ fontSize: '0.75rem', fontWeight: 500, color: 'var(--text2)', textTransform: 'uppercase', letterSpacing: '0.05em', display: 'block', marginBottom: '0.4rem' }}>Priority</label>
            <select style={{ ...inp, appearance: 'none' }} value={priority} onChange={e => setPriority(e.target.value as Priority)}>
              <option value="low">Low</option>
              <option value="normal">Normal</option>
              <option value="high">High</option>
            </select>
          </div>
        </div>

        {/* Due date */}
        <div style={{ marginBottom: '1rem' }}>
          <label style={{ fontSize: '0.75rem', fontWeight: 500, color: 'var(--text2)', textTransform: 'uppercase', letterSpacing: '0.05em', display: 'block', marginBottom: '0.4rem' }}>Due Date</label>
          <input type="date" style={inp} value={dueDate} onChange={e => setDueDate(e.target.value)} />
        </div>

        {/* Labels */}
        <div style={{ marginBottom: '1rem' }}>
          <label style={{ fontSize: '0.75rem', fontWeight: 500, color: 'var(--text2)', textTransform: 'uppercase', letterSpacing: '0.05em', display: 'block', marginBottom: '0.4rem' }}>Labels</label>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
            {DEFAULT_LABELS.map(l => (
              <span key={l.name} onClick={() => toggleLabel(l.name)} style={{
                padding: '0.2rem 0.65rem', borderRadius: 20, fontSize: '0.75rem', fontWeight: 500,
                cursor: 'pointer', background: l.bg, color: l.color,
                border: labels.includes(l.name) ? `1px solid ${l.color}` : '1px solid transparent',
                transition: 'border 0.15s',
              }}>
                {l.name}
              </span>
            ))}
          </div>
        </div>

        {/* Assignees */}
        {teamMembers.length > 0 && (
          <div style={{ marginBottom: '1rem' }}>
            <label style={{ fontSize: '0.75rem', fontWeight: 500, color: 'var(--text2)', textTransform: 'uppercase', letterSpacing: '0.05em', display: 'block', marginBottom: '0.4rem' }}>Assignees</label>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
              {teamMembers.map(m => (
                <div key={m.id} onClick={() => toggleAssignee(m.id)} style={{
                  display: 'flex', alignItems: 'center', gap: '0.4rem',
                  padding: '0.35rem 0.65rem', borderRadius: 20, cursor: 'pointer',
                  background: assignees.includes(m.id) ? 'var(--accent-dim)' : 'var(--bg3)',
                  border: assignees.includes(m.id) ? '1px solid rgba(124,106,247,0.4)' : '1px solid var(--border)',
                  fontSize: '0.82rem', color: assignees.includes(m.id) ? 'var(--accent2)' : 'var(--text2)',
                  transition: 'all 0.15s',
                }}>
                  <div style={{ width: 18, height: 18, borderRadius: '50%', background: 'rgba(124,106,247,0.2)', color: '#a78bfa', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.6rem', fontWeight: 600 }}>
                    {m.name.slice(0,2).toUpperCase()}
                  </div>
                  {m.name}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Actions */}
        <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'flex-end', marginTop: '1.5rem' }}>
          <button onClick={onClose} style={{
            background: 'transparent', border: '1px solid var(--border2)', borderRadius: 'var(--radius-sm)',
            padding: '0.65rem 1.25rem', color: 'var(--text2)', fontFamily: 'var(--font-sans)', fontSize: '0.9rem', cursor: 'pointer',
          }}>Cancel</button>
          <button onClick={handleSubmit} disabled={!title.trim() || saving} style={{
            background: 'var(--accent)', color: '#fff', border: 'none', borderRadius: 'var(--radius-sm)',
            padding: '0.65rem 1.25rem', fontFamily: 'var(--font-sans)', fontSize: '0.9rem', fontWeight: 500,
            cursor: 'pointer', opacity: !title.trim() || saving ? 0.5 : 1,
          }}>
            {saving ? 'Saving…' : task ? 'Save Changes' : 'Create Task'}
          </button>
        </div>
      </div>
    </div>
  )
}
