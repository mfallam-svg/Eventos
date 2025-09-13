import React, { useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import Sidebar from './components/Sidebar'
import MobileMenu from './components/MobileMenu'
import Dashboard from './pages/Dashboard'
import Events from './pages/Events'
import Volunteers from './pages/Volunteers'
import Shifts from './pages/Shifts'
import SwapRequests from './pages/SwapRequests'
import { AppProvider } from './context/AppContext'

function App() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  return (
    <AppProvider>
      <Router>
        <div className="min-h-screen bg-background">
          <Toaster 
            position="top-right"
            toastOptions={{
              duration: 4000,
              style: {
                background: '#fff',
                color: '#111827',
                border: '1px solid #e5e7eb',
                borderRadius: '8px',
                fontSize: '14px',
                fontFamily: 'Inter, sans-serif'
              }
            }}
          />
          
          {/* Desktop Sidebar */}
          <div className="hidden lg:block">
            <Sidebar />
          </div>
          
          {/* Mobile Menu */}
          <MobileMenu 
            isOpen={isMobileMenuOpen} 
            onClose={() => setIsMobileMenuOpen(false)} 
          />
          
          {/* Main Content */}
          <div className="lg:ml-64">
            {/* Mobile Header */}
            <div className="lg:hidden bg-white border-b border-gray-200 px-4 py-3">
              <div className="flex items-center justify-between">
                <h1 className="text-xl font-display font-semibold text-primary-500">
                  Gestor de Voluntarios
                </h1>
                <button
                  onClick={() => setIsMobileMenuOpen(true)}
                  className="p-2 rounded-lg hover:bg-gray-100 transition-colors duration-180"
                  aria-label="Abrir menú"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                </button>
              </div>
            </div>
            
            {/* Page Content */}
            <main className="p-4 lg:p-8">
              <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/eventos" element={<Events />} />
                <Route path="/voluntarios" element={<Volunteers />} />
                <Route path="/turnos" element={<Shifts />} />
                <Route path="/intercambios" element={<SwapRequests />} />
              </Routes>
            </main>
          </div>
        </div>
      </Router>
    </AppProvider>
  )
}

export default App