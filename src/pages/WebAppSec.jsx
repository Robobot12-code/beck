import React, { useState } from 'react'
import { ShieldCheck, Crosshair, Search, Bug } from 'lucide-react'

function WebAppSec() {
  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-2xl font-bold font-mono flex items-center gap-3">
             <Crosshair className="text-beck-blue" /> Web Application Security
          </h2>
          <p className="text-beck-text-muted mt-1 text-sm">Vulnerability scanning and payload manipulation.</p>
        </div>
      </div>

      {/* Target Input */}
      <div className="beck-card flex gap-4 p-4 border-l-4 border-beck-blue">
        <div className="bg-beck-black flex items-center flex-1 px-4 border border-beck-charcoal-border rounded focus-within:ring-1 focus-within:ring-beck-blue transition-all">
          <Search size={18} className="text-beck-text-muted mr-3" />
          <input 
            type="text" 
            placeholder="Enter target URL (e.g., http://api.workspace.local)" 
            className="flex-1 bg-transparent border-none py-3 outline-none font-mono text-sm text-beck-text"
            defaultValue="http://api.workspace.local"
          />
        </div>
        <button className="beck-button">Start Audit</button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
         {/* Live Attack Surface */}
         <div className="beck-card min-h-[400px]">
           <h3 className="font-semibold border-b border-beck-charcoal-border pb-3 mb-4">Vulnerability Matrix</h3>
           <div className="space-y-4">
              <div className="flex justify-between items-center p-3 hover:bg-beck-charcoal-light rounded border border-transparent transition-colors cursor-pointer">
                 <div className="flex items-center gap-3">
                    <div className="h-8 w-8 bg-beck-red/10 flex items-center justify-center rounded text-beck-red"><Bug size={16}/></div>
                    <div>
                      <p className="font-semibold text-sm">SQL Injection (Time-based)</p>
                      <p className="text-xs text-beck-text-muted font-mono">/api/v1/users?id=1'</p>
                    </div>
                 </div>
                 <span className="bg-beck-red/20 text-beck-red text-xs px-2 py-1 rounded font-bold">High</span>
              </div>
              
              <div className="flex justify-between items-center p-3 hover:bg-beck-charcoal-light rounded border border-transparent transition-colors cursor-pointer">
                 <div className="flex items-center gap-3">
                    <div className="h-8 w-8 bg-beck-yellow/10 flex items-center justify-center rounded text-beck-yellow"><Bug size={16}/></div>
                    <div>
                      <p className="font-semibold text-sm">Reflected XSS</p>
                      <p className="text-xs text-beck-text-muted font-mono">/search?q=&lt;script&gt;</p>
                    </div>
                 </div>
                 <span className="bg-beck-yellow/20 text-beck-yellow text-xs px-2 py-1 rounded font-bold">Medium</span>
              </div>
              
              <div className="flex justify-between items-center p-3 hover:bg-beck-charcoal-light rounded border border-transparent transition-colors cursor-pointer opacity-60">
                 <div className="flex items-center gap-3">
                    <div className="h-8 w-8 bg-beck-blue/10 flex items-center justify-center rounded text-beck-blue"><ShieldCheck size={16}/></div>
                    <div>
                      <p className="font-semibold text-sm">CSRF Protection</p>
                      <p className="text-xs text-beck-text-muted font-mono">Tokens validated on POST</p>
                    </div>
                 </div>
                 <span className="bg-beck-blue/20 text-beck-blue text-xs px-2 py-1 rounded font-bold">Secure</span>
              </div>
           </div>
         </div>

         {/* Burp Suite style interceptor mock */}
         <div className="beck-card min-h-[400px]">
           <h3 className="font-semibold border-b border-beck-charcoal-border pb-3 mb-4 flex justify-between">
              <span>Manual Testing (Interceptor)</span>
              <span className="text-xs text-beck-green border border-beck-green px-2 py-0.5 rounded-full flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-beck-green animate-pulse block"></span> Live</span>
           </h3>
           <div className="font-mono text-xs text-beck-text-muted bg-beck-black p-4 rounded h-64 overflow-y-auto mb-4 border border-beck-charcoal-border relative">
              <div className="flex justify-between text-beck-blue mb-4 font-bold border-b border-beck-blue/20 pb-2">
                 <span>GET /api/v1/users HTTP/1.1</span>
              </div>
              <p>Host: api.workspace.local</p>
              <p>User-Agent: Beck/1.0 (Security Scanner)</p>
              <p>Accept: */*</p>
              <p>Authorization: Bearer mock-token-12345</p>
              <br/>
              <p className="text-beck-text opacity-50">&lt;Empty payload&gt;</p>
           </div>
           <div className="flex gap-2 justify-end">
              <button className="beck-button-outline text-xs">Drop</button>
              <button className="beck-button text-xs">Forward Request</button>
           </div>
         </div>
      </div>
    </div>
  )
}

export default WebAppSec
