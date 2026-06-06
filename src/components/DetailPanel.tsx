import { useEffect, useState } from 'react'
import { X, Pencil } from 'lucide-react'
import type { Task, TeamMember, Comment, ActivityLog } from '@/types'
import { DEFAULT_LABELS } from '@/types'
import { fetchComments, createComment, fetchActivity } from '@/lib/db'
import { timeAgo, getDueStatus, initials, formatStatus } from '@/lib/utils'

interface Props {
  task:        Task
  teamMembers: TeamMember[]
  userId:      string
  onClose:     () => void
  onEdit:      () => void
}

export function DetailPanel({ task, teamMembers, userId, onClose, onEdit }: Props) {
  const [comments,   setComments]   = useState<Comment[]>([])
  const [activity,   setActivity]   = useState<ActivityLog[]>([])
  const [commentTxt, setCommentTxt] = useState('')
  const [posting,    setPosting]    = useState(false)

  useEffect(() => {
    fetchComments(task.id).then(setComments)
    fetchActivity(task.id).then(setActivity)
  }, [task.id])

  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [onClose])

  async function postComment() {
    if (!commentTxt.trim()) return
    setPosting(true)
    const c = await createComment({ task_id: task.id, user_id: userId, body: commentTxt.trim() })
    setComments(prev => [...prev, c])
    setCommentTxt('')
    setPosting(false)
  }

  const due = getDueStatus(task.due_date, task.status)

  const statusStyle: Record<string, React.CSSProperties> = {
    todo:        { background: 'rgba(59,130,246,0.1)',   color: '#93c5fd' },
    in_progress: { background: 'rgba(245,158,11,0.1)',   color: '#fcd34d' },
    in_review:   { background: 'rgba(139,92,246,0.1)',   color: '#c4b5fd' },
    done:        { background: 'rgba(16,185,129,0.1)',   color: '#6ee7b7' },
  }

  const prStyle: Record<string, React.CSSProperties> = {
    high:   { background: 'rgba(239,68,68,0.12)',   color: '#f87171' },
    normal: { background: 'rgba(245,158,11,0.12)',   color: '#fcd34d' },
    low:    { background: 'rgba(113,113,122,0.15)',  color: '#a1a1aa' },
  }

  const section = (title: string) => (
    <div style={{ fontSize: '0.7rem', fontWeight: 600, color: 'var(--text3)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '0.6rem' }}>{title}</div>
  )

  return (
    <div style={{
      position: 'fixed', right: 0, top: 0, bottom: 0, width: 400,
      background: 'var(--surface)', borderLeft: '1px solid var(--border2)',
      zIndex: 200, overflowY: 'auto', display: 'flex', flexDirection: 'column',
      boxShadow: '-20px 0 60px rgba(0,0,0,0.4)',
      animation: 'slideIn 0.2s ease',
    }}>
      <style>{`@keyframes slideIn { from { transform: translateX(20px); opacity:0 } to { transform: translateX(0); opacity:1 } }`}</style>

      {/* Header */}
      <div style={{
        padding: '1.25rem 1.5rem', borderBottom: '1px solid var(--border)',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        position: 'sticky', top: 0, background: 'var(--surface)', zIndex: 1,
      }}>
        <div>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', color: 'var(--text3)' }}>
            #{task.id.slice(0,6).toUpperCase()}
          </span>
          <div style={{ marginTop: '0.3rem' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', padding: '0.2rem 0.65rem', borderRadius: 20, fontSize: '0.75rem', fontWeight: 500, ...(statusStyle[task.status] ?? statusStyle.todo) }}>
              {formatStatus(task.status)}
            </span>
          </div>
        </div>
        <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
          <button onClick={onEdit} style={{
            background: 'var(--accent-dim)', color: 'var(--accent2)',
            border: '1px solid rgba(124,106,247,0.3)', borderRadius: 'var(--radius-sm)',
            padding: '0.35rem 0.75rem', fontSize: '0.8rem', fontFamily: 'var(--font-sans)', cursor: 'pointer',
            display: 'flex', alignItems: 'center', gap: '0.3rem',
          }}>
            <Pencil size={12} /> Edit
          </button>
          <button onClick={onClose} style={{ background: 'none', border: 'none', color: 'var(--text2)', cursor: 'pointer' }}>
            <X size={18} />
          </button>
        </div>
      </div>

      {/* Body */}
      <div style={{ padding: '1.5rem', flex: 1 }}>
        {/* Title + desc */}
        <div style={{ marginBottom: '1.5rem' }}>
          <h3 style={{ fontSize: '1.05rem', fontWeight: 600, lineHeight: 1.4, marginBottom: '0.5rem' }}>{task.title}</h3>
          {task.description && (
            <p style={{ fontSize: '0.85rem', color: 'var(--text2)', lineHeight: 1.6 }}>{task.description}</p>
          )}
        </div>

        {/* Meta grid */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.5rem' }}>
          <div>
            {section('Priority')}
            <span style={{ display: 'inline-flex', padding: '0.2rem 0.55rem', borderRadius: 6, fontSize: '0.78rem', fontWeight: 500, ...(prStyle[task.priority] ?? prStyle.normal) }}>
              {task.priority}
            </span>
          </div>
          <div>
            {section('Due Date')}
            {due ? (
              <span style={{
                display: 'inline-flex', padding: '0.2rem 0.55rem', borderRadius: 20, fontSize: '0.75rem', fontWeight: 500,
                background: due.type === 'overdue' ? 'rgba(239,68,68,0.12)' : due.type === 'soon' ? 'rgba(245,158,11,0.12)' : 'rgba(16,185,129,0.08)',
                color: due.type === 'overdue' ? '#f87171' : due.type === 'soon' ? '#fbbf24' : '#6ee7b7',
              }}>
                {due.label}
              </span>
            ) : <span style={{ color: 'var(--text3)', fontSize: '0.85rem' }}>—</span>}
          </div>
          <div>
            {section('Assignees')}
            <div style={{ display: 'flex', gap: '0.3rem', flexWrap: 'wrap' }}>
              {(task.assignees ?? []).map(aid => {
                const m = teamMembers.find(x => x.id === aid)
                return m ? (
                  <div key={aid} title={m.name} style={{ width: 26, height: 26, borderRadius: '50%', background: 'rgba(124,106,247,0.2)', color: '#a78bfa', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.65rem', fontWeight: 600 }}>
                    {initials(m.name)}
                  </div>
                ) : null
              })}
              {!(task.assignees?.length) && <span style={{ color: 'var(--text3)', fontSize: '0.8rem' }}>Unassigned</span>}
            </div>
          </div>
          <div>
            {section('Labels')}
            <div style={{ display: 'flex', gap: '0.3rem', flexWrap: 'wrap' }}>
              {(task.labels ?? []).map(l => {
                const def = DEFAULT_LABELS.find(x => x.name === l)
                return def ? <span key={l} style={{ fontSize: '0.7rem', padding: '0.15rem 0.45rem', borderRadius: 20, background: def.bg, color: def.color, fontWeight: 500 }}>{l}</span> : null
              })}
              {!(task.labels?.length) && <span style={{ color: 'var(--text3)', fontSize: '0.8rem' }}>None</span>}
            </div>
          </div>
        </div>

        {/* Activity */}
        <div style={{ marginBottom: '1.5rem' }}>
          {section('Activity')}
          {activity.length === 0 ? (
            <p style={{ fontSize: '0.8rem', color: 'var(--text3)' }}>No activity yet</p>
          ) : activity.map(a => (
            <div key={a.id} style={{ display: 'flex', gap: '0.6rem', marginBottom: '0.65rem', fontSize: '0.82rem', color: 'var(--text2)', lineHeight: 1.5 }}>
              <div style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--text3)', flexShrink: 0, marginTop: 6 }} />
              <div>
                {a.action === 'status_change'
                  ? <>{formatStatus(a.from_value ?? '')} → {formatStatus(a.to_value ?? '')}</>
                  : a.action
                }
                {' '}<span style={{ color: 'var(--text3)' }}>· {timeAgo(a.created_at)}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Comments */}
        <div>
          {section('Comments')}
          {comments.map(c => (
            <div key={c.id} style={{ display: 'flex', gap: '0.75rem', marginBottom: '0.85rem' }}>
              <div style={{ width: 26, height: 26, borderRadius: '50%', background: 'rgba(124,106,247,0.2)', color: '#a78bfa', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.62rem', fontWeight: 600, flexShrink: 0, marginTop: 2 }}>
                ME
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: '0.7rem', color: 'var(--text3)', marginBottom: '0.3rem' }}>{timeAgo(c.created_at)}</div>
                <div style={{ fontSize: '0.85rem', color: 'var(--text)', background: 'var(--bg3)', borderRadius: '0 6px 6px 6px', padding: '0.6rem 0.85rem', lineHeight: 1.5 }}>
                  {c.body}
                </div>
              </div>
            </div>
          ))}

          <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'flex-end', marginTop: '0.75rem' }}>
            <textarea
              value={commentTxt}
              onChange={e => setCommentTxt(e.target.value)}
              placeholder="Write a comment…"
              style={{
                flex: 1, background: 'var(--bg3)', border: '1px solid var(--border2)',
                borderRadius: 'var(--radius-sm)', padding: '0.6rem 0.85rem',
                color: 'var(--text)', fontFamily: 'var(--font-sans)', fontSize: '0.85rem',
                outline: 'none', minHeight: 64, resize: 'vertical',
              }}
            />
            <button onClick={postComment} disabled={!commentTxt.trim() || posting} style={{
              background: 'var(--accent)', color: '#fff', border: 'none',
              borderRadius: 'var(--radius-sm)', padding: '0.65rem 0.9rem',
              fontFamily: 'var(--font-sans)', fontSize: '0.85rem', cursor: 'pointer',
              opacity: !commentTxt.trim() || posting ? 0.5 : 1,
            }}>
              {posting ? '…' : 'Post'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
