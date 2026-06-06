import { useAuth } from '@/hooks/useAuth'
import { useTasks } from '@/hooks/useTasks'
import { useTeam } from '@/hooks/useTeam'
import { Board } from '@/components/Board'
import { Header } from '@/components/Header'
import { FilterBar } from '@/components/FilterBar'
import { TaskModal } from '@/components/TaskModal'
import { TeamModal } from '@/components/TeamModal'
import { DetailPanel } from '@/components/DetailPanel'
import { useState, useMemo } from 'react'
import type { Task, Status } from '@/types'

export default function App() {
  const { user, loading: authLoading, error: authError } = useAuth()
  const { tasks, loading, moveTask, addTask, editTask, removeTask } = useTasks(user?.id ?? null)
  const { teamMembers, addMember, removeMember } = useTeam(user?.id ?? null)

  // UI state
  const [search, setSearch]             = useState('')
  const [activeFilter, setActiveFilter] = useState<string>('all')
  const [createOpen, setCreateOpen]     = useState(false)
  const [createStatus, setCreateStatus] = useState<Status>('todo')
  const [editingTask, setEditingTask]   = useState<Task | null>(null)
  const [detailTask, setDetailTask]     = useState<Task | null>(null)
  const [teamOpen, setTeamOpen]         = useState(false)

  const today = new Date().toISOString().slice(0, 10)

  const filteredTasks = useMemo(() => {
    return tasks.filter(t => {
      const q = search.toLowerCase()
      if (q && !t.title.toLowerCase().includes(q) && !(t.description ?? '').toLowerCase().includes(q)) return false
      if (activeFilter === 'high'    && t.priority !== 'high')    return false
      if (activeFilter === 'normal'  && t.priority !== 'normal')  return false
      if (activeFilter === 'low'     && t.priority !== 'low')     return false
      if (activeFilter === 'overdue' && (!t.due_date || t.due_date >= today || t.status === 'done')) return false
      return true
    })
  }, [tasks, search, activeFilter, today])

  const stats = useMemo(() => ({
    total:   tasks.length,
    done:    tasks.filter(t => t.status === 'done').length,
    overdue: tasks.filter(t => t.due_date && t.due_date < today && t.status !== 'done').length,
  }), [tasks, today])

  function openCreate(status: Status = 'todo') {
    setEditingTask(null)
    setCreateStatus(status)
    setCreateOpen(true)
  }

  function openEdit(task: Task) {
    setEditingTask(task)
    setCreateOpen(true)
  }

  async function handleSaveTask(payload: Omit<Task, 'id' | 'created_at' | 'updated_at'>) {
    if (editingTask) {
      await editTask(editingTask.id, payload)
    } else {
      await addTask(payload)
    }
    setCreateOpen(false)
    setEditingTask(null)
  }

  if (authLoading) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100vh', gap: '0.75rem', color: 'var(--text2)' }}>
        <div style={{ width: 20, height: 20, border: '2px solid var(--border2)', borderTopColor: 'var(--accent)', borderRadius: '50%', animation: 'spin 0.6s linear infinite' }} />
        Connecting...
      </div>
    )
  }

  if (authError) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100vh', flexDirection: 'column', gap: '1rem', padding: '2rem', textAlign: 'center' }}>
        <div style={{ color: 'var(--danger)', fontSize: '1.1rem', fontWeight: 500 }}>Connection Error</div>
        <div style={{ color: 'var(--text2)', fontSize: '0.9rem', maxWidth: 400 }}>
          {authError}. Check your <code style={{ fontFamily: 'var(--font-mono)', background: 'var(--bg3)', padding: '0.2em 0.4em', borderRadius: 4 }}>.env</code> file has the correct Supabase URL and anon key.
        </div>
      </div>
    )
  }

  return (
    <>
      <Header
        stats={stats}
        search={search}
        onSearch={setSearch}
        onNewTask={() => openCreate()}
        onTeam={() => setTeamOpen(true)}
        userId={user?.id ?? ''}
      />

      <FilterBar activeFilter={activeFilter} onFilter={setActiveFilter} />

      <Board
        tasks={filteredTasks}
        loading={loading}
        teamMembers={teamMembers}
        onMove={moveTask}
        onCardClick={setDetailTask}
        onEdit={openEdit}
        onDelete={removeTask}
        onAddTask={openCreate}
      />

      {createOpen && (
        <TaskModal
          task={editingTask}
          defaultStatus={createStatus}
          teamMembers={teamMembers}
          userId={user?.id ?? ''}
          onSave={handleSaveTask}
          onClose={() => { setCreateOpen(false); setEditingTask(null) }}
        />
      )}

      {teamOpen && (
        <TeamModal
          members={teamMembers}
          onAdd={addMember}
          onRemove={removeMember}
          onClose={() => setTeamOpen(false)}
        />
      )}

      {detailTask && (
        <DetailPanel
          task={detailTask}
          teamMembers={teamMembers}
          userId={user?.id ?? ''}
          onClose={() => setDetailTask(null)}
          onEdit={() => { openEdit(detailTask); setDetailTask(null) }}
        />
      )}
    </>
  )
}
