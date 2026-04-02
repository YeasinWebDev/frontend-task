
import { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import Header from './components/Header'
import Sidebar from './components/Sidebar'
import DashboardPage from './pages/DashboardPage'
import TransactionsPage from './pages/TransactionsPage'
import InsightsPage from './pages/InsightsPage'
import { DarkModeProvider } from './context/DarkModeContext'
import { useDarkMode } from './hooks/useDarkMode'


function AppContent() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [role, setRole] = useState(localStorage.getItem('role') || 'user')
  const { isDarkMode } = useDarkMode()

  useEffect(() => {
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === 'role' && e.newValue) {
        setRole(e.newValue)
      }
    }

    window.addEventListener('storage', handleStorageChange)
    return () => window.removeEventListener('storage', handleStorageChange)
  }, [])
 
  return (
    <div className={`flex h-screen ${isDarkMode ? 'bg-gray-800' : 'bg-gray-100'} overflow-hidden`}>
      {/* Mobile backdrop */}
      {sidebarOpen && (
        <div
          className={`fixed inset-0 ${isDarkMode ? 'bg-black/60' : 'bg-black/40'} bg-opacity-50 z-30 md:hidden`}
          onClick={() => setSidebarOpen(false)}
        />
      )}
      <Sidebar isOpen={sidebarOpen} onCloseMobile={() => setSidebarOpen(false)} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header
          onMenuClick={() => setSidebarOpen(!sidebarOpen)}
          role={role as 'user' | 'admin'}
          onRoleChange={setRole}
        />
        <Routes>
          <Route path="/" element={<DashboardPage />} />
          <Route path="/transactions" element={<TransactionsPage />} />
          <Route path="/insights" element={<InsightsPage />} />
        </Routes>
      </div>
    </div>
  )
}

function App() {
  return (
    <DarkModeProvider>
      <Router>
        <Toaster position="top-right" />
        <AppContent />
      </Router>
    </DarkModeProvider>
  )
}

export default App
