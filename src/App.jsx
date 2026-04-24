import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import Clients from './pages/Clients'
import Builds from './pages/Builds'
import Deliverables from './pages/Deliverables'
import OnlinePresence from './pages/OnlinePresence'
import Outreach from './pages/Outreach'
import BrandIdentity from './pages/BrandIdentity'
import Team from './pages/Team'
import Settings from './pages/Settings'

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/clients" element={<Clients />} />
        <Route path="/builds" element={<Builds />} />
        <Route path="/deliverables" element={<Deliverables />} />
        <Route path="/presence" element={<OnlinePresence />} />
        <Route path="/outreach" element={<Outreach />} />
        <Route path="/brand" element={<BrandIdentity />} />
        <Route path="/team" element={<Team />} />
        <Route path="/settings" element={<Settings />} />
      </Routes>
    </Layout>
  )
}

export default App
