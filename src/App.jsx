import { Routes, Route } from 'react-router-dom'
import { TaskProvider } from './store/taskContent'
import Home from './pages/Home'
import Stats from './pages/Stats'
import { AnimatePresence } from 'framer-motion'

function App() {
  return (
    <TaskProvider>
      <AnimatePresence mode="wait">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/stats" element={<Stats />} />
        </Routes>
      </AnimatePresence>
    </TaskProvider>
  )
}

export default App