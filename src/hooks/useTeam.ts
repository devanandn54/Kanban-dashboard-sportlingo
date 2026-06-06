import { useState, useEffect, useCallback } from 'react'
import { fetchTeamMembers, createTeamMember, deleteTeamMember } from '@/lib/db'
import { MEMBER_COLORS } from '@/types'
import type { TeamMember } from '@/types'
import toast from 'react-hot-toast'

export function useTeam(userId: string | null) {
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>([])

  const load = useCallback(async () => {
    if (!userId) return
    try {
      const data = await fetchTeamMembers()
      setTeamMembers(data)
    } catch (e: any) {
      toast.error('Failed to load team')
    }
  }, [userId])

  useEffect(() => { load() }, [load])

  const addMember = useCallback(async (name: string) => {
    if (!userId) return
    const color = MEMBER_COLORS[teamMembers.length % MEMBER_COLORS.length]
    try {
      const member = await createTeamMember({ user_id: userId, name, color })
      setTeamMembers(prev => [...prev, member])
      toast.success(`${name} added to team`)
    } catch (e: any) {
      toast.error('Failed to add member')
    }
  }, [userId, teamMembers.length])

  const removeMember = useCallback(async (id: string) => {
    try {
      await deleteTeamMember(id)
      setTeamMembers(prev => prev.filter(m => m.id !== id))
      toast.success('Member removed')
    } catch (e: any) {
      toast.error('Failed to remove member')
    }
  }, [])

  return { teamMembers, addMember, removeMember }
}
