import { supabase } from './supabase'
import type { Task, Comment, ActivityLog, TeamMember } from '@/types'

// ─── Tasks ───────────────────────────────────────────────────────────────────

export async function fetchTasks(): Promise<Task[]> {
  const { data, error } = await supabase
    .from('tasks')
    .select('*')
    .order('created_at', { ascending: true })
  if (error) throw error
  return data as Task[]
}

export async function createTask(payload: Omit<Task, 'id' | 'created_at' | 'updated_at'>): Promise<Task> {
  const { data, error } = await supabase
    .from('tasks')
    .insert(payload)
    .select()
    .single()
  if (error) throw error
  return data as Task
}

export async function updateTask(id: string, patch: Partial<Task>): Promise<Task> {
  const { data, error } = await supabase
    .from('tasks')
    .update(patch)
    .eq('id', id)
    .select()
    .single()
  if (error) throw error
  return data as Task
}

export async function deleteTask(id: string): Promise<void> {
  const { error } = await supabase.from('tasks').delete().eq('id', id)
  if (error) throw error
}

// ─── Comments ────────────────────────────────────────────────────────────────

export async function fetchComments(taskId: string): Promise<Comment[]> {
  const { data, error } = await supabase
    .from('comments')
    .select('*')
    .eq('task_id', taskId)
    .order('created_at', { ascending: true })
  if (error) throw error
  return data as Comment[]
}

export async function createComment(payload: {
  task_id: string
  user_id: string
  body: string
}): Promise<Comment> {
  const { data, error } = await supabase
    .from('comments')
    .insert(payload)
    .select()
    .single()
  if (error) throw error
  return data as Comment
}

// ─── Activity Log ─────────────────────────────────────────────────────────────

export async function fetchActivity(taskId: string): Promise<ActivityLog[]> {
  const { data, error } = await supabase
    .from('activity_log')
    .select('*')
    .eq('task_id', taskId)
    .order('created_at', { ascending: false })
    .limit(20)
  if (error) throw error
  return data as ActivityLog[]
}

export async function logActivity(payload: {
  task_id: string
  user_id: string
  action: string
  from_value?: string
  to_value?: string
}): Promise<void> {
  await supabase.from('activity_log').insert(payload)
}

// ─── Team Members ─────────────────────────────────────────────────────────────

export async function fetchTeamMembers(): Promise<TeamMember[]> {
  const { data, error } = await supabase
    .from('team_members')
    .select('*')
    .order('created_at', { ascending: true })
  if (error) throw error
  return data as TeamMember[]
}

export async function createTeamMember(payload: {
  user_id: string
  name: string
  color: string
}): Promise<TeamMember> {
  const { data, error } = await supabase
    .from('team_members')
    .insert(payload)
    .select()
    .single()
  if (error) throw error
  return data as TeamMember
}

export async function deleteTeamMember(id: string): Promise<void> {
  const { error } = await supabase.from('team_members').delete().eq('id', id)
  if (error) throw error
}
