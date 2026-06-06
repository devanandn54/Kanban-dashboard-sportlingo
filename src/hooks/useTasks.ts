import { useState, useEffect, useCallback } from 'react'
import { supabase } from '@/lib/supabase'
import { fetchTasks, updateTask, deleteTask as dbDeleteTask, createTask, logActivity } from '@/lib/db'
import type { Task, Status } from '@/types'
import toast from 'react-hot-toast'

export function useTasks(userId: string | null) {
  const [tasks, setTasks]     = useState<Task[]>([])
  const [loading, setLoading] = useState(true)

  const load = useCallback(async () => {
    if (!userId) return
    try {
      const data = await fetchTasks()
      setTasks(data)
    } catch (e: any) {
      toast.error('Failed to load tasks: ' + e.message)
    } finally {
      setLoading(false)
    }
  }, [userId])

  useEffect(() => { load() }, [load])

  // Realtime subscription
  useEffect(() => {
    if (!userId) return
    const channel = supabase
      .channel('tasks-realtime')
      .on('postgres_changes', {
        event: '*', schema: 'public', table: 'tasks',
        filter: `user_id=eq.${userId}`,
      }, load)
      .subscribe()
    return () => { supabase.removeChannel(channel) }
  }, [userId, load])

  const moveTask = useCallback(async (id: string, newStatus: Status) => {
    const task = tasks.find(t => t.id === id)
    if (!task || task.status === newStatus) return

    // Optimistic update
    setTasks(prev => prev.map(t => t.id === id ? { ...t, status: newStatus } : t))

    try {
      await updateTask(id, { status: newStatus })
      await logActivity({
        task_id: id,
        user_id: userId!,
        action: 'status_change',
        from_value: task.status,
        to_value: newStatus,
      })
      toast.success(`Moved to ${newStatus.replace('_', ' ')}`)
    } catch (e: any) {
      // Revert on failure
      setTasks(prev => prev.map(t => t.id === id ? { ...t, status: task.status } : t))
      toast.error('Failed to move task')
    }
  }, [tasks, userId])

  const addTask = useCallback(async (payload: Omit<Task, 'id' | 'created_at' | 'updated_at'>) => {
    try {
      const task = await createTask(payload)
      setTasks(prev => [...prev, task])
      toast.success('Task created')
      return task
    } catch (e: any) {
      toast.error('Failed to create task: ' + e.message)
    }
  }, [])

  const editTask = useCallback(async (id: string, patch: Partial<Task>) => {
    try {
      const updated = await updateTask(id, patch)
      setTasks(prev => prev.map(t => t.id === id ? updated : t))
      toast.success('Task updated')
    } catch (e: any) {
      toast.error('Failed to update task: ' + e.message)
    }
  }, [])

  const removeTask = useCallback(async (id: string) => {
    try {
      await dbDeleteTask(id)
      setTasks(prev => prev.filter(t => t.id !== id))
      toast.success('Task deleted')
    } catch (e: any) {
      toast.error('Failed to delete task')
    }
  }, [])

  return { tasks, loading, moveTask, addTask, editTask, removeTask, reload: load }
}
