import React, { useState } from 'react'
import { Plus, RefreshCw, Check, X, Clock, User } from 'lucide-react'
import { useApp } from '../context/AppContext'
import Modal from '../components/Modal'
import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast'
import { format, parseISO } from 'date-fns'
import { es } from 'date-fns/locale'

export default function SwapRequests() {
  const { swapRequests, volunteers, shifts, events, dispatch } = useApp()
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [filterStatus, setFilterStatus] = useState('all')

  const { register, handleSubmit, reset, formState: { errors } } = useForm()

  const handleCreateSwapRequest = (data) => {
    // Validate that requester is assigned to the shift
    const shift = shifts.find(s => s.id === data.shiftId)
    if (!shift || !shift.assignedVolunteers || !shift.assignedVolunteers.includes(data.requesterId)) {
      toast.error('El voluntario solicitante debe estar asignado al turno')
      return
    }

    // Validate that target volunteer exists and is different from requester
    if (data.requesterId === data.targetId) {
      toast.error('No puedes solicitar un intercambio contigo mismo')
      return
    }

    dispatch({ type: 'ADD_SWAP_REQUEST', payload: data })
    toast.success('Solicitud de intercambio creada exitosamente')
    setIsModalOpen(false)
    reset()
  }

  const handleApproveSwap = (swapId) => {
    const swap = swapRequests.find(s => s.id === swapId)
    if (!swap) return

    // Update swap status
    dispatch({ 
      type: 'UPDATE_SWAP_REQUEST', 
      payload: { ...swap, status: 'approved' } 
    })

    // Perform the actual swap
    dispatch({
      type: 'UNASSIGN_VOLUNTEER',
      payload: { shiftId: swap.shiftId, volunteerId: swap.requesterId }
    })
    
    dispatch({
      type: 'ASSIGN_VOLUNTEER',
      payload: { shiftId: swap.shiftId, volunteerId: swap.targetId }
    })

    toast.success('Intercambio aprobado y ejecutado exitosamente')
  }

  const handleRejectSwap = (swapId) => {
    const swap = swapRequests.find(s => s.id === swapId)
    if (!swap) return

    dispatch({ 
      type: 'UPDATE_SWAP_REQUEST', 
      payload: { ...swap, status: 'rejected' } 
    })

    toast.success('Solicitud de intercambio rechazada')
  }

  const getVolunteerName = (id) => {
    const volunteer = volunteers.find(v => v.id === id)
    return volunteer ? volunteer.name : 'Voluntario no encontrado'
  }

  const getShiftInfo = (shiftId) => {
    const shift = shifts.find(s => s.id === shiftId)
    if (!shift) return { role: 'Turno no encontrado', eventName: '' }
    
    const event = events.find(e => e.id === shift.eventId)
    return {
      role: shift.role,
      eventName: event ? event.name : 'Evento no encontrado',
      startTime: shift.startTime,
      endTime: shift.endTime
    }
  }

  const formatDate = (dateString) => {
    try {
      const date = parseISO(dateString)
      return format(date, 'dd MMM yyyy HH:mm', { locale: es })
    } catch {
      return dateString
    }
  }

  // Get available volunteers for swap (not assigned to the selected shift)
  const getAvailableVolunteers = (shiftId) => {
    const shift = shifts.find(s => s.id === shiftId)
    if (!shift) return []
    
    return volunteers.filter(v => 
      v.status === 'active' && 
      (!shift.assignedVolunteers || !shift.assignedVolunteers.includes(v.id))
    )
  }

  // Get assigned volunteers for a shift
  const getAssignedVolunteers = (shiftId) => {
    const shift = shifts.find(s => s.id === shiftId)
    if (!shift || !shift.assignedVolunteers) return []
    
    return volunteers.filter(v => shift.assignedVolunteers.includes(v.id))
  }

  // Filter swap requests
  const filteredSwapRequests = swapRequests.filter(swap => {
    return filterStatus === 'all' || swap.status === filterStatus
  })

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-display font-bold text-text">Solicitudes de Intercambio</h1>
          <p className="text-gray-600 mt-2">
            Gestiona las solicitudes de intercambio de turnos entre voluntarios
          </p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="btn-primary mt-4 sm:mt-0 inline-flex items-center"
        >
          <Plus className="w-4 h-4 mr-2" />
          Nueva Solicitud
        </button>
      </div>

      {/* Filters */}
      <div className="card">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="status-filter" className="block text-sm font-medium text-gray-700 mb-1">
              Filtrar por estado
            </label>
            <select
              id="status-filter"
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="input-field"
            >
              <option value="all">Todos</option>
              <option value="pending">Pendientes</option>
              <option value="approved">Aprobados</option>
              <option value="rejected">Rechazados</option>
            </select>
          </div>
        </div>
      </div>

      {/* Swap Requests List */}
      <div className="space-y-4">
        {filteredSwapRequests.map((swap) => {
          const shiftInfo = getShiftInfo(swap.shiftId)
          const requesterName = getVolunteerName(swap.requesterId)
          const targetName = getVolunteerName(swap.targetId)
          
          return (
            <div key={swap.id} className="card">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
                <div className="flex-1">
                  <div className="flex items-start space-x-4">
                    <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
                      <RefreshCw className="w-5 h-5 text-primary-500" />
                    </div>
                    
                    <div className="flex-1">
                      <h3 className="text-lg font-medium text-text mb-2">
                        Solicitud de Intercambio
                      </h3>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-3">
                        <div>
                          <p className="text-sm text-gray-600">
                            <strong>Solicitante:</strong> {requesterName}
                          </p>
                          <p className="text-sm text-gray-600">
                            <strong>Voluntario objetivo:</strong> {targetName}
                          </p>
                        </div>
                        
                        <div>
                          <p className="text-sm text-gray-600">
                            <strong>Turno:</strong> {shiftInfo.role}
                          </p>
                          <p className="text-sm text-gray-600">
                            <strong>Evento:</strong> {shiftInfo.eventName}
                          </p>
                          <p className="text-sm text-gray-600">
                            <strong>Horario:</strong> {shiftInfo.startTime} - {shiftInfo.endTime}
                          </p>
                        </div>
                      </div>
                      
                      {swap.reason && (
                        <div className="mb-3">
                          <p className="text-sm text-gray-600">
                            <strong>Motivo:</strong> {swap.reason}
                          </p>
                        </div>
                      )}
                      
                      <div className="flex items-center space-x-4 text-sm text-gray-500">
                        <div className="flex items-center">
                          <Clock className="w-4 h-4 mr-1" />
                          {formatDate(swap.createdAt)}
                        </div>
                        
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
                  </div>
                </div>
                
                {/* Actions */}
                {swap.status === 'pending' && (
                  <div className="flex items-center space-x-3 mt-4 lg:mt-0">
                    <button
                      onClick={() => handleApproveSwap(swap.id)}
                      className="btn-secondary inline-flex items-center"
                    >
                      <Check className="w-4 h-4 mr-2" />
                      Aprobar
                    </button>
                    <button
                      onClick={() => handleRejectSwap(swap.id)}
                      className="bg-red-600 hover:bg-red-700 text-white font-medium py-2 px-4 rounded-lg transition-colors duration-180 inline-flex items-center"
                    >
                      <X className="w-4 h-4 mr-2" />
                      Rechazar
                    </button>
                  </div>
                )}
              </div>
            </div>
          )
        })}

        {filteredSwapRequests.length === 0 && (
          <div className="text-center py-12">
            <RefreshCw className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              {filterStatus !== 'all' 
                ? `No hay solicitudes ${filterStatus === 'pending' ? 'pendientes' : filterStatus === 'approved' ? 'aprobadas' : 'rechazadas'}` 
                : 'No hay solicitudes de intercambio'
              }
            </h3>
            <p className="text-gray-600 mb-4">
              {filterStatus !== 'all'
                ? 'Intenta cambiar el filtro para ver otras solicitudes'
                : 'Las solicitudes de intercambio aparecerán aquí cuando se creen'
              }
            </p>
            {filterStatus === 'all' && (
              <button
                onClick={() => setIsModalOpen(true)}
                className="btn-primary inline-flex items-center"
              >
                <Plus className="w-4 h-4 mr-2" />
                Crear Primera Solicitud
              </button>
            )}
          </div>
        )}
      </div>

      {/* Create Swap Request Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => { setIsModalOpen(false); reset(); }}
        title="Nueva Solicitud de Intercambio"
        size="md"
      >
        <form onSubmit={handleSubmit(handleCreateSwapRequest)} className="space-y-4">
          <div>
            <label htmlFor="shiftId" className="block text-sm font-medium text-gray-700 mb-1">
              Turno a Intercambiar *
            </label>
            <select
              id="shiftId"
              {...register('shiftId', { required: 'El turno es requerido' })}
              className="input-field"
            >
              <option value="">Seleccionar turno</option>
              {shifts.map(shift => {
                const event = events.find(e => e.id === shift.eventId)
                return (
                  <option key={shift.id} value={shift.id}>
                    {shift.role} - {event?.name} ({shift.startTime} - {shift.endTime})
                  </option>
                )
              })}
            </select>
            {errors.shiftId && (
              <p className="text-red-600 text-sm mt-1">{errors.shiftId.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="requesterId" className="block text-sm font-medium text-gray-700 mb-1">
              Voluntario Solicitante *
            </label>
            <select
              id="requesterId"
              {...register('requesterId', { required: 'El voluntario solicitante es requerido' })}
              className="input-field"
            >
              <option value="">Seleccionar voluntario</option>
              {volunteers.filter(v => v.status === 'active').map(volunteer => (
                <option key={volunteer.id} value={volunteer.id}>
                  {volunteer.name} - {volunteer.email}
                </option>
              ))}
            </select>
            {errors.requesterId && (
              <p className="text-red-600 text-sm mt-1">{errors.requesterId.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="targetId" className="block text-sm font-medium text-gray-700 mb-1">
              Voluntario Objetivo *
            </label>
            <select
              id="targetId"
              {...register('targetId', { required: 'El voluntario objetivo es requerido' })}
              className="input-field"
            >
              <option value="">Seleccionar voluntario</option>
              {volunteers.filter(v => v.status === 'active').map(volunteer => (
                <option key={volunteer.id} value={volunteer.id}>
                  {volunteer.name} - {volunteer.email}
                </option>
              ))}
            </select>
            {errors.targetId && (
              <p className="text-red-600 text-sm mt-1">{errors.targetId.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="reason" className="block text-sm font-medium text-gray-700 mb-1">
              Motivo del Intercambio *
            </label>
            <textarea
              id="reason"
              {...register('reason', { required: 'El motivo es requerido' })}
              rows={3}
              className="input-field"
              placeholder="Explica el motivo del intercambio..."
            />
            {errors.reason && (
              <p className="text-red-600 text-sm mt-1">{errors.reason.message}</p>
            )}
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <h4 className="text-sm font-medium text-blue-800 mb-2">Información importante:</h4>
            <ul className="text-sm text-blue-700 space-y-1">
              <li>• El voluntario solicitante debe estar asignado al turno seleccionado</li>
              <li>• El voluntario objetivo no debe estar asignado al turno</li>
              <li>• Una vez aprobado, el intercambio se ejecutará automáticamente</li>
            </ul>
          </div>

          <div className="flex justify-end space-x-3 pt-4">
            <button
              type="button"
              onClick={() => { setIsModalOpen(false); reset(); }}
              className="btn-outline"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="btn-primary"
            >
              Crear Solicitud
            </button>
          </div>
        </form>
      </Modal>
    </div>
  )
}