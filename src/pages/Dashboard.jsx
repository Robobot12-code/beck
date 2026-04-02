import React from 'react'
import { Activity, ShieldAlert, Wifi, Server } from 'lucide-react'

function StatCard({ label, value, icon: Icon, alert }) {
  return (
    <div className={`beck-card flex items-center gap-4 ${alert ? 'border-beck-red/50 shadow-[0_0_15px_var(--color-beck-red-glow)]' : ''}`}>
      <div className={`p-3 rounded-lg ${alert ? 'bg-beck-red/10 text-beck-red' : 'bg-beck-blue/10 text-beck-blue'}`}>
        <Icon size={24} />
      </div>
      <div>
        <h3 className="text-2xl font-bold font-mono">{value}</h3>
        <p className="text-sm text-beck-text-muted">{label}</p>
      </div>
    </div>
  )
}

function Dashboard() {
  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard label="Overall Risk Score" value="14 / 100" icon={Activity} />
        <StatCard label="Critical Vulnerabilities" value="0" icon={ShieldAlert} />
        <StatCard label="Active IoT Devices" value="4" icon={Wifi} />
        <StatCard label="Open Ports Detected" value="2" icon={Server} alert />
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Scans Table */}
        <div className="col-span-2 beck-card min-h-[400px] flex flex-col">
          <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <span className="w-1.5 h-6 bg-beck-blue rounded-full block"></span>
            Recent Scan Activity
          </h2>
          <div className="flex-1 border border-beck-charcoal-border rounded bg-beck-black/50 overflow-hidden">
             <table className="w-full text-left font-mono text-sm">
               <thead className="bg-beck-charcoal-light border-b border-beck-charcoal-border text-xs text-beck-text-muted">
                 <tr>
                   <th className="px-4 py-3">TARGET</th>
                   <th className="px-4 py-3">TYPE</th>
                   <th className="px-4 py-3">STATUS</th>
                   <th className="px-4 py-3">RISKS</th>
                 </tr>
               </thead>
               <tbody className="divide-y divide-beck-charcoal-border">
                 <tr className="hover:bg-beck-charcoal-light transition-colors">
                   <td className="px-4 py-3">192.168.1.144</td>
                   <td className="px-4 py-3 font-semibold text-beck-blue">IoT Scan</td>
                   <td className="px-4 py-3 text-beck-green">Completed</td>
                   <td className="px-4 py-3">1 Low</td>
                 </tr>
                 <tr className="hover:bg-beck-charcoal-light transition-colors">
                   <td className="px-4 py-3">api.workspace.local</td>
                   <td className="px-4 py-3 font-semibold text-beck-red">Web Sec</td>
                   <td className="px-4 py-3 text-beck-yellow animate-pulse">Scanning...</td>
                   <td className="px-4 py-3">-</td>
                 </tr>
               </tbody>
             </table>
          </div>
        </div>
        
        {/* Beck UI Terminal */}
        <div className="col-span-1 beck-card min-h-[400px] flex flex-col">
          <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
             <span className="w-1.5 h-6 bg-beck-yellow rounded-full block"></span>
             System Logs
          </h2>
          <div className="flex-1 bg-beck-black border border-beck-charcoal-border rounded p-4 font-mono text-xs overflow-y-auto w-full text-beck-text-muted space-y-2">
             <p>[OK] Loaded intelligence module 'BECK_AI_CORE'</p>
             <p>[INFO] Starting periodic background network sweep</p>
             <p>[+] Discovered new host: ESP32-CAM (192.168.1.51)</p>
             <p className="text-beck-red">[WARN] Port 23 (Telnet) exposed on 192.168.1.1</p>
             <p className="text-beck-blue animate-pulse">_ Waiting for input...</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
