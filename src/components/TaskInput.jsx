
import { PlusCircle } from 'lucide-react'
import { useState } from 'react'
import { useTasks } from '../store/taskContent'

const TaskInput = () => {
  const [input, setInput] = useState('')
  const { addTask } = useTasks()

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (!input.trim()) {
      alert('Please enter a task!')
      return
    }
    
    console.log('Adding task:', input) // Debug log
    addTask(input)
    setInput('')
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      handleSubmit(e)
    }
  }

  return (
    <div className="mb-6 p-4 bg-white dark:bg-gray-800 rounded-lg shadow">
      <h2 className="text-lg font-semibold mb-4 text-gray-800 dark:text-gray-200">Add New Task</h2>
      <form onSubmit={handleSubmit}>
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="What needs to be done?"
            className="flex-1 p-3 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:text-white"
          />
          <button 
            type="submit" 
            className="px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-lg flex items-center gap-2 transition-colors"
          >
            <PlusCircle className="h-5 w-5" />
            <span>Add</span>
          </button>
        </div>
      </form>
    </div>
  )
}

export default TaskInput;