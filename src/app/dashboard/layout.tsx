import Link from "next/link";
import { DollarSign, Home, Settings, LogOut, Bell } from "lucide-react";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  // In Phase 3, this will use NextAuth for fetching session
  const streamerName = "Vizva"; 

  return (
    <div className="min-h-screen bg-stream-dark flex">
      {/* Sidebar */}
      <aside className="w-64 border-r border-stream-border bg-stream-card flex flex-col h-screen sticky top-0">
        <div className="p-6 border-b border-stream-border flex items-center gap-3">
          <div className="w-8 h-8 rounded bg-stream-green flex justify-center items-center font-bold text-black">
            ST
          </div>
          <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-stream-green to-emerald-400">
            StreamTip
          </span>
        </div>
        
        <nav className="flex-1 p-4 flex flex-col gap-2">
          <Link href="/dashboard" className="flex items-center gap-3 px-4 py-3 rounded-lg text-white bg-stream-green/10 text-stream-green font-medium">
            <Home className="w-5 h-5" /> Overview
          </Link>
          <Link href="/dashboard/alerts" className="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-400 hover:text-white hover:bg-white/5 transition-colors">
            <Bell className="w-5 h-5" /> Alert Settings
          </Link>
          <Link href="/dashboard/payouts" className="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-400 hover:text-white hover:bg-white/5 transition-colors">
            <DollarSign className="w-5 h-5" /> Payouts
          </Link>
          <Link href="/dashboard/settings" className="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-400 hover:text-white hover:bg-white/5 transition-colors">
            <Settings className="w-5 h-5" /> Account
          </Link>
        </nav>
        
        <div className="p-4 border-t border-stream-border">
          <button className="flex w-full items-center gap-3 px-4 py-3 rounded-lg text-red-400 hover:bg-red-400/10 transition-colors">
            <LogOut className="w-5 h-5" /> Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-screen overflow-y-auto">
        {/* Top Header */}
        <header className="h-16 border-b border-stream-border bg-stream-card/50 backdrop-blur-md flex items-center justify-between px-8 sticky top-0 z-10">
          <h2 className="text-lg font-medium text-gray-300">Welcome back, {streamerName}</h2>
          <div className="flex items-center gap-4">
            <div className="px-4 py-1.5 rounded-full border border-stream-green text-stream-green text-sm font-semibold">
              Live Tip URL: streamtip.in/@{streamerName.toLowerCase()}
            </div>
            <div className="w-10 h-10 rounded-full bg-stream-border flex justify-center items-center">
              V
            </div>
          </div>
        </header>
        
        <div className="p-8">
          {children}
        </div>
      </main>
    </div>
  );
}
