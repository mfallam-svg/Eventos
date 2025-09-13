import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { 
  Home, 
  Calendar, 
  Users, 
  Clock, 
  RefreshCw,
  Settings,
  LogOut,
  X
} from 'lucide-react'

const navigation = [
  { name: 'Dashboard', href: '/', icon: Home },
  { name: 'Eventos', href: '/eventos', icon: Calendar },
  { name: 'Voluntarios', href: '/voluntarios', icon: Users },
  { name: 'Turnos', href: '/turnos', icon: Clock },
  { name: 'Intercambios', href: '/intercambios', icon: RefreshCw },
]

export default function MobileMenu({ isOpen, onClose }) {
  const location = useLocation()

  if (!isOpen) return null

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 z-40 bg-black bg-opacity-50 lg:hidden"
        onClick={onClose}
        aria-hidden="true"
      />
      
      {/* Menu */}
      <div className="fixed inset-y-0 left-0 z-50 w-64 bg-white border-r border-gray-200 lg:hidden transform transition-transform duration-260">
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-6 border-b border-gray-200">
            <div className="flex items-center">
              <div className="w-8 h-8 bg-primary-500 rounded-lg flex items-center justify-center">
                <Calendar className="w-5 h-5 text-white" />
              </div>
              <div className="ml-3">
                <h1 className="text-lg font-display font-semibold text-primary-500">
                  Gestor de Voluntarios
                </h1>
                <p className="text-sm text-gray-500">Coordinador Iglesia</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-lg hover:bg-gray-100 transition-colors duration-180"
              aria-label="Cerrar menú"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-4 py-6 space-y-2">
            {navigation.map((item) => {
              const isActive = location.pathname === item.href
              const Icon = item.icon
              
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  onClick={onClose}
                  className={`sidebar-item ${isActive ? 'active' : ''}`}
                  aria-current={isActive ? 'page' : undefined}
                >
                  <Icon className="w-5 h-5 mr-3" />
                  <span className="font-medium">{item.name}</span>
                </Link>
              )
            })}
          </nav>

          {/* Bottom 
          <div className="px-4 py-4 border-t border-gray-200">
            <button className="sidebar-item w-full">
              <Settings className="w-5 h-5 mr-3" />
              <span className="font-medium">Configuración</span>
            </button>
            <button className="sidebar-item w-full text-red-600 hover:text-red-700 hover:bg-red-50">
              <LogOut className="w-5 h-5 mr-3" />
              <span className="font-medium">Cerrar Sesión</span>
            </button>
          </div>
          Actions */      
          }
          
        </div>
      </div>
    </>
  )
}