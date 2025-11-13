import React from 'react'
import { Link, useLocation } from 'react-router-dom'

const Sidebar = ({ isOpen, setIsOpen }) => {
  const location = useLocation()

  const menuItems = [
    { path: '/dashboard', label: 'Dashboard', icon: '📊' },
    { path: '/clients', label: 'Clients', icon: '👥' },
    { path: '/conversations', label: 'Conversations', icon: '💬' },
    { path: '/meetings', label: 'Meetings', icon: '📅' },
    { path: '/settings', label: 'Settings', icon: '⚙️' }
  ]

  return (
    <aside className={`fixed left-0 top-0 h-full bg-gradient-to-b from-blue-600 to-blue-800 text-white transition-all duration-300 z-20 ${isOpen ? 'w-64' : 'w-20'}`}>
      <div className="flex items-center justify-between p-6">
        {isOpen && <h2 className="text-xl font-bold">Town Capital</h2>}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="p-2 rounded-lg hover:bg-blue-700 transition-colors"
        >
          {isOpen ? '◀' : '▶'}
        </button>
      </div>

      <nav className="mt-8">
        {menuItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`flex items-center px-6 py-4 transition-colors ${
              location.pathname === item.path
                ? 'bg-blue-700 border-l-4 border-white'
                : 'hover:bg-blue-700'
            }`}
          >
            <span className="text-2xl">{item.icon}</span>
            {isOpen && <span className="ml-4 font-medium">{item.label}</span>}
          </Link>
        ))}
      </nav>

      {isOpen && (
        <div className="absolute bottom-0 left-0 right-0 p-6 border-t border-blue-700">
          <p className="text-sm text-blue-200">AI Chatbot v1.0</p>
          <p className="text-xs text-blue-300 mt-1">Powered by OpenAI</p>
        </div>
      )}
    </aside>
  )
}

export default Sidebar
