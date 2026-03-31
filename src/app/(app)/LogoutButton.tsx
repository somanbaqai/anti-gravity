'use client'

import { createClient } from '@/utils/supabase/client'
import { useRouter } from 'next/navigation'
import { LogOut } from 'lucide-react'

export default function LogoutButton() {
  const router = useRouter()
  const supabase = createClient()

  async function handleLogout() {
    await supabase.auth.signOut()
    router.push('/login')
  }

  return (
    <button onClick={handleLogout} className="btn w-full flex items-center justify-center gap-2 border border-red-500/20 text-red-400 hover:bg-red-500/10 hover:border-red-500/30 transition-colors">
      <LogOut className="w-4 h-4" />
      <span>Sign Out</span>
    </button>
  )
}
