// src/pages/Stats.jsx
import { motion } from 'framer-motion';
import { 
  BarChart3, TrendingUp, CheckCircle, Clock, Target, 
  Calendar, Award, ArrowLeft, CheckSquare, Square 
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTasks } from '../store/taskContent';
import Header from '../components/Header';
import { useState } from 'react';

const Stats = () => {
  const { stats, tasks } = useTasks();
  const [timeFilter, setTimeFilter] = useState('all');

  const StatCard = ({ icon: Icon, title, value, color, description }) => (
    <motion.div
      whileHover={{ y: -5, scale: 1.02 }}
      className="bg-gradient-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-900 rounded-2xl p-6 shadow-lg border border-gray-100 dark:border-gray-700"
    >
      <div className="flex items-center justify-between mb-4">
        <div className={`p-3 rounded-xl ${color} shadow-md`}>
          <Icon className="h-6 w-6 text-white" />
        </div>
        <span className="text-3xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">
          {value}
        </span>
      </div>
      <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">{title}</h3>
      <p className="text-sm text-gray-600 dark:text-gray-400">{description}</p>
    </motion.div>
  );

  const CompletionChart = () => {
    const daysOfWeek = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    
    // Generate some mock data for the chart
    const chartData = daysOfWeek.map(() => 20 + Math.random() * 60);
    
    return (
      <div className="bg-gradient-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-900 rounded-2xl p-6 shadow-lg border border-gray-100 dark:border-gray-700">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-2">
            <TrendingUp className="h-5 w-5 text-blue-500" />
            <h3 className="font-semibold text-gray-800 dark:text-gray-200">Weekly Activity</h3>
          </div>
          <select 
            value={timeFilter}
            onChange={(e) => setTimeFilter(e.target.value)}
            className="px-3 py-1 bg-gray-100 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">All Time</option>
            <option value="week">This Week</option>
            <option value="month">This Month</option>
          </select>
        </div>
        
        <div className="flex items-end justify-between h-32">
          {daysOfWeek.map((day, index) => (
            <div key={day} className="flex flex-col items-center">
              <motion.div 
                initial={{ height: 0 }}
                animate={{ height: `${chartData[index]}%` }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="w-8 bg-gradient-to-t from-blue-400 to-blue-500 rounded-t-lg transition-all duration-300 hover:from-blue-500 hover:to-blue-600 shadow-md"
              />
              <span className="mt-2 text-sm text-gray-600 dark:text-gray-400">{day}</span>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const ProductivityScore = () => {
    const score = stats.total > 0 ? Math.round((stats.completed / stats.total) * 100) : 0;
    
    const getScoreColor = (score) => {
      if (score >= 80) return 'text-emerald-500';
      if (score >= 60) return 'text-amber-500';
      if (score >= 40) return 'text-orange-500';
      return 'text-rose-500';
    };
    
    const getScoreMessage = (score) => {
      if (score >= 80) return 'Excellent work! 🚀';
      if (score >= 60) return 'Good progress! 👍';
      if (score >= 40) return 'Keep going! 💪';
      return 'Time to get started!';
    };

    return (
      <div className="bg-gradient-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-900 rounded-2xl p-6 shadow-lg border border-gray-100 dark:border-gray-700">
        <div className="flex items-center space-x-2 mb-4">
          <Award className="h-5 w-5 text-amber-500" />
          <h3 className="font-semibold text-gray-800 dark:text-gray-200">Productivity Score</h3>
        </div>
        
        <div className="relative h-32 w-32 mx-auto mb-4">
          <svg className="w-full h-full" viewBox="0 0 100 100">
            <circle
              cx="50"
              cy="50"
              r="40"
              fill="none"
              stroke="#e5e7eb"
              strokeWidth="8"
              className="dark:stroke-gray-700"
            />
            <motion.circle
              cx="50"
              cy="50"
              r="40"
              fill="none"
              stroke="url(#gradient)"
              strokeWidth="8"
              strokeLinecap="round"
              initial={{ strokeDashoffset: 251 }}
              animate={{ strokeDashoffset: 251 - (251 * score) / 100 }}
              transition={{ duration: 1, delay: 0.5 }}
              strokeDasharray="251"
              transform="rotate(-90 50 50)"
            />
            <defs>
              <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#3b82f6" />
                <stop offset="50%" stopColor="#10b981" />
                <stop offset="100%" stopColor="#8b5cf6" />
              </linearGradient>
            </defs>
          </svg>
          <div className="absolute inset-0 flex items-center justify-center flex-col">
            <span className={`text-3xl font-bold ${getScoreColor(score)}`}>{score}</span>
            <span className="text-sm text-gray-600 dark:text-gray-400">/100</span>
          </div>
        </div>
        
        <p className="text-center text-gray-600 dark:text-gray-400">
          {getScoreMessage(score)}
        </p>
      </div>
    );
  };

  const RecentTasks = () => {
    const recentTasks = [...tasks]
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      .slice(0, 5);

    if (recentTasks.length === 0) {
      return (
        <div className="bg-gradient-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-900 rounded-2xl p-6 shadow-lg border border-gray-100 dark:border-gray-700">
          <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-4">Recent Tasks</h3>
          <p className="text-gray-600 dark:text-gray-400 text-center py-4">
            No tasks yet. Add some tasks to see them here!
          </p>
        </div>
      );
    }

    return (
      <div className="bg-gradient-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-900 rounded-2xl p-6 shadow-lg border border-gray-100 dark:border-gray-700">
        <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-4">Recent Tasks</h3>
        <div className="space-y-3">
          {recentTasks.map((task, index) => (
            <motion.div
              key={task.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="flex items-center justify-between p-3 rounded-lg bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            >
              <div className="flex items-center space-x-3">
                {task.completed ? (
                  <CheckSquare className="h-4 w-4 text-emerald-500" />
                ) : (
                  <Square className="h-4 w-4 text-gray-400" />
                )}
                <span className={`${task.completed ? 'line-through text-gray-500' : 'text-gray-800 dark:text-gray-300'}`}>
                  {task.text.length > 30 ? task.text.substring(0, 30) + '...' : task.text}
                </span>
              </div>
              <span className="text-sm text-gray-600 dark:text-gray-400">
                {new Date(task.createdAt).toLocaleDateString('en-US', { 
                  month: 'short', 
                  day: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit'
                })}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    );
  };

  const TaskDistribution = () => {
    return (
      <div className="bg-gradient-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-900 rounded-2xl p-6 shadow-lg border border-gray-100 dark:border-gray-700">
        <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-4">Task Distribution</h3>
        <div className="space-y-4">
          <div>
            <div className="flex justify-between text-sm mb-1">
              <span className="text-gray-700 dark:text-gray-300">Completed</span>
              <span className="font-medium text-gray-800 dark:text-gray-200">{stats.completed}</span>
            </div>
            <div className="h-2 rounded-full bg-gray-200 dark:bg-gray-700 overflow-hidden shadow-inner">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${stats.progress}%` }}
                transition={{ duration: 1, delay: 0.3 }}
                className="h-full bg-gradient-to-r from-emerald-400 via-emerald-500 to-emerald-600 rounded-full shadow"
              />
            </div>
          </div>
          
          <div>
            <div className="flex justify-between text-sm mb-1">
              <span className="text-gray-700 dark:text-gray-300">Remaining</span>
              <span className="font-medium text-gray-800 dark:text-gray-200">{stats.remaining}</span>
            </div>
            <div className="h-2 rounded-full bg-gray-200 dark:bg-gray-700 overflow-hidden shadow-inner">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${stats.remaining > 0 ? (stats.remaining / stats.total) * 100 : 0}%` }}
                transition={{ duration: 1, delay: 0.5 }}
                className="h-full bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 rounded-full shadow"
              />
            </div>
          </div>
        </div>
        
        <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
          <h4 className="font-semibold text-gray-800 dark:text-gray-200 mb-3">Performance Insights</h4>
          <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
            <li className="flex items-center space-x-2">
              <div className="h-2 w-2 rounded-full bg-emerald-500 shadow"></div>
              <span>Completion rate: {stats.total > 0 ? Math.round(stats.progress) : 0}%</span>
            </li>
            <li className="flex items-center space-x-2">
              <div className="h-2 w-2 rounded-full bg-blue-500 shadow"></div>
              <span>Average tasks per session: {Math.max(1, Math.round(stats.total / 3))}</span>
            </li>
            <li className="flex items-center space-x-2">
              <div className="h-2 w-2 rounded-full bg-violet-500 shadow"></div>
              <span>Productivity: {stats.completed > 0 ? 'Good' : 'Getting started'}</span>
            </li>
          </ul>
        </div>
      </div>
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900"
    >
      <div className="max-w-6xl mx-auto px-4 py-8">
        <Header />
        
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="mb-8"
        >
          <Link
            to="/"
            className="inline-flex items-center space-x-2 text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors duration-200"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Tasks</span>
          </Link>
          
          <div className="flex items-center space-x-3 mt-4">
            <BarChart3 className="h-8 w-8 text-blue-500" />
            <h1 className="text-3xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">
              Statistics Dashboard
            </h1>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard
            icon={Target}
            title="Total Tasks"
            value={stats.total}
            color="bg-gradient-to-br from-blue-500 to-blue-600"
            description="All tasks created"
          />
          
          <StatCard
            icon={CheckCircle}
            title="Completed"
            value={stats.completed}
            color="bg-gradient-to-br from-emerald-500 to-emerald-600"
            description="Tasks finished"
          />
          
          <StatCard
            icon={Clock}
            title="Remaining"
            value={stats.remaining}
            color="bg-gradient-to-br from-amber-500 to-amber-600"
            description="Tasks to complete"
          />
          
          <StatCard
            icon={Calendar}
            title="Completion Rate"
            value={`${stats.total > 0 ? Math.round(stats.progress) : 0}%`}
            color="bg-gradient-to-br from-violet-500 to-violet-600"
            description="Overall progress"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <CompletionChart />
          <ProductivityScore />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <RecentTasks />
          <TaskDistribution />
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-8 text-center text-sm text-gray-600 dark:text-gray-400"
        >
          <p>Statistics update in real-time • Last updated: {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default Stats;