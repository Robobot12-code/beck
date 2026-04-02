import React from 'react'
import { Link } from 'react-router-dom'

function Landing() {
  return (
    <div className="relative min-h-screen">
      <div className="wolf-pattern mix-blend-screen opacity-50"></div>
      
      <main className="relative z-10 flex flex-col items-center justify-center min-h-screen font-sans">
        <div className="beck-card max-w-lg text-center backdrop-blur-sm bg-beck-charcoal/90">
          <div className="flex justify-center mb-6">
            <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-beck-text">
              <path d="M32 4L12 24L16 48L32 60L48 48L52 24L32 4Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
              <path d="M32 4V60" stroke="currentColor" strokeWidth="2" strokeDasharray="4 2"/>
              <path d="M16 48L32 36L48 48" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
              <circle cx="24" cy="28" r="2" fill="var(--color-beck-blue)" />
              <circle cx="40" cy="28" r="2" fill="var(--color-beck-blue)" />
            </svg>
          </div>
          
          <h1 className="text-3xl font-bold tracking-tight mb-2">BECK</h1>
          <p className="text-beck-text-muted mb-8 text-sm uppercase tracking-widest">Precision Security Analysis</p>
          
          <div className="flex gap-4 justify-center">
            <Link to="/app" className="beck-button">Launch Dashboard</Link>
            <button className="beck-button-outline">System Status</button>
          </div>
          
          <div className="mt-8 pt-6 border-t border-beck-charcoal-border/50 text-xs text-beck-red border-b-2 border-b-beck-red/20 opacity-80">
            <p className="font-mono font-semibold">WARNING: FOR AUTHORIZED TESTING ONLY.</p>
          </div>
        </div>
      </main>
    </div>
  )
}

export default Landing
