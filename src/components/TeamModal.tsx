import { useState } from 'react'
import { X, Trash2 } from 'lucide-react'
import type { TeamMember } from '@/types'
import { initials } from '@/lib/utils'

interface Props {
  members:   TeamMember[]
  onAdd:     (name: string) => Promise<void>
  onRemove:  (id: string) => Promise<void>
  onClose:   () => void
}

const COLOR_BG:    Record<string, string> = { a: 'rgba(124,106,247,0.2)', b: 'rgba(16,185,129,0.2)', c: 'rgba(245,158,11,0.2)', d: 'rgba(239,68,68,0.2)', e: 'rgba(59,130,246,0.2)' }
const COLOR_TEXT:  Record<string, string> = { a: '#a78bfa',               b: '#6ee7b7',               c: '#fcd34d',              d: '#fca5a5',              e: '#93c5fd'              }

export function TeamModal({ members, onAdd, onRemove, onClose }: Props) {
  const [name,   setName]   = useState('')
  const [adding, setAdding] = useState(false)

  async function handleAdd() {
    if (!name.trim()) return
    setAdding(true)
    await onAdd(name.trim())
    setName('')
    setAdding(false)
  }

  return (
    <div onClick={e => { if (e.target === e.currentTarget) onClose() }} style={{
      position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)',
      backdropFilter: 'blur(4px)', zIndex: 1000,
      display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem',
    }}>
      <div style={{
        background: 'var(--surface)', border: '1px solid var(--border2)',
        borderRadius: 16, padding: '2rem', width: '100%', maxWidth: 420,
        boxShadow: '0 40px 80px rgba(0,0,0,0.5)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
          <h2 style={{ fontSize: '1.05rem', fontWeight: 600 }}>Team Members</h2>
          <button onClick={onClose} style={{ background: 'none', border: 'none', color: 'var(--text2)', cursor: 'pointer' }}>
            <X size={18} />
          </button>
        </div>

        {members.length === 0 ? (
          <p style={{ color: 'var(--text3)', fontSize: '0.85rem', marginBottom: '1rem' }}>No members yet.</p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '1.25rem' }}>
            {members.map(m => (
              <div key={m.id} style={{
                display: 'flex', alignItems: 'center', gap: '0.75rem',
                padding: '0.6rem 0.85rem', background: 'var(--bg3)', borderRadius: 'var(--radius-sm)',
              }}>
                <div style={{
                  width: 32, height: 32, borderRadius: '50%',
                  background: COLOR_BG[m.color] ?? COLOR_BG.a,
                  color: COLOR_TEXT[m.color] ?? COLOR_TEXT.a,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '0.72rem', fontWeight: 600,
                }}>
                  {initials(m.name)}
                </div>
                <span style={{ flex: 1, fontSize: '0.9rem' }}>{m.name}</span>
                <button onClick={() => onRemove(m.id)} style={{
                  background: 'none', border: 'none', color: 'var(--text3)', cursor: 'pointer',
                  display: 'flex', alignItems: 'center',
                }}>
                  <Trash2 size={13} />
                </button>
              </div>
            ))}
          </div>
        )}

        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <input
            value={name}
            onChange={e => setName(e.target.value)}
            onKeyDown={e => { if (e.key === 'Enter') handleAdd() }}
            placeholder="Member name…"
            style={{
              flex: 1, background: 'var(--bg3)', border: '1px solid var(--border2)',
              borderRadius: 'var(--radius-sm)', padding: '0.65rem 0.85rem',
              color: 'var(--text)', fontFamily: 'var(--font-sans)', fontSize: '0.9rem', outline: 'none',
            }}
          />
          <button onClick={handleAdd} disabled={!name.trim() || adding} style={{
            background: 'var(--accent)', color: '#fff', border: 'none',
            borderRadius: 'var(--radius-sm)', padding: '0.65rem 1rem',
            fontFamily: 'var(--font-sans)', fontSize: '0.9rem', fontWeight: 500,
            cursor: 'pointer', opacity: !name.trim() || adding ? 0.5 : 1,
          }}>
            {adding ? '…' : 'Add'}
          </button>
        </div>
      </div>
    </div>
  )
}
