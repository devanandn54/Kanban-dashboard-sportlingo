import { Search, Plus, Users } from 'lucide-react'

interface Props {
  stats:      { total: number; done: number; overdue: number }
  search:     string
  onSearch:   (v: string) => void
  onNewTask:  () => void
  onTeam:     () => void
  userId:     string
}

export function Header({ stats, search, onSearch, onNewTask, onTeam, userId }: Props) {
  return (
    <header style={{
      background: 'var(--bg2)',
      borderBottom: '1px solid var(--border)',
      padding: '0 1.5rem',
      height: 56,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      position: 'sticky',
      top: 0,
      zIndex: 100,
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 600, fontSize: '0.95rem' }}>
          <div style={{ width: 8, height: 8, background: 'var(--accent)', borderRadius: '50%' }} />
          Next Play
        </div>
        <span style={{ color: 'var(--text2)', fontSize: '0.85rem', paddingLeft: '1rem', borderLeft: '1px solid var(--border2)' }}>
          Sprint Board
        </span>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        {/* Stats */}
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          {[
            { label: 'Total',   val: stats.total,   color: 'var(--text)' },
            { label: 'Done',    val: stats.done,    color: 'var(--done)' },
            { label: 'Overdue', val: stats.overdue, color: stats.overdue > 0 ? 'var(--danger)' : 'var(--text3)' },
          ].map(s => (
            <div key={s.label} style={{
              background: 'var(--bg3)', border: '1px solid var(--border)', borderRadius: 20,
              padding: '0.2rem 0.75rem', fontSize: '0.78rem', color: 'var(--text2)',
              display: 'flex', alignItems: 'center', gap: '0.35rem',
            }}>
              {s.label} <span style={{ color: s.color, fontWeight: 500 }}>{s.val}</span>
            </div>
          ))}
        </div>

        {/* Search */}
        <div style={{ position: 'relative' }}>
          <Search size={14} style={{ position: 'absolute', left: 9, top: '50%', transform: 'translateY(-50%)', color: 'var(--text3)' }} />
          <input
            value={search}
            onChange={e => onSearch(e.target.value)}
            placeholder="Search tasks… (⌘K)"
            style={{
              background: 'var(--bg3)', border: '1px solid var(--border)', borderRadius: 'var(--radius-sm)',
              padding: '0.4rem 0.75rem 0.4rem 2rem', color: 'var(--text)', fontFamily: 'var(--font-sans)',
              fontSize: '0.85rem', width: 220, outline: 'none',
            }}
          />
        </div>

        <button onClick={onNewTask} style={{
          background: 'var(--accent)', color: '#fff', border: 'none', borderRadius: 'var(--radius-sm)',
          padding: '0.4rem 0.9rem', fontFamily: 'var(--font-sans)', fontSize: '0.82rem', fontWeight: 500,
          cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.35rem',
        }}>
          <Plus size={14} /> New Task
        </button>

        <button onClick={onTeam} style={{
          background: 'rgba(16,185,129,0.1)', color: '#6ee7b7',
          border: '1px solid rgba(16,185,129,0.25)', borderRadius: 'var(--radius-sm)',
          padding: '0.4rem 0.85rem', fontFamily: 'var(--font-sans)', fontSize: '0.82rem',
          cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.35rem',
        }}>
          <Users size={13} /> Team
        </button>

        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', color: 'var(--text3)' }}>
          {userId.slice(0, 8)}…
        </span>
      </div>
    </header>
  )
}
