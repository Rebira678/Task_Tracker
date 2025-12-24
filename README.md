# TaskFlow Pro - Premium Task Tracker

A modern, responsive task tracking application built with React, featuring dark mode, statistics dashboard, and local storage persistence.

## 🚀 Features

### ✅ Core Features
- **Add, Edit & Delete Tasks** - Full CRUD operations
- **Dark/Light Mode** - Toggle with localStorage persistence
- **Task Completion** - Mark tasks as complete/incomplete
- **Statistics Dashboard** - Real-time task analytics
- **Responsive Design** - Works on mobile, tablet, and desktop
- **Local Storage** - Data persists across browser sessions

### 🎨 UI/UX Highlights
- **Modern Glassmorphism Design** - Sleek glass-like UI elements
- **Smooth Animations** - Framer Motion transitions and micro-interactions
- **Gradient Color Scheme** - Professional blue/emerald/amber palette
- **Progress Visualization** - Interactive charts and progress bars
- **Empty States** - Beautiful illustrations for empty task lists

### 📊 Statistics Dashboard
- **Task Distribution** - Completed vs remaining tasks
- **Productivity Score** - Circular progress indicator
- **Weekly Activity** - Interactive bar chart
- **Performance Insights** - Actionable productivity tips

## 🛠️ Technology Stack

- **React 19** - Frontend framework
- **Tailwind CSS** - Styling framework
- **Framer Motion** - Animation library
- **React Router DOM** - Page navigation
- **Lucide React** - Icon library
- **Context API** - State management
- **LocalStorage** - Data persistence

## 📁 Project Structure

```
src/
├── components/
│   ├── Header.jsx      # Navigation & dark mode toggle
│   ├── TaskInput.jsx   # Add new task form
│   ├── TaskItem.jsx    # Individual task component
│   └── TaskList.jsx    # Task list with filtering
├── pages/
│   ├── Home.jsx        # Main task management page
│   └── Stats.jsx       # Statistics dashboard
├── store/
│   └── taskContent.jsx # Global state management
├── styles/
│   └── global.css      # Tailwind & custom styles
├── App.jsx            # Router configuration
└── main.jsx          # Application entry point
```

## 🚦 Getting Started

### Prerequisites
- Node.js 16+ and npm/yarn

### Installation

1. **Clone the repository**
```bash
git clone [repository-url]
cd task-tracker
```

2. **Install dependencies**
```bash
npm install
```

3. **Start development server**
```bash
npm run dev
```

4. **Open in browser**
```
http://localhost:5173
```

## 🎯 How to Use

### Adding Tasks
1. Type your task in the input field
2. Press Enter or click "Add Task"
3. Tasks appear at the top of the list

### Managing Tasks
- **Complete Task** → Click the circle checkbox
- **Delete Task** → Click the trash icon (hover to reveal)
- **Filter Tasks** → Use "All", "Active", "Completed" filters

### Viewing Statistics
1. Click the chart icon in the header
2. View real-time task analytics
3. Return to tasks with "Back to Tasks" button

### Dark Mode
- Click the sun/moon icon in header
- Preference saves automatically

## 🎨 Design System

### Colors
- **Primary**: Blue (`#3b82f6`) - Active tasks
- **Success**: Emerald (`#10b981`) - Completed tasks  
- **Warning**: Amber (`#f59e0b`) - Pending tasks
- **Accent**: Violet (`#8b5cf6`) - Statistics

### Typography
- **Headers**: Inter font family
- **Body**: System font stack
- **Monospace**: Code snippets

### Components
- **Cards**: Glassmorphism with blur effects
- **Buttons**: Gradient backgrounds with hover states
- **Inputs**: Clean borders with focus rings
- **Progress Bars**: Animated gradients

## 📱 Responsive Breakpoints

- **Mobile**: < 640px (vertical stacking)
- **Tablet**: 640px - 1024px (adaptive grid)
- **Desktop**: > 1024px (full features)

## 🔧 Configuration Files

### Tailwind Config (`tailwind.config.js`)
```javascript
{
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: 'class',
  theme: {
    extend: {
      animation: {
        'fade-in': 'fadeIn 0.3s ease-in-out',
        'slide-up': 'slideUp 0.3s ease-out',
      }
    }
  }
}
```

### Vite Config (`vite.config.js`)
```javascript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    open: true
  }
})
```

## 🧪 Testing

Run the development server:
```bash
npm run dev
```

Build for production:
```bash
npm run build
```

Preview production build:
```bash
npm run preview
```

## 📝 Code Quality

- **ESLint** - Code linting
- **Prettier** - Code formatting
- **Functional Components** - Modern React patterns
- **Custom Hooks** - Reusable logic
- **Prop Types** - Type checking (if using TypeScript)

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Deploy to Vercel/Netlify
1. Connect your Git repository
2. Set build command: `npm run build`
3. Set output directory: `dist`
4. Deploy!

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit changes
4. Push to branch
5. Open pull request

