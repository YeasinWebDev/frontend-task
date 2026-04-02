import { Link, useLocation } from 'react-router-dom'
import { useDarkMode } from '../hooks/useDarkMode'

interface SidebarProps {
  isOpen: boolean
  onCloseMobile: () => void
}

export default function Sidebar({ isOpen, onCloseMobile }: SidebarProps) {
  const location = useLocation()
  const { isDarkMode } = useDarkMode()
  
  const menuItems = [
    {label: 'Dashboard', path: '/' },
    {label: 'Transactions', path: '/transactions' },
    {label: 'Insights', path: '/insights' },
  ]

  return (
    <aside
      className={`${
        isOpen ? 'translate-x-0' : '-translate-x-full'
      } md:translate-x-0 w-64 ${isDarkMode ? 'bg-gray-900 border-gray-700' : 'bg-gray-800'} text-white shadow-lg transition-transform duration-300 fixed md:static inset-y-0 left-0 z-40 md:z-auto flex flex-col overflow-hidden`}
    >
      <div className={`p-6 border-b ${isDarkMode ? 'border-gray-700' : 'border-gray-700'}`}>
        <h1 className="text-2xl font-bold whitespace-nowrap">FinApp</h1>
      </div>
      <nav className="p-4 overflow-y-auto flex-1">
        {menuItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            onClick={onCloseMobile}
            className={`w-full block text-left px-4 py-3 rounded-lg mb-2 transition-colors whitespace-nowrap ${
              location.pathname === item.path
                ? 'bg-blue-600 text-white'
                : `${isDarkMode ? 'text-gray-300 hover:bg-gray-800' : 'text-gray-300 hover:bg-gray-700'}`
            }`}
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </aside>
  )
}
