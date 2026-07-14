import './App.css'

import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'

function App() {

  return (
    <BrowserRouter>
      <nav style={{ gap: 20, display: 'flex', padding: 20 }}>
        <Link to="/">首页</Link>
        <Link to="/about">关于</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
      </Routes>
      Power By <span className='name'>Glbswdc</span>
    </BrowserRouter>
  )
}

export default App
