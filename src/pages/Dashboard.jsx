import React from 'react'
import { Calendar, Users, Clock, RefreshCw, TrendingUp, AlertCircle } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { format, isToday, isTomorrow, parseISO } from 'date-fns'
import { es } from 'date-fns/locale'

export default function Dashboard() {
  const { events, volunteers, shifts, swapRequests } = useApp()

  // Calculate statistics
  const activeEvents = events.filter(e => e.status === 'active').length
  const activeVolunteers = volunteers.filter(v => v.status === 'active').length
  const totalShifts = shifts.length
  const pendingSwaps = swapRequests.filter(r => r.status === 'pending').length

  // Get upcoming events
  const upcomingEvents = events
    .filter(e => e.status === 'active')
    .sort((a, b) => new Date(a.date) - new Date(b.date))
    .slice(0, 3)

  // Get recent swap requests
  const recentSwaps = swapRequests
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 3)

  const getVolunteerName = (id) => {
    const volunteer = volunteers.find(v => v.id === id)
    return volunteer ? volunteer.name : 'Voluntario no encontrado'
  }

  const getEventName = (shiftId) => {
    const shift = shifts.find(s => s.id === shiftId)
    if (!shift) return 'Evento no encontrado'
    const event = events.find(e => e.id === shift.eventId)
    return event ? event.name : 'Evento no encontrado'
  }

  const formatEventDate = (dateString) => {
    const date = parseISO(dateString)
    if (isToday(date)) return 'Hoy'
    if (isTomorrow(date)) return 'Mañana'
    return format(date, 'dd MMM', { locale: es })
  }

  const stats = [
    {
      name: 'Eventos Activos',
      value: activeEvents,
      icon: Calendar,
      color: 'text-primary-500',
      bgColor: 'bg-primary-50'
    },
    {
      name: 'Voluntarios Activos',
      value: activeVolunteers,
      icon: Users,
      color: 'text-secondary-500',
      bgColor: 'bg-secondary-50'
    },
    {
      name: 'Turnos Totales',
      value: totalShifts,
      icon: Clock,
      color: 'text-accent-600',
      bgColor: 'bg-accent-50'
    },
    {
      name: 'Intercambios Pendientes',
      value: pendingSwaps,
      icon: RefreshCw,
      color: 'text-orange-500',
      bgColor: 'bg-orange-50'
    }
  ]

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-display font-bold text-text">Dashboard</h1>
        <p className="text-gray-600 mt-2">
          Resumen general del sistema de gestión de voluntarios
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <div key={stat.name} className="card">
              <div className="flex items-center">
                <div className={`p-3 rounded-lg ${stat.bgColor}`}>
                  <Icon className={`w-6 h-6 ${stat.color}`} />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">{stat.name}</p>
                  <p className="text-2xl font-bold text-text">{stat.value}</p>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Upcoming Events */}
        <div className="card">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-display font-semibold text-text">
              Próximos Eventos
            </h2>
            <Calendar className="w-5 h-5 text-gray-400" />
          </div>
          
          <div className="space-y-4">
            {upcomingEvents.length === 0 ? (
              <p className="text-gray-500 text-center py-8">
                No hay eventos próximos programados
              </p>
            ) : (
              upcomingEvents.map((event) => (
                <div 
                  key={event.id}
                  className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors duration-180"
                >
                  <div>
                    <h3 className="font-medium text-text">{event.name}</h3>
                    <p className="text-sm text-gray-600">{event.location}</p>
                    <p className="text-sm text-gray-500">
                      {event.startTime} - {event.endTime}
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary-100 text-primary-800">
                      {formatEventDate(event.date)}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Recent Swap Requests */}
        <div className="card">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-display font-semibold text-text">
              Solicitudes de Intercambio
            </h2>
            <RefreshCw className="w-5 h-5 text-gray-400" />
          </div>
          
          <div className="space-y-4">
            {recentSwaps.length === 0 ? (
              <p className="text-gray-500 text-center py-8">
                No hay solicitudes de intercambio
              </p>
            ) : (
              recentSwaps.map((swap) => (
                <div 
                  key={swap.id}
                  className="flex items-center justify-between p-4 bg-gray-50 rounded-lg"
                >
                  <div>
                    <h3 className="font-medium text-text">
                      {getVolunteerName(swap.requesterId)}
                    </h3>
                    <p className="text-sm text-gray-600">
                      {getEventName(swap.shiftId)}
                    </p>
                    <p className="text-sm text-gray-500">{swap.reason}</p>
                  </div>
                  <div className="text-right">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      swap.status === 'pending' 
                        ? 'bg-yellow-100 text-yellow-800'
                        : swap.status === 'approved'
                        ? 'bg-green-100 text-green-800'
                        : 'bg-red-100 text-red-800'
                    }`}>
                      {swap.status === 'pending' ? 'Pendiente' : 
                       swap.status === 'approved' ? 'Aprobado' : 'Rechazado'}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="card">
        <h2 className="text-xl font-display font-semibold text-text mb-6">
          Acciones Rápidas
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button className="flex items-center p-4 border border-gray-200 rounded-lg hover:border-primary-500 hover:bg-primary-50 transition-all duration-180 group">
            <Calendar className="w-8 h-8 text-primary-500 group-hover:text-primary-600" />
            <div className="ml-4 text-left">
              <h3 className="font-medium text-text">Crear Evento</h3>
              <p className="text-sm text-gray-600">Programar un nuevo evento</p>
            </div>
          </button>
          
          <button className="flex items-center p-4 border border-gray-200 rounded-lg hover:border-secondary-500 hover:bg-secondary-50 transition-all duration-180 group">
            <Users className="w-8 h-8 text-secondary-500 group-hover:text-secondary-600" />
            <div className="ml-4 text-left">
              <h3 className="font-medium text-text">Registrar Voluntario</h3>
              <p className="text-sm text-gray-600">Añadir nuevo voluntario</p>
            </div>
          </button>
          
          <button className="flex items-center p-4 border border-gray-200 rounded-lg hover:border-accent-500 hover:bg-accent-50 transition-all duration-180 group">
            <Clock className="w-8 h-8 text-accent-600 group-hover:text-accent-700" />
            <div className="ml-4 text-left">
              <h3 className="font-medium text-text">Crear Turno</h3>
              <p className="text-sm text-gray-600">Definir nuevo turno</p>
            </div>
          </button>
        </div>
      </div>

      {/* Alerts */}
      {pendingSwaps > 0 && (
        <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
          <div className="flex items-center">
            <AlertCircle className="w-5 h-5 text-orange-500" />
            <div className="ml-3">
              <h3 className="text-sm font-medium text-orange-800">
                Atención requerida
              </h3>
              <p className="text-sm text-orange-700 mt-1">
                Tienes {pendingSwaps} solicitud{pendingSwaps !== 1 ? 'es' : ''} de intercambio pendiente{pendingSwaps !== 1 ? 's' : ''} por revisar.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}