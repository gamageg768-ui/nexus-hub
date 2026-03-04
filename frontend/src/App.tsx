import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { HomePage } from './pages/HomePage'
import { Navbar } from './components/Navbar'
import { CookieBanner } from './components/CookieBanner'
import './index.css'

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
      </Routes>
      <CookieBanner />
    </BrowserRouter>
  )
}

export default App
