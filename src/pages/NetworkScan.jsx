import React, { useState } from 'react'
import { Activity, Play, Square, Wifi, Hexagon, Database } from 'lucide-react'

function NetworkScan() {
  const [isScanning, setIsScanning] = useState(false)

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-2xl font-bold font-mono flex items-center gap-3">
             <Hexagon className="text-beck-blue" /> Local Network Discovery
          </h2>
          <p className="text-beck-text-muted mt-1 text-sm">Discover open ports, services, and local devices securely.</p>
        </div>
        <button 
          className={`beck-button ${isScanning ? 'bg-beck-red hover:bg-beck-red shadow-[0_0_15px_var(--color-beck-red-glow)]' : ''}`}
          onClick={() => setIsScanning(!isScanning)}
        >
           {isScanning ? <><Square className="mr-2" size={16}/> Stop Sweep</> : <><Play className="mr-2" size={16} /> Init Sweep</>}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Network Map / Interface */}
        <div className="col-span-2 beck-card flex flex-col h-[500px]">
           <h3 className="font-semibold border-b border-beck-charcoal-border pb-3 mb-4 text-beck-text-muted">Active Subnet: 192.168.1.0/24</h3>
           <div className="flex-1 relative flex items-center justify-center bg-beck-black/40 rounded-lg border border-beck-charcoal-border/50 overflow-hidden">
             
             {/* Radar Sweep Animation (CSS based pseudo element) */}
             <div className="absolute inset-0 flex items-center justify-center">
               <div className={`w-64 h-64 border border-beck-blue rounded-full absolute ${isScanning ? 'animate-ping opacity-20' : 'opacity-10'}`}></div>
               <div className={`w-96 h-96 border border-beck-blue rounded-full absolute ${isScanning ? 'animate-ping opacity-10' : 'opacity-5'}`}></div>
               <Wifi className={`text-beck-blue/50 ${isScanning ? 'animate-pulse' : ''}`} size={48} />
             </div>

             {/* Mock Nodes */}
             <div className="absolute top-1/4 left-1/4 flex flex-col items-center gap-2">
                 <div className="h-4 w-4 rounded-full bg-beck-green shadow-[0_0_10px_var(--color-beck-green)]"></div>
                 <span className="text-xs font-mono">Gateway (.1)</span>
             </div>
             
             <div className="absolute top-1/2 right-1/4 flex flex-col items-center gap-2">
                 <div className="h-4 w-4 rounded-full bg-beck-red animate-pulse shadow-[0_0_10px_var(--color-beck-red)]"></div>
                 <span className="text-xs font-mono">ESP32-CAM (.51)</span>
             </div>

             <div className="absolute bottom-1/4 left-1/3 flex flex-col items-center gap-2">
                 <div className="h-4 w-4 rounded-full bg-beck-green shadow-[0_0_10px_var(--color-beck-green)]"></div>
                 <span className="text-xs font-mono">NAS (.100)</span>
             </div>
           </div>
        </div>

        {/* Scan Details */}
        <div className="col-span-1 beck-card flex flex-col h-[500px]">
           <h3 className="font-semibold border-b border-beck-charcoal-border pb-3 mb-4">Discovered Assets</h3>
           <div className="flex-1 overflow-y-auto space-y-3 pr-2">
              
              <div className="bg-beck-black border border-beck-charcoal-border p-3 rounded-md">
                 <div className="flex justify-between items-center text-sm font-mono mb-2">
                    <span className="text-beck-blue font-bold">192.168.1.1</span>
                    <span className="text-xs bg-beck-charcoal-border px-2 py-0.5 rounded">Router</span>
                 </div>
                 <div className="text-xs space-y-1 text-beck-text-muted">
                    <div className="flex justify-between"><span>Port 80</span> <span className="text-beck-yellow">HTTP</span></div>
                    <div className="flex justify-between"><span>Port 443</span> <span>HTTPS</span></div>
                 </div>
              </div>

              <div className="bg-beck-red/5 border border-beck-red/20 p-3 rounded-md shadow-[0_0_10px_var(--color-beck-red-glow)]">
                 <div className="flex justify-between items-center text-sm font-mono mb-2">
                    <span className="text-beck-red font-bold">192.168.1.51</span>
                    <span className="text-xs bg-beck-red/20 text-beck-red px-2 py-0.5 rounded">IoT Dev</span>
                 </div>
                 <div className="text-xs space-y-1 text-beck-text-muted">
                    <div className="flex justify-between"><span>Port 23</span> <span className="text-beck-red font-bold">Telnet (Open)</span></div>
                    <div className="flex justify-between"><span>Port 8080</span> <span>HTTP</span></div>
                 </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  )
}

export default NetworkScan
