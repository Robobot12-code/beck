import React from 'react'
import { Outlet, Link, useLocation } from 'react-router-dom'
import { Shield, LayoutDashboard, Activity, Terminal, Database, FileText, Settings, LogOut } from 'lucide-react'

function SidebarItem({ icon: Icon, label, href }) {
  const location = useLocation();
  const isActive = location.pathname === href;
  
  return (
    <Link 
      to={href} 
      className={`flex items-center gap-3 px-4 py-3 rounded-md transition-all ${
        isActive 
        ? "bg-beck-blue-glow border border-beck-blue/30 text-beck-text shadow-[inset_2px_0_0_0_var(--color-beck-blue)]" 
        : "text-beck-text-muted hover:text-beck-text hover:bg-beck-charcoal-light border border-transparent"
      }`}
    >
      <Icon size={18} className={isActive ? "text-beck-blue" : ""} />
      <span className="text-sm font-medium">{label}</span>
    </Link>
  )
}

function Layout() {
  return (
    <div className="flex h-screen bg-beck-black overflow-hidden relative">
      {/* Background subtleties */}
      <div className="wolf-pattern opacity-10 mix-blend-screen absolute inset-0 z-0"></div>
      
      {/* Sidebar */}
      <aside className="w-64 bg-beck-charcoal border-r border-beck-charcoal-border flex flex-col relative z-10 shadow-2xl">
        <div className="h-16 flex items-center px-6 border-b border-beck-charcoal-border gap-3">
          <Shield className="text-beck-blue" size={24} />
          <span className="font-bold text-lg tracking-wider">BECK</span>
        </div>
        
        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          <SidebarItem icon={LayoutDashboard} label="Dashboard" href="/app" />
          <SidebarItem icon={Activity} label="Network Scan" href="/app/network" />
          <SidebarItem icon={Database} label="Web App Security" href="/app/web" />
          <SidebarItem icon={Terminal} label="IoT Scanners" href="/app/iot" />
          <SidebarItem icon={FileText} label="Reports" href="/app/reports" />
        </nav>
        
        <div className="p-4 border-t border-beck-charcoal-border space-y-2">
          <SidebarItem icon={Settings} label="Settings" href="/app/settings" />
          <SidebarItem icon={LogOut} label="Exit" href="/" />
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 relative z-10 bg-gradient-to-br from-beck-black to-beck-charcoal/50">
        <header className="h-16 border-b border-beck-charcoal-border flex items-center justify-between px-8 bg-beck-charcoal/50 backdrop-blur-md">
          <h1 className="text-xl font-semibold capitalize">
             Active View
          </h1>
          <div className="flex items-center gap-4">
            <span className="flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-2 w-2 rounded-full bg-beck-green opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-beck-green"></span>
            </span>
            <span className="text-xs font-mono text-beck-text-muted uppercase">System Secure</span>
            <div className="h-8 w-8 rounded-full border border-beck-blue bg-beck-charcoal-light shrink-0 flex items-center justify-center shadow-[0_0_10px_var(--color-beck-blue-glow)]">
               <span className="text-xs font-bold font-mono">OP</span>
            </div>
          </div>
        </header>

        <main className="flex-1 p-8 overflow-y-auto">
          <Outlet />
        </main>
        
        {/* Floating Beck AI Widget */}
        <div className="absolute bottom-6 right-8">
           <button className="flex items-center gap-3 bg-beck-black border border-beck-blue/50 p-3 rounded-full shadow-[0_0_20px_var(--color-beck-blue-glow)] hover:bg-beck-charcoal transition-all group">
             <div className="relative flex h-4 w-4">
               <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-beck-blue opacity-50"></span>
               <span className="relative inline-flex rounded-full h-4 w-4 bg-beck-blue shrink-0"></span>
             </div>
             <span className="font-mono text-sm font-bold text-beck-blue w-0 overflow-hidden group-hover:w-16 transition-all duration-300 whitespace-nowrap">Beck AI</span>
           </button>
        </div>
      </div>
    </div>
  )
}

export default Layout
