const FILTERS = [
  { id: 'all',     label: 'All' },
  { id: 'high',    label: '🔴 High Priority' },
  { id: 'normal',  label: '🟡 Normal' },
  { id: 'low',     label: '⚪ Low' },
  { id: 'overdue', label: '⏰ Overdue' },
]

interface Props {
  activeFilter: string
  onFilter: (f: string) => void
}

export function FilterBar({ activeFilter, onFilter }: Props) {
  return (
    <div style={{
      background: 'var(--bg2)', borderBottom: '1px solid var(--border)',
      padding: '0.6rem 1.5rem', display: 'flex', alignItems: 'center',
      gap: '0.6rem', flexWrap: 'wrap',
    }}>
      <span style={{ fontSize: '0.75rem', color: 'var(--text3)', fontWeight: 500 }}>Filter:</span>
      {FILTERS.map(f => (
        <button key={f.id} onClick={() => onFilter(f.id)} style={{
          background: activeFilter === f.id ? 'var(--accent-dim)' : 'var(--bg3)',
          border: `1px solid ${activeFilter === f.id ? 'rgba(124,106,247,0.4)' : 'var(--border)'}`,
          borderRadius: 20,
          padding: '0.2rem 0.65rem',
          fontSize: '0.78rem',
          color: activeFilter === f.id ? 'var(--accent2)' : 'var(--text2)',
          cursor: 'pointer',
          transition: 'all 0.15s',
          fontFamily: 'var(--font-sans)',
        }}>
          {f.label}
        </button>
      ))}
    </div>
  )
}
