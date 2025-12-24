// src/components/Header.jsx - SIMPLER VERSION
import { Sun, Moon, BarChart3, CheckSquare } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useTasks } from '../store/taskContent'
import { motion } from 'framer-motion'

const Header = () => {
  const { darkMode, setDarkMode, tasks } = useTasks()

  return (
    <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 p-6 bg-white dark:bg-black rounded-xl shadow-lg border-2 border-gray-900 dark:border-gray-100">
      <div className="flex items-center gap-3">
        <div className="p-2 bg-black dark:bg-white rounded-lg">
          <CheckSquare className="h-6 w-6 text-white dark:text-black" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-black dark:text-white">
            TaskFlow Pro
          </h1>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            {tasks.length} {tasks.length === 1 ? 'task' : 'tasks'} in progress
          </p>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <Link
          to="/stats"
          className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-900 transition-colors relative"
          title="View Statistics"
        >
          <BarChart3 className="h-5 w-5 text-gray-700 dark:text-gray-300" />
        </Link>
        
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="p-2 rounded-full bg-gray-100 dark:bg-gray-900 hover:bg-gray-200 dark:hover:bg-gray-800 transition-colors"
          title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
        >
          {darkMode ? (
            <Sun className="h-5 w-5 text-yellow-500" />
          ) : (
            <Moon className="h-5 w-5 text-gray-700" />
          )}
        </button>
      </div>
    </header>
  )
}

export default Header