import { useState } from 'react'
import { IoIosArrowDown, IoIosArrowUp } from 'react-icons/io'
import { BsSun, BsMoon } from 'react-icons/bs'
import { useDarkMode } from '../hooks/useDarkMode'

interface HeaderProps {
  onMenuClick: () => void
  role: 'user' | 'admin'
  onRoleChange: (newRole: 'user' | 'admin') => void
}

export default function Header({ onMenuClick, role, onRoleChange }: HeaderProps) {
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const { isDarkMode, toggleDarkMode } = useDarkMode()

  const handleRoleChange = (newRole: 'user' | 'admin') => {
    localStorage.setItem('role', newRole)
    onRoleChange(newRole)
    setDropdownOpen(false)
  }

  return (
    <header className={`${isDarkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} border-b px-4 md:px-8 py-4 shadow-sm`}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button
            onClick={onMenuClick}
            className="md:hidden p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition"
            aria-label="Toggle menu"
          >
            <svg
              className={`w-6 h-6 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
          <div>
            <h2 className={`text-lg md:text-2xl font-bold ${isDarkMode ? 'text-gray-100' : 'text-gray-800'}`}>Welcome back!</h2>
            <p className={`${isDarkMode ? 'text-gray-400' : 'text-gray-500'} text-xs md:text-sm hidden sm:block`}>
              Role: <span className="font-semibold capitalize">{role}</span>
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 md:gap-4">
          {/* Dark Mode Toggle */}
          <button
            onClick={toggleDarkMode}
            className={`p-2 rounded-lg transition ${isDarkMode ? 'bg-gray-700 hover:bg-gray-600 text-yellow-400' : 'bg-gray-200 hover:bg-gray-300 text-gray-700'}`}
            aria-label="Toggle dark mode"
          >
            {isDarkMode ? <BsSun className="w-5 h-5" /> : <BsMoon className="w-5 h-5" />}
          </button>
         
          {/* Role Dropdown */}
          <div className="relative">
            <button
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className={`px-3 md:px-4 py-2 rounded-lg transition text-sm md:text-base font-medium capitalize flex items-center gap-2 cursor-pointer ${
                isDarkMode
                  ? 'bg-gray-700 hover:bg-gray-600 text-gray-100'
                  : 'bg-gray-200 hover:bg-gray-300 text-gray-900'
              }`}
            >
              {role}
              {dropdownOpen ? (
                <IoIosArrowUp className="w-4 h-4" />
              ) : (
                <IoIosArrowDown className="w-4 h-4" />
              )}
            </button>
            {dropdownOpen && (
              <div className={`absolute right-0 mt-2 w-32 ${isDarkMode ? 'bg-gray-700 border-gray-600' : 'bg-white border-gray-200'} border rounded-lg shadow-lg z-50 dropdown-animate`}>
                <button
                  onClick={() => handleRoleChange('user')}
                  className={`w-full text-left px-4 py-2 first:rounded-t-lg capitalize transition-colors cursor-pointer ${
                    isDarkMode
                      ? `hover:bg-gray-600 text-gray-100 ${role === 'user' ? 'bg-blue-600 text-blue-100 font-semibold' : ''}`
                      : `hover:bg-gray-100 text-gray-900 ${role === 'user' ? 'bg-blue-100 text-blue-700 font-semibold' : ''}`
                  }`}
                >
                  user
                </button>
                <button
                  onClick={() => handleRoleChange('admin')}
                  className={`w-full text-left px-4 py-2 last:rounded-b-lg capitalize transition-colors cursor-pointer ${
                    isDarkMode
                      ? `hover:bg-gray-600 text-gray-100 ${role === 'admin' ? 'bg-blue-600 text-blue-100 font-semibold' : ''}`
                      : `hover:bg-gray-100 text-gray-900 ${role === 'admin' ? 'bg-blue-100 text-blue-700 font-semibold' : ''}`
                  }`}
                >
                  admin
                </button>
              </div>
            )}
          </div>
          <div className={`w-10 h-10 ${isDarkMode ? 'bg-blue-600' : 'bg-blue-500'} rounded-full flex items-center justify-center text-white font-bold cursor-pointer shrink-0`}>
            U
          </div>
        </div>
      </div>
    </header>
  )
}
