import React, { useState } from 'react'
import { Plus, Calendar, MapPin, Clock, Edit, Trash2, Users } from 'lucide-react'
import { useApp } from '../context/AppContext'
import Modal from '../components/Modal'
import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast'
import { format, parseISO } from 'date-fns'
import { es } from 'date-fns/locale'

export default function Events() {
  const { events, shifts, volunteers, dispatch } = useApp()
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingEvent, setEditingEvent] = useState(null)
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(null)

  const { register, handleSubmit, reset, formState: { errors } } = useForm()

  const handleCreateEvent = (data) => {
    dispatch({ type: 'ADD_EVENT', payload: data })
    toast.success('Evento creado exitosamente')
    setIsModalOpen(false)
    reset()
  }

  const handleUpdateEvent = (data) => {
    dispatch({ type: 'UPDATE_EVENT', payload: { ...data, id: editingEvent.id } })
    toast.success('Evento actualizado exitosamente')
    setIsModalOpen(false)
    setEditingEvent(null)
    reset()
  }

  const handleDeleteEvent = (eventId) => {
    // Check if event has shifts
    const eventShifts = shifts.filter(s => s.eventId === eventId)
    if (eventShifts.length > 0) {
      toast.error('No se puede eliminar un evento que tiene turnos asignados')
      return
    }

    dispatch({ type: 'DELETE_EVENT', payload: eventId })
    toast.success('Evento eliminado exitosamente')
    setShowDeleteConfirm(null)
  }

  const openEditModal = (event) => {
    setEditingEvent(event)
    setIsModalOpen(true)
    // Pre-fill form with event data
    reset(event)
  }

  const closeModal = () => {
    setIsModalOpen(false)
    setEditingEvent(null)
    reset()
  }

  const getEventShifts = (eventId) => {
    return shifts.filter(s => s.eventId === eventId)
  }

  const getAssignedVolunteersCount = (eventId) => {
    const eventShifts = getEventShifts(eventId)
    const uniqueVolunteers = new Set()
    eventShifts.forEach(shift => {
      if (shift.assignedVolunteers) {
        shift.assignedVolunteers.forEach(volunteerId => {
          uniqueVolunteers.add(volunteerId)
        })
      }
    })
    return uniqueVolunteers.size
  }

  const formatEventDate = (dateString) => {
    try {
      const date = parseISO(dateString)
      return format(date, 'dd MMM yyyy', { locale: es })
    } catch {
      return dateString
    }
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-display font-bold text-text">Eventos</h1>
          <p className="text-gray-600 mt-2">
            Gestiona los eventos de la iglesia y sus detalles
          </p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="btn-primary mt-4 sm:mt-0 inline-flex items-center"
        >
          <Plus className="w-4 h-4 mr-2" />
          Crear Evento
        </button>
      </div>

      {/* Events Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {events.map((event) => {
          const eventShifts = getEventShifts(event.id)
          const assignedVolunteers = getAssignedVolunteersCount(event.id)
          
          return (
            <div key={event.id} className="card group">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="text-lg font-display font-semibold text-text mb-2">
                    {event.name}
                  </h3>
                  <p className="text-gray-600 text-sm mb-3">
                    {event.description}
                  </p>
                </div>
                <div className="flex items-center space-x-2 opacity-0 group-hover:opacity-100 transition-opacity duration-180">
                  <button
                    onClick={() => openEditModal(event)}
                    className="p-2 text-gray-400 hover:text-secondary-500 hover:bg-secondary-50 rounded-lg transition-all duration-180"
                    aria-label="Editar evento"
                  >
                    <Edit className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setShowDeleteConfirm(event.id)}
                    className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all duration-180"
                    aria-label="Eliminar evento"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center text-sm text-gray-600">
                  <Calendar className="w-4 h-4 mr-2" />
                  {formatEventDate(event.date)}
                </div>
                
                <div className="flex items-center text-sm text-gray-600">
                  <Clock className="w-4 h-4 mr-2" />
                  {event.startTime} - {event.endTime}
                </div>
                
                <div className="flex items-center text-sm text-gray-600">
                  <MapPin className="w-4 h-4 mr-2" />
                  {event.location}
                </div>

                <div className="flex items-center text-sm text-gray-600">
                  <Users className="w-4 h-4 mr-2" />
                  {assignedVolunteers} voluntarios asignados
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-gray-200">
                <div className="flex items-center justify-between">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                    event.status === 'active' 
                      ? 'bg-green-100 text-green-800'
                      : 'bg-gray-100 text-gray-800'
                  }`}>
                    {event.status === 'active' ? 'Activo' : 'Inactivo'}
                  </span>
                  
                  <span className="text-xs text-gray-500">
                    {eventShifts.length} turno{eventShifts.length !== 1 ? 's' : ''}
                  </span>
                </div>
              </div>
            </div>
          )
        })}

        {events.length === 0 && (
          <div className="col-span-full text-center py-12">
            <Calendar className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              No hay eventos creados
            </h3>
            <p className="text-gray-600 mb-4">
              Comienza creando tu primer evento para la iglesia
            </p>
            <button
              onClick={() => setIsModalOpen(true)}
              className="btn-primary inline-flex items-center"
            >
              <Plus className="w-4 h-4 mr-2" />
              Crear Primer Evento
            </button>
          </div>
        )}
      </div>

      {/* Create/Edit Event Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={closeModal}
        title={editingEvent ? 'Editar Evento' : 'Crear Nuevo Evento'}
        size="md"
      >
        <form onSubmit={handleSubmit(editingEvent ? handleUpdateEvent : handleCreateEvent)} className="space-y-4">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
              Nombre del Evento *
            </label>
            <input
              type="text"
              id="name"
              {...register('name', { required: 'El nombre es requerido' })}
              className="input-field"
              placeholder="Ej: Servicio Dominical"
            />
            {errors.name && (
              <p className="text-red-600 text-sm mt-1">{errors.name.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">
              Descripción
            </label>
            <textarea
              id="description"
              {...register('description')}
              rows={3}
              className="input-field"
              placeholder="Descripción del evento..."
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="date" className="block text-sm font-medium text-gray-700 mb-1">
                Fecha *
              </label>
              <input
                type="date"
                id="date"
                {...register('date', { required: 'La fecha es requerida' })}
                className="input-field"
              />
              {errors.date && (
                <p className="text-red-600 text-sm mt-1">{errors.date.message}</p>
              )}
            </div>

            <div>
              <label htmlFor="location" className="block text-sm font-medium text-gray-700 mb-1">
                Ubicación *
              </label>
              <input
                type="text"
                id="location"
                {...register('location', { required: 'La ubicación es requerida' })}
                className="input-field"
                placeholder="Ej: Santuario Principal"
              />
              {errors.location && (
                <p className="text-red-600 text-sm mt-1">{errors.location.message}</p>
              )}
            </div>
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
            <label htmlFor="status" className="block text-sm font-medium text-gray-700 mb-1">
              Estado
            </label>
            <select
              id="status"
              {...register('status')}
              className="input-field"
            >
              <option value="active">Activo</option>
              <option value="inactive">Inactivo</option>
            </select>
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
              {editingEvent ? 'Actualizar' : 'Crear'} Evento
            </button>
          </div>
        </form>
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
            ¿Estás seguro de que deseas eliminar este evento? Esta acción no se puede deshacer.
          </p>
          
          <div className="flex justify-end space-x-3">
            <button
              onClick={() => setShowDeleteConfirm(null)}
              className="btn-outline"
            >
              Cancelar
            </button>
            <button
              onClick={() => handleDeleteEvent(showDeleteConfirm)}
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