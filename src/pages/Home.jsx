// src/pages/Home.jsx
import { motion } from 'framer-motion';
import Header from '../components/Header';
import TaskInput from '../components/TaskInput';
import TaskList from '../components/TaskList';
import { useTasks } from '../store/taskContent';
import { Target, CheckCircle, Clock } from 'lucide-react';

const Home = () => {
  const { tasks, stats } = useTasks();

  const StatBadge = ({ icon: Icon, label, value, color, bgColor }) => (
    <div className={`${bgColor} rounded-lg p-3 flex items-center space-x-3`}>
      <div className={`p-2 rounded-lg ${color}`}>
        <Icon className="h-5 w-5 text-white" />
      </div>
      <div>
        <div className="text-2xl font-bold">{value}</div>
        <div className="text-sm opacity-80">{label}</div>
      </div>
    </div>
  );

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900"
    >
      <div className="max-w-6xl mx-auto px-4 py-8">
        <Header />
        
        {/* Stats Summary */}
        {tasks.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8 grid grid-cols-1 md:grid-cols-3 gap-4"
          >
            <StatBadge
              icon={Target}
              label="Total Tasks"
              value={stats.total}
              color="bg-gradient-to-br from-blue-500 to-blue-600"
              bgColor="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/30 dark:to-blue-800/30"
            />
            <StatBadge
              icon={CheckCircle}
              label="Completed"
              value={stats.completed}
              color="bg-gradient-to-br from-emerald-500 to-emerald-600"
              bgColor="bg-gradient-to-br from-emerald-50 to-emerald-100 dark:from-emerald-900/30 dark:to-emerald-800/30"
            />
            <StatBadge
              icon={Clock}
              label="Remaining"
              value={stats.remaining}
              color="bg-gradient-to-br from-amber-500 to-amber-600"
              bgColor="bg-gradient-to-br from-amber-50 to-amber-100 dark:from-amber-900/30 dark:to-amber-800/30"
            />
          </motion.div>
        )}

        {/* Progress Bar */}
        {tasks.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="mb-8"
          >
            <div className="flex justify-between text-sm mb-2">
              <span className="font-medium text-gray-700 dark:text-gray-300">
                Progress: {Math.round(stats.progress)}%
              </span>
              <span className="text-gray-500">
                {stats.completed} of {stats.total} tasks
              </span>
            </div>
            <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${stats.progress}%` }}
                transition={{ duration: 1, delay: 0.3 }}
                className="h-full bg-gradient-to-r from-blue-500 via-emerald-500 to-emerald-600 rounded-full"
              />
            </div>
          </motion.div>
        )}
        
        <main className="space-y-6">
          <TaskInput />
          <TaskList />
        </main>

        {tasks.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mt-8 text-center"
          >
            <div className="inline-flex items-center space-x-6 px-6 py-4 bg-white dark:bg-gray-800 rounded-xl shadow-lg">
              <div className="text-center">
                <div className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-blue-800 dark:from-blue-400 dark:to-blue-300 bg-clip-text text-transparent">
                  {stats.remaining}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400 mt-1">To Do</div>
              </div>
              <div className="h-10 w-px bg-gradient-to-b from-transparent via-gray-300 to-transparent dark:via-gray-600"></div>
              <div className="text-center">
                <div className="text-3xl font-bold bg-gradient-to-r from-emerald-600 to-emerald-800 dark:from-emerald-400 dark:to-emerald-300 bg-clip-text text-transparent">
                  {stats.completed}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400 mt-1">Done</div>
              </div>
              <div className="h-10 w-px bg-gradient-to-b from-transparent via-gray-300 to-transparent dark:via-gray-600"></div>
              <div className="text-center">
                <div className="text-3xl font-bold bg-gradient-to-r from-violet-600 to-violet-800 dark:from-violet-400 dark:to-violet-300 bg-clip-text text-transparent">
                  {stats.total}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400 mt-1">Total</div>
              </div>
            </div>
            <p className="mt-4 text-sm text-gray-500 dark:text-gray-400">
              {stats.completed === stats.total ? '🎉 All tasks completed! Amazing work!' : '✨ Keep up the great work!'}
            </p>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
};


export default Home;