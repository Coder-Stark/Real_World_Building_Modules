import { BrowserRouter, Route, Router, Routes } from 'react-router-dom'
import Home from './home'
import Invoice from './invoice'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/invoice" element={<Invoice />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App