import Link from 'next/link'
import { createClient } from '@/utils/supabase/server'
import { redirect } from 'next/navigation'
import LogoutButton from './LogoutButton'
import { PackageSearch, LayoutDashboard, CalendarDays, Bot } from 'lucide-react'

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect('/login')
  }

  return (
    <div className="flex min-h-screen bg-slate-900 overflow-hidden">
      {/* Sidebar */}
      <aside className="glass-panel m-4 p-6 w-[280px] flex flex-col shrink-0 rounded-3xl z-10 hidden md:flex">
        <div className="mb-10 text-center">
          <h2 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400 tracking-tight">Supermarket<br/>Inventory</h2>
        </div>
        
        <nav className="flex flex-col gap-3 flex-1">
          <Link href="/dashboard" className="btn btn-secondary flex items-center justify-start gap-3 w-full border-none shadow-none hover:bg-white/10">
            <LayoutDashboard className="w-5 h-5 text-blue-400" />
            <span>Dashboard</span>
          </Link>
          <Link href="/inventory" className="btn btn-secondary flex items-center justify-start gap-3 w-full border-none shadow-none hover:bg-white/10">
            <PackageSearch className="w-5 h-5 text-indigo-400" />
            <span>Inventory List</span>
          </Link>
          <Link href="/closing-summary" className="btn btn-secondary flex items-center justify-start gap-3 w-full border-none shadow-none hover:bg-white/10">
            <CalendarDays className="w-5 h-5 text-emerald-400" />
            <span>Daily Summary</span>
          </Link>
          <Link href="/ai-agent" className="btn btn-secondary flex items-center justify-start gap-3 w-full border-none shadow-none hover:bg-white/10">
            <Bot className="w-5 h-5 text-purple-400" />
            <span>AI Assistant</span>
          </Link>
        </nav>
        
        <div className="pt-6 mt-6 border-t border-white/10 text-sm">
          <div className="mb-4 text-white/70 truncate text-xs text-center">
            {user.email}
          </div>
          <LogoutButton />
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-4 md:p-8 md:pl-4">
        <div className="max-w-6xl mx-auto h-full">
          {children}
        </div>
      </main>
    </div>
  )
}
