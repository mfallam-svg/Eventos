import React, { useState } from 'react'
import { Plus, Clock, Users, Edit, Trash2, UserPlus } from 'lucide-react'
import { useApp } from '../context/AppContext'
import Modal from '../components/Modal'
import VolunteerSelect from '../components/VolunteerSelect'
import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast'

export default function Shifts() {
  const { shifts, events, volunteers, dispatch } = useApp()
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingShift, setEditingShift] = useState(null)
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(null)
  const [showAssignModal, setShowAssignModal] = useState(null)
  const [filterEvent, setFilterEvent] = useState('all')

  const { register, handleSubmit, reset, formState: { errors } } = useForm()

  const handleCreateShift = (data) => {
    dispatch({ type: 'ADD_SHIFT', payload: { ...data, slots: parseInt(data.slots) } })
    toast.success('Turno creado exitosamente')
    setIsModalOpen(false)
    reset()
  }

  const handleUpdateShift = (data) => {
    dispatch({ 
      type: 'UPDATE_SHIFT', 
      payload: { 
        ...data, 
        id: editingShift.id, 
        slots: parseInt(data.slots),
        assignedVolunteers: editingShift.assignedVolunteers || []
      } 
    })
    toast.success('Turno actualizado exitosamente')
    setIsModalOpen(false)
    setEditingShift(null)
    reset()
  }

  const handleDeleteShift = (shiftId) => {
    dispatch({ type: 'DELETE_SHIFT', payload: shiftId })
    toast.success('Turno eliminado exitosamente')
    setShowDeleteConfirm(null)
  }

  const handleAssignVolunteer = (volunteerId) => {
    dispatch({ 
      type: 'ASSIGN_VOLUNTEER', 
      payload: { shiftId: showAssignModal, volunteerId } 
    })
    toast.success('Voluntario asignado exitosamente')
  }

  const handleUnassignVolunteer = (volunteerId) => {
    dispatch({ 
      type: 'UNASSIGN_VOLUNTEER', 
      payload: { shiftId: showAssignModal, volunteerId } 
    })
    toast.success('Voluntario removido del turno')
  }

  const openEditModal = (shift) => {
    setEditingShift(shift)
    setIsModalOpen(true)
    reset(shift)
  }

  const closeModal = () => {
    setIsModalOpen(false)
    setEditingShift(null)
    reset()
  }

  const getEventName = (eventId) => {
    const event = events.find(e => e.id === eventId)
    return event ? event.name : 'Evento no encontrado'
  }

  const getVolunteerName = (volunteerId) => {
    const volunteer = volunteers.find(v => v.id === volunteerId)
    return volunteer ? volunteer.name : 'Voluntario no encontrado'
  }

  // Filter shifts
  const filteredShifts = shifts.filter(shift => {
    return filterEvent === 'all' || shift.eventId === filterEvent
  })

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-display font-bold text-text">Turnos</h1>
          <p className="text-gray-600 mt-2">
            Gestiona los turnos de trabajo para cada evento
          </p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="btn-primary mt-4 sm:mt-0 inline-flex items-center"
        >
          <Plus className="w-4 h-4 mr-2" />
          Crear Turno
        </button>
      </div>

      {/* Filters */}
      <div className="card">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="event-filter" className="block text-sm font-medium text-gray-700 mb-1">
              Filtrar por evento
            </label>
            <select
              id="event-filter"
              value={filterEvent}
              onChange={(e) => setFilterEvent(e.target.value)}
              className="input-field"
            >
              <option value="all">Todos los eventos</option>
              {events.map(event => (
                <option key={event.id} value={event.id}>{event.name}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Shifts List */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredShifts.map((shift) => {
          const assignedCount = shift.assignedVolunteers ? shift.assignedVolunteers.length : 0
          const availableSlots = shift.slots - assignedCount
          
          return (
            <div key={shift.id} className="card group">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="text-lg font-medium text-text mb-1">
                    {shift.role}
                  </h3>
                  <p className="text-sm text-gray-600 mb-2">
                    {getEventName(shift.eventId)}
                  </p>
                  <div className="flex items-center text-sm text-gray-500">
                    <Clock className="w-4 h-4 mr-1" />
                    {shift.startTime} - {shift.endTime}
                  </div>
                </div>
                
                <div className="flex items-center space-x-2 opacity-0 group-hover:opacity-100 transition-opacity duration-180">
                  <button
                    onClick={() => setShowAssignModal(shift.id)}
                    className="p-2 text-gray-400 hover:text-accent-600 hover:bg-accent-50 rounded-lg transition-all duration-180"
                    aria-label="Asignar voluntarios"
                  >
                    <UserPlus className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => openEditModal(shift)}
                    className="p-2 text-gray-400 hover:text-secondary-500 hover:bg-secondary-50 rounded-lg transition-all duration-180"
                    aria-label="Editar turno"
                  >
                    <Edit className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setShowDeleteConfirm(shift.id)}
                    className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all duration-180"
                    aria-label="Eliminar turno"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {shift.requirements && (
                <p className="text-sm text-gray-600 mb-4">
                  <strong>Requisitos:</strong> {shift.requirements}
                </p>
              )}

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center text-sm">
                    <Users className="w-4 h-4 mr-2 text-gray-400" />
                    <span className="text-gray-600">
                      {assignedCount}/{shift.slots} voluntarios asignados
                    </span>
                  </div>
                  
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                    availableSlots === 0 
                      ? 'bg-green-100 text-green-800'
                      : availableSlots === shift.slots
                      ? 'bg-red-100 text-red-800'
                      : 'bg-yellow-100 text-yellow-800'
                  }`}>
                    {availableSlots === 0 ? 'Completo' : 
                     availableSlots === shift.slots ? 'Vacío' : 
                     `${availableSlots} disponibles`}
                  </span>
                </div>

                {/* Assigned Volunteers */}
                {shift.assignedVolunteers && shift.assignedVolunteers.length > 0 && (
                  <div>
                    <p className="text-sm font-medium text-gray-700 mb-2">Voluntarios asignados:</p>
                    <div className="space-y-1">
                      {shift.assignedVolunteers.map(volunteerId => (
                        <div key={volunteerId} className="text-sm text-gray-600 bg-gray-50 px-2 py-1 rounded">
                          {getVolunteerName(volunteerId)}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="mt-4 pt-4 border-t border-gray-200">
                <button
                  onClick={() => setShowAssignModal(shift.id)}
                  className="w-full btn-outline text-sm"
                >
                  Gestionar Voluntarios
                </button>
              </div>
            </div>
          )
        })}

        {filteredShifts.length === 0 && (
          <div className="col-span-full text-center py-12">
            <Clock className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              {filterEvent !== 'all' 
                ? 'No hay turnos para este evento' 
                : 'No hay turnos creados'
              }
            </h3>
            <p className="text-gray-600 mb-4">
              {filterEvent !== 'all'
                ? 'Selecciona otro evento o crea un nuevo turno'
                : 'Comienza creando tu primer turno'
              }
            </p>
            {filterEvent === 'all' && (
              <button
                onClick={() => setIsModalOpen(true)}
                className="btn-primary inline-flex items-center"
              >
                <Plus className="w-4 h-4 mr-2" />
                Crear Primer Turno
              </button>
            )}
          </div>
        )}
      </div>

      {/* Create/Edit Shift Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={closeModal}
        title={editingShift ? 'Editar Turno' : 'Crear Nuevo Turno'}
        size="md"
      >
        <form onSubmit={handleSubmit(editingShift ? handleUpdateShift : handleCreateShift)} className="space-y-4">
          <div>
            <label htmlFor="eventId" className="block text-sm font-medium text-gray-700 mb-1">
              Evento *
            </label>
            <select
              id="eventId"
              {...register('eventId', { required: 'El evento es requerido' })}
              className="input-field"
            >
              <option value="">Seleccionar evento</option>
              {events.filter(e => e.status === 'active').map(event => (
                <option key={event.id} value={event.id}>{event.name}</option>
              ))}
            </select>
            {errors.eventId && (
              <p className="text-red-600 text-sm mt-1">{errors.eventId.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="role" className="block text-sm font-medium text-gray-700 mb-1">
              Rol/Posición *
            </label>
            <input
              type="text"
              id="role"
              {...register('role', { required: 'El rol es requerido' })}
              className="input-field"
              placeholder="Ej: Músico, Recepcionista, Técnico"
            />
            {errors.role && (
              <p className="text-red-600 text-sm mt-1">{errors.role.message}</p>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="startTime" className="block text-sm font-medium text-gray-700 mb-1">
                Hora de Inicio *
              </label>
              <input
                type="time"
                id="startTime"
                {...register('startTime', { required: 'La hora de inicio es requerida' })}
                className="input-field"
              />
              {errors.startTime && (
                <p className="text-red-600 text-sm mt-1">{errors.startTime.message}</p>
              )}
            </div>

            <div>
              <label htmlFor="endTime" className="block text-sm font-medium text-gray-700 mb-1">
                Hora de Fin *
              </label>
              <input
                type="time"
                id="endTime"
                {...register('endTime', { required: 'La hora de fin es requerida' })}
                className="input-field"
              />
              {errors.endTime && (
                <p className="text-red-600 text-sm mt-1">{errors.endTime.message}</p>
              )}
            </div>
          </div>

          <div>
            <label htmlFor="slots" className="block text-sm font-medium text-gray-700 mb-1">
              Número de Voluntarios Necesarios *
            </label>
            <input
              type="number"
              id="slots"
              min="1"
              max="20"
              {...register('slots', { 
                required: 'El número de voluntarios es requerido',
                min: { value: 1, message: 'Debe ser al menos 1' },
                max: { value: 20, message: 'Máximo 20 voluntarios' }
              })}
              className="input-field"
              placeholder="Ej: 3"
            />
            {errors.slots && (
              <p className="text-red-600 text-sm mt-1">{errors.slots.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="requirements" className="block text-sm font-medium text-gray-700 mb-1">
              Requisitos/Habilidades
            </label>
            <textarea
              id="requirements"
              {...register('requirements')}
              rows={3}
              className="input-field"
              placeholder="Describe los requisitos o habilidades necesarias..."
            />
          </div>

          <div className="flex justify-end space-x-3 pt-4">
            <button
              type="button"
              onClick={closeModal}
              className="btn-outline"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="btn-primary"
            >
              {editingShift ? 'Actualizar' : 'Crear'} Turno
            </button>
          </div>
        </form>
      </Modal>

      {/* Assign Volunteers Modal */}
      <Modal
        isOpen={showAssignModal !== null}
        onClose={() => setShowAssignModal(null)}
        title="Gestionar Voluntarios del Turno"
        size="lg"
      >
        {showAssignModal && (
          <VolunteerSelect
            shiftId={showAssignModal}
            onAssign={handleAssignVolunteer}
            onUnassign={handleUnassignVolunteer}
          />
        )}
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={showDeleteConfirm !== null}
        onClose={() => setShowDeleteConfirm(null)}
        title="Confirmar Eliminación"
        size="sm"
      >
        <div className="space-y-4">
          <p className="text-gray-600">
            ¿Estás seguro de que deseas eliminar este turno? Esta acción no se puede deshacer y se removerán todas las asignaciones de voluntarios.
          </p>
          
          <div className="flex justify-end space-x-3">
            <button
              onClick={() => setShowDeleteConfirm(null)}
              className="btn-outline"
            >
              Cancelar
            </button>
            <button
              onClick={() => handleDeleteShift(showDeleteConfirm)}
              className="bg-red-600 hover:bg-red-700 text-white font-medium py-2 px-4 rounded-lg transition-colors duration-180"
            >
              Eliminar
            </button>
          </div>
        </div>
      </Modal>
    </div>
  )
}