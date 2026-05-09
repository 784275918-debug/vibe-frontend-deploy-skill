import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import ExistingTool from './pages/ExistingTool'

function Home() {
  return (
    <nav>
      <Link to="/tools/existing">Existing tool</Link>
    </nav>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/tools/" element={<Home />} />
        <Route path="/tools/existing" element={<ExistingTool />} />
      </Routes>
    </BrowserRouter>
  )
}
