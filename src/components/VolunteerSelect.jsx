import React, { useState } from 'react'
import { Check, ChevronDown, User } from 'lucide-react'
import { useApp } from '../context/AppContext'

export default function VolunteerSelect({ 
  shiftId, 
  onAssign, 
  onUnassign,
  disabled = false 
}) {
  const { volunteers, shifts } = useApp()
  const [isOpen, setIsOpen] = useState(false)
  
  const shift = shifts.find(s => s.id === shiftId)
  const assignedVolunteers = shift?.assignedVolunteers || []
  const availableSlots = shift ? shift.slots - assignedVolunteers.length : 0
  
  const handleAssign = (volunteerId) => {
    if (availableSlots > 0 && !assignedVolunteers.includes(volunteerId)) {
      onAssign(volunteerId)
    }
    setIsOpen(false)
  }

  const handleUnassign = (volunteerId) => {
    onUnassign(volunteerId)
  }

  const getVolunteerById = (id) => volunteers.find(v => v.id === id)

  return (
    <div className="space-y-4">
      {/* Assigned Volunteers */}
      <div>
        <h4 className="text-sm font-medium text-gray-700 mb-2">
          Voluntarios Asignados ({assignedVolunteers.length}/{shift?.slots || 0})
        </h4>
        
        {assignedVolunteers.length === 0 ? (
          <p className="text-sm text-gray-500 italic">No hay voluntarios asignados</p>
        ) : (
          <div className="space-y-2">
            {assignedVolunteers.map(volunteerId => {
              const volunteer = getVolunteerById(volunteerId)
              if (!volunteer) return null
              
              return (
                <div 
                  key={volunteerId}
                  className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                >
                  <div className="flex items-center">
                    <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center">
                      <User className="w-4 h-4 text-primary-500" />
                    </div>
                    <div className="ml-3">
                      <p className="text-sm font-medium text-gray-900">{volunteer.name}</p>
                      <p className="text-xs text-gray-500">{volunteer.email}</p>
                    </div>
                  </div>
                  
                  {!disabled && (
                    <button
                      onClick={() => handleUnassign(volunteerId)}
                      className="text-red-600 hover:text-red-700 text-sm font-medium transition-colors duration-180"
                    >
                      Quitar
                    </button>
                  )}
                </div>
              )
            })}
          </div>
        )}
      </div>

      {/* Add Volunteer Dropdown */}
      {!disabled && availableSlots > 0 && (
        <div className="relative">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="w-full flex items-center justify-between p-3 border border-gray-300 rounded-lg hover:border-secondary-500 focus:outline-none focus:ring-2 focus:ring-secondary-500 focus:border-transparent transition-all duration-180"
          >
            <span className="text-sm text-gray-700">
              Asignar voluntario ({availableSlots} espacios disponibles)
            </span>
            <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform duration-180 ${isOpen ? 'rotate-180' : ''}`} />
          </button>

          {isOpen && (
            <div className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg max-h-60 overflow-y-auto">
              {volunteers
                .filter(volunteer => 
                  volunteer.status === 'active' && 
                  !assignedVolunteers.includes(volunteer.id)
                )
                .map(volunteer => (
                  <button
                    key={volunteer.id}
                    onClick={() => handleAssign(volunteer.id)}
                    className="w-full flex items-center p-3 hover:bg-gray-50 transition-colors duration-180 text-left"
                  >
                    <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center">
                      <User className="w-4 h-4 text-primary-500" />
                    </div>
                    <div className="ml-3 flex-1">
                      <p className="text-sm font-medium text-gray-900">{volunteer.name}</p>
                      <p className="text-xs text-gray-500">{volunteer.email}</p>
                      {volunteer.skills && volunteer.skills.length > 0 && (
                        <p className="text-xs text-secondary-600 mt-1">
                          {volunteer.skills.join(', ')}
                        </p>
                      )}
                    </div>
                  </button>
                ))
              }
              
              {volunteers.filter(v => v.status === 'active' && !assignedVolunteers.includes(v.id)).length === 0 && (
                <div className="p-3 text-sm text-gray-500 text-center">
                  No hay voluntarios disponibles
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {availableSlots === 0 && !disabled && (
        <p className="text-sm text-amber-600 bg-amber-50 p-3 rounded-lg">
          Este turno está completo. No se pueden asignar más voluntarios.
        </p>
      )}
    </div>
  )
}