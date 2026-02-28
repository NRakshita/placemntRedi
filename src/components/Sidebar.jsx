import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  LayoutDashboard,
  Code2,
  ClipboardCheck,
  BookOpen,
  User,
  FileSearch,
  History,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react'

const navItems = [
  { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/dashboard/analyze', icon: FileSearch, label: 'JD Analyzer' },
  { to: '/dashboard/history', icon: History, label: 'History' },
  { to: '/dashboard/practice', icon: Code2, label: 'Practice' },
  { to: '/dashboard/assessments', icon: ClipboardCheck, label: 'Assessments' },
  { to: '/dashboard/resources', icon: BookOpen, label: 'Resources' },
  { to: '/dashboard/profile', icon: User, label: 'Profile' },
]

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false)

  return (
    <motion.aside
      initial={false}
      animate={{ width: collapsed ? 72 : 256 }}
      transition={{ type: 'spring', damping: 25, stiffness: 200 }}
      className="relative flex flex-col shrink-0 overflow-hidden bg-white/80 backdrop-blur-xl border-r border-gray-200/80 shadow-lg"
    >
      {/* Header */}
      <div
        className={`flex items-center border-b border-gray-200/80 min-h-[4.5rem] ${
          collapsed ? 'justify-center p-2' : 'justify-between gap-2 p-4'
        }`}
      >
        <AnimatePresence mode="wait">
          {!collapsed ? (
            <motion.h2
              key="title"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="font-semibold text-gray-900 text-lg truncate"
            >
              Placement Prep
            </motion.h2>
          ) : null}
        </AnimatePresence>
        <button
          type="button"
          onClick={() => setCollapsed((c) => !c)}
          className="p-2 rounded-lg text-gray-500 hover:text-gray-900 hover:bg-gray-100/80 transition-colors shrink-0"
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {collapsed ? (
            <ChevronRight className="w-5 h-5" />
          ) : (
            <ChevronLeft className="w-5 h-5" />
          )}
        </button>
      </div>

      {/* Nav */}
      <nav className="flex-1 p-3 space-y-1 overflow-x-hidden">
        {navItems.map(({ to, icon: Icon, label }) => (
          <NavLink key={to} to={to} end={to === '/dashboard'}>
            {({ isActive }) => (
              <motion.span
                className="relative flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 block hover:shadow-[0_0_20px_-4px_rgba(99,102,241,0.25)]"
                whileHover={{
                  backgroundColor: isActive ? 'hsl(245, 58%, 95%)' : 'rgba(243, 244, 246, 0.9)',
                  transition: { duration: 0.15 },
                }}
                style={{
                  boxShadow: isActive ? '0 0 24px -6px hsl(245, 58%, 51%, 0.2)' : undefined,
                }}
                whileTap={{ scale: 0.98 }}
              >
                {isActive && (
                  <motion.span
                    layoutId="sidebar-active"
                    className="absolute inset-0 rounded-xl bg-primary/10 border border-primary/20"
                    initial={false}
                    transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                    style={{ boxShadow: '0 0 20px -4px hsl(245, 58%, 51%, 0.25)' }}
                  />
                )}
                <span className="relative flex items-center gap-3 min-w-0">
                  <span
                    className={`shrink-0 flex items-center justify-center w-8 h-8 rounded-lg ${
                      isActive ? 'bg-primary/15 text-primary' : 'text-gray-600'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </span>
                  <AnimatePresence mode="wait">
                    {!collapsed && (
                      <motion.span
                        key="label"
                        initial={{ opacity: 0, width: 0 }}
                        animate={{ opacity: 1, width: 'auto' }}
                        exit={{ opacity: 0, width: 0 }}
                        transition={{ duration: 0.2 }}
                        className={`truncate ${isActive ? 'text-primary font-semibold' : 'text-gray-700'}`}
                      >
                        {label}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </span>
              </motion.span>
            )}
          </NavLink>
        ))}
      </nav>
    </motion.aside>
  )
}
