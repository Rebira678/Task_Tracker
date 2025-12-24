// src/components/TaskItem.jsx - FIXED VERSION
import { Check, Trash2, Clock } from 'lucide-react';
import { motion } from 'framer-motion';
import { useTasks } from '../store/taskContent';
import { useState } from 'react';

const TaskItem = ({ task }) => {
  const { toggleTask, deleteTask } = useTasks();
  const [isDeleting, setIsDeleting] = useState(false);

  const handleToggle = () => {
    console.log('🔄 Toggle clicked for task:', task.id);
    console.log('📋 Current completed status before toggle:', task.completed);
    
    // Call the global toggle function
    toggleTask(task.id);
    
    // The visual update will come from task.completed prop when component re-renders
  };

  const handleDelete = () => {
    setIsDeleting(true);
    setTimeout(() => deleteTask(task.id), 300);
  };

  return (
    <motion.li
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ 
        opacity: isDeleting ? 0 : 1, 
        scale: isDeleting ? 0.9 : 1,
        x: isDeleting ? 100 : 0
      }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.3 }}
      className="group"
    >
      <div className={`
        bg-white dark:bg-gray-800 rounded-xl p-4 mb-3 transition-all duration-300
        hover:shadow-xl hover:scale-[1.02] border border-gray-200 dark:border-gray-700
        ${task.completed  // CHANGED: Use task.completed, not isChecked
          ? 'border-l-4 border-l-emerald-500 bg-gradient-to-r from-emerald-50/50 to-white dark:from-emerald-900/10 dark:to-gray-900/50' 
          : 'border-l-4 border-l-blue-500'
        }
      `}>
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4 flex-1">
            <button
              onClick={handleToggle}
              className="relative focus:outline-none"
              aria-label={task.completed ? 'Mark as incomplete' : 'Mark as complete'} // CHANGED
            >
              <div className={`
                flex items-center justify-center h-7 w-7 rounded-full border-2 
                cursor-pointer transition-all duration-200
                ${task.completed  // CHANGED: Use task.completed, not isChecked
                  ? 'bg-emerald-500 border-emerald-500 shadow-md' 
                  : 'bg-white dark:bg-gray-800 border-gray-400 dark:border-gray-500 hover:border-blue-500 dark:hover:border-blue-400'
                }
              `}>
                {task.completed && (  // CHANGED: Use task.completed, not isChecked
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 300 }}
                  >
                    <Check className="h-4 w-4 text-white" />
                  </motion.div>
                )}
              </div>
            </button>

            <div className="flex-1 min-w-0">
              <p className={`
                text-lg font-medium break-words
                ${task.completed  // CHANGED: Use task.completed, not isChecked
                  ? 'line-through text-gray-500 dark:text-gray-400' 
                  : 'text-gray-800 dark:text-gray-200'
                }
              `}>
                {task.text}
              </p>
              
              <div className="flex items-center space-x-2 mt-1">
                <Clock className="h-3 w-3 text-gray-400" />
                <span className="text-xs text-gray-500 dark:text-gray-400">
                  {new Date(task.createdAt).toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit'
                  })}
                </span>
                {task.completed && (  // CHANGED: Use task.completed, not isChecked
                  <span className="px-2 py-1 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 text-xs rounded-full">
                    Completed
                  </span>
                )}
              </div>
            </div>
          </div>

          <button
            onClick={handleDelete}
            className="p-2 text-gray-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-900/30 rounded-lg transition-all duration-200 opacity-0 group-hover:opacity-100"
            aria-label="Delete task"
          >
            <Trash2 className="h-5 w-5" />
          </button>
        </div>
      </div>
    </motion.li>
  );
};

export default TaskItem;