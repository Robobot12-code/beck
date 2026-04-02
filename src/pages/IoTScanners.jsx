import React from 'react'
import { Cpu, AlertTriangle, Shield, Zap } from 'lucide-react'

function IoTScanners() {
  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-2xl font-bold font-mono flex items-center gap-3">
             <Cpu className="text-beck-blue" /> IoT Security Scanner
          </h2>
          <p className="text-beck-text-muted mt-1 text-sm">Monitor embedded systems, detect weak credentials, and evaluate communication encryption.</p>
        </div>
        <button className="beck-button">Add Device Profile</button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
         {/* Device List & Status */}
         <div className="beck-card min-h-[400px]">
           <h3 className="font-semibold border-b border-beck-charcoal-border pb-3 mb-4">Tracked Hardware</h3>
           <div className="space-y-3">
              
              <div className="bg-beck-black border border-beck-charcoal-border p-3 rounded-md flex items-center justify-between">
                 <div className="flex items-center gap-3">
                    <div className="p-2 bg-beck-red/10 text-beck-red rounded"><AlertTriangle size={18}/></div>
                    <div>
                       <p className="font-bold text-sm">ESP32-CAM Endpoint</p>
                       <p className="text-xs text-beck-text-muted font-mono inline-flex gap-2"><span>IP: 192.168.1.51</span> <span>MAC: A4:CF:12:xx</span></p>
                    </div>
                 </div>
                 <div className="text-right">
                    <span className="bg-beck-red/20 text-beck-red text-xs px-2 py-1 rounded font-bold">Vulnerable</span>
                 </div>
              </div>

              <div className="bg-beck-black border border-beck-charcoal-border p-3 rounded-md flex items-center justify-between">
                 <div className="flex items-center gap-3">
                    <div className="p-2 bg-beck-blue/10 text-beck-blue rounded"><Shield size={18}/></div>
                    <div>
                       <p className="font-bold text-sm">Raspberry Pi (Home Assistant)</p>
                       <p className="text-xs text-beck-text-muted font-mono inline-flex gap-2"><span>IP: 192.168.1.10</span> <span>MAC: DC:A6:32:xx</span></p>
                    </div>
                 </div>
                 <div className="text-right">
                    <span className="bg-beck-blue/20 text-beck-blue text-xs px-2 py-1 rounded font-bold">Secured</span>
                 </div>
              </div>

           </div>
         </div>

         {/* Vulnerability Analysis details */}
         <div className="beck-card min-h-[400px]">
           <h3 className="font-semibold border-b border-beck-charcoal-border pb-3 mb-4 text-beck-red">Analysis: ESP32-CAM Endpoint</h3>
           <div className="space-y-4 font-mono text-sm">
              <div className="flex items-center justify-between border-b border-beck-charcoal-border/50 pb-2">
                 <span className="text-beck-text-muted">Firmware OS</span>
                 <span>FreeRTOS</span>
              </div>
              <div className="flex items-center justify-between border-b border-beck-charcoal-border/50 pb-2">
                 <span className="text-beck-text-muted">Communication</span>
                 <span className="text-beck-red font-bold">Unencrypted MQTT detected</span>
              </div>
              <div className="flex items-center justify-between border-b border-beck-charcoal-border/50 pb-2">
                 <span className="text-beck-text-muted">Authentication</span>
                 <span className="text-beck-red font-bold">Default Credentials (admin:admin)</span>
              </div>
              <div className="flex items-center justify-between border-b border-beck-charcoal-border/50 pb-2">
                 <span className="text-beck-text-muted">Behavior Profiling</span>
                 <span className="text-beck-yellow">Unexpected outbound connections</span>
              </div>
              
              <div className="pt-4">
                 <button className="beck-button w-full justify-center gap-2"><Zap size={16}/> Generate Remediation Plan</button>
              </div>
           </div>
         </div>
      </div>
    </div>
  )
}

export default IoTScanners
