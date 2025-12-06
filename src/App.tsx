import './App.css'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import VirtualTest from './pages/products/VirtualTest'
import DigitalFrames from './pages/products/DigitalFrames'
import OpticalInstruments from './pages/products/OpticalInstruments'
import Viewer3D from './pages/products/Viewer3D'
import PDMeasurement from './pages/products/PDMeasurement'
import OpenInnovation from './pages/products/OpenInnovation'
import Online from './pages/solutions/Online'
import ThreeDResources from './pages/solutions/ThreeDResources'
import PricingRequest from './pages/solutions/PricingRequest'
import AdminRoutes from './admin/routes/AdminRoutes'
import QueryProvider from './admin/providers/QueryProvider'

function App() {
  return (
    <QueryProvider>
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/virtual-test" element={<VirtualTest />} />
        <Route path="/digital-frames" element={<DigitalFrames />} />
        <Route path="/optical-instruments" element={<OpticalInstruments />} />
        <Route path="/3d-viewer" element={<Viewer3D />} />
        <Route path="/pd-measurement" element={<PDMeasurement />} />
        <Route path="/open-innovation" element={<OpenInnovation />} />
        <Route path="/online" element={<Online />} />
        <Route path="/3d-resources" element={<ThreeDResources />} />
        <Route path="/pricing-request" element={<PricingRequest />} />
          <Route path="/admin/*" element={<AdminRoutes />} />
      </Routes>
    </Router>
    </QueryProvider>
  )
}

export default App
