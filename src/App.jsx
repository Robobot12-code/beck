import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Landing from './pages/Landing'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import NetworkScan from './pages/NetworkScan'
import WebAppSec from './pages/WebAppSec'
import IoTScanners from './pages/IoTScanners'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/app" element={<Layout />}>
        <Route index element={<Dashboard />} />
        <Route path="network" element={<NetworkScan />} />
        <Route path="web" element={<WebAppSec />} />
        <Route path="iot" element={<IoTScanners />} />
        {/* Sub-views will be added here later */}
        <Route path="*" element={<div className="font-mono text-beck-blue p-8">Module Loading / Under Construction...</div>} />
      </Route>
    </Routes>
  )
}

export default App
