import {
  DndContext, DragEndEvent, DragOverlay, DragStartEvent,
  PointerSensor, useSensor, useSensors, closestCenter,
} from '@dnd-kit/core'
import { useState } from 'react'
import { COLUMNS } from '@/types'
import type { Task, Status, TeamMember } from '@/types'
import { KanbanColumn } from './KanbanColumn'
import { TaskCard } from './TaskCard'

interface Props {
  tasks:        Task[]
  loading:      boolean
  teamMembers:  TeamMember[]
  onMove:       (id: string, status: Status) => void
  onCardClick:  (task: Task) => void
  onEdit:       (task: Task) => void
  onDelete:     (id: string) => void
  onAddTask:    (status: Status) => void
}

export function Board({ tasks, loading, teamMembers, onMove, onCardClick, onEdit, onDelete, onAddTask }: Props) {
  const [activeTask, setActiveTask] = useState<Task | null>(null)

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } })
  )

  function handleDragStart(e: DragStartEvent) {
    const task = tasks.find(t => t.id === e.active.id)
    setActiveTask(task ?? null)
  }

  function handleDragEnd(e: DragEndEvent) {
    setActiveTask(null)
    const { active, over } = e
    if (!over) return
    const newStatus = over.id as Status
    if (COLUMNS.some(c => c.id === newStatus)) {
      onMove(active.id as string, newStatus)
    }
  }

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
    >
      <div style={{
        flex: 1, overflowX: 'auto', padding: '1.5rem',
        display: 'flex', gap: '1rem', alignItems: 'flex-start',
      }}>
        {COLUMNS.map(col => (
          <KanbanColumn
            key={col.id}
            column={col}
            tasks={tasks.filter(t => t.status === col.id)}
            loading={loading}
            teamMembers={teamMembers}
            onCardClick={onCardClick}
            onEdit={onEdit}
            onDelete={onDelete}
            onAddTask={() => onAddTask(col.id)}
          />
        ))}
      </div>

      <DragOverlay>
        {activeTask && (
          <TaskCard
            task={activeTask}
            teamMembers={teamMembers}
            onClick={() => {}}
            onEdit={() => {}}
            onDelete={() => {}}
            isDragging
          />
        )}
      </DragOverlay>
    </DndContext>
  )
}
