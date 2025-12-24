// src/store/taskContent.jsx
import React, { createContext, useState, useEffect, useContext } from 'react';

const TaskContext = createContext();

export const useTasks = () => {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error('useTasks must be used within a TaskProvider');
  }
  return context;
};

export const TaskProvider = ({ children }) => {
  const [tasks, setTasks] = useState(() => {
    // Load from localStorage immediately
    if (typeof window !== 'undefined') {
      const savedTasks = localStorage.getItem('tasks');
      if (savedTasks) {
        try {
          return JSON.parse(savedTasks);
        } catch {
          return [];
        }
      }
    }
    return [];
  });
  
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('darkMode');
    return saved ? JSON.parse(saved) : false;
  });

  // Save tasks to localStorage whenever tasks change
  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  // Save dark mode preference
  useEffect(() => {
    localStorage.setItem('darkMode', JSON.stringify(darkMode));
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const addTask = (text) => {
    if (!text.trim()) return;
    
    const newTask = {
      id: Date.now().toString(),
      text: text.trim(),
      completed: false,
      createdAt: new Date().toISOString(),
    };
    
    setTasks(prevTasks => [newTask, ...prevTasks]); // Fixed: use functional update
  };

  const toggleTask = (id) => {
    console.log('🎯 Toggling task:', id); // Debug log
    
    // FIXED: Use functional update to get latest state
    setTasks(prevTasks => 
      prevTasks.map(task =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const deleteTask = (id) => {
    setTasks(prevTasks => prevTasks.filter(task => task.id !== id)); // Fixed
  };

  const clearCompleted = () => {
    setTasks(prevTasks => prevTasks.filter(task => !task.completed)); // Fixed
  };

  const stats = {
    total: tasks.length,
    completed: tasks.filter(task => task.completed).length,
    remaining: tasks.filter(task => !task.completed).length,
    progress: tasks.length > 0 ? 
      (tasks.filter(task => task.completed).length / tasks.length) * 100 : 0,
  };

  return (
    <TaskContext.Provider value={{
      tasks,
      addTask,
      toggleTask,
      deleteTask,
      clearCompleted,
      stats,
      darkMode,
      setDarkMode,
    }}>
      {children}
    </TaskContext.Provider>
  );
};