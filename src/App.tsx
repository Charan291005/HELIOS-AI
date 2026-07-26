import { Routes, Route, Navigate } from 'react-router-dom'
import { SimulationProvider } from './context/SimulationContext'
import { AppLayout } from './components/layout/AppLayout'
import { LandingPage } from './pages/LandingPage'
import { Dashboard } from './pages/Dashboard'
import { DecisionCenter } from './pages/DecisionCenter'
import { DigitalTwin } from './pages/DigitalTwin'
import { Architecture } from './pages/Architecture'
import { Analytics } from './pages/Analytics'

import { Explainability } from './pages/Explainability'
import { OptimizationHistory } from './pages/OptimizationHistory'
import { SystemHealth } from './pages/SystemHealth'
import { DemoMode } from './pages/DemoMode'

function App() {
  return (
    <SimulationProvider>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route element={<AppLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/decision-center" element={<DecisionCenter />} />
          <Route path="/explainability" element={<Explainability />} />
          <Route path="/history" element={<OptimizationHistory />} />
          <Route path="/digital-twin" element={<DigitalTwin />} />
          <Route path="/architecture" element={<Architecture />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="/health" element={<SystemHealth />} />
          <Route path="/demo" element={<DemoMode />} />
          {/* other routes would go here */}
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </SimulationProvider>
  )
}

export default App
