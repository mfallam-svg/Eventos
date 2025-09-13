import React, { useState } from 'react'
import { Plus, User, Mail, Phone, Edit, Trash2, Download } from 'lucide-react'
import { useApp } from '../context/AppContext'
import Modal from '../components/Modal'
import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast'

export default function Volunteers() {
  const { volunteers, dispatch } = useApp()
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingVolunteer, setEditingVolunteer] = useState(null)
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')

  const { register, handleSubmit, reset, formState: { errors }, watch } = useForm()

  const handleCreateVolunteer = (data) => {
    // Process skills and availability arrays
    const processedData = {
      ...data,
      skills: data.skills ? data.skills.split(',').map(s => s.trim()).filter(s => s) : [],
      availability: data.availability ? data.availability.split(',').map(s => s.trim()).filter(s => s) : []
    }
    
    dispatch({ type: 'ADD_VOLUNTEER', payload: processedData })
    toast.success('Voluntario registrado exitosamente')
    setIsModalOpen(false)
    reset()
  }

  const handleUpdateVolunteer = (data) => {
    const processedData = {
      ...data,
      id: editingVolunteer.id,
      skills: data.skills ? data.skills.split(',').map(s => s.trim()).filter(s => s) : [],
      availability: data.availability ? data.availability.split(',').map(s => s.trim()).filter(s => s) : []
    }
    
    dispatch({ type: 'UPDATE_VOLUNTEER', payload: processedData })
    toast.success('Voluntario actualizado exitosamente')
    setIsModalOpen(false)
    setEditingVolunteer(null)
    reset()
  }

  const handleDeleteVolunteer = (volunteerId) => {
    dispatch({ type: 'DELETE_VOLUNTEER', payload: volunteerId })
    toast.success('Voluntario eliminado exitosamente')
    setShowDeleteConfirm(null)
  }

  const openEditModal = (volunteer) => {
    setEditingVolunteer(volunteer)
    setIsModalOpen(true)
    // Pre-fill form with volunteer data
    reset({
      ...volunteer,
      skills: volunteer.skills ? volunteer.skills.join(', ') : '',
      availability: volunteer.availability ? volunteer.availability.join(', ') : ''
    })
  }

  const closeModal = () => {
    setIsModalOpen(false)
    setEditingVolunteer(null)
    reset()
  }

  const exportToCSV = () => {
    const headers = ['Nombre', 'Email', 'Teléfono', 'Habilidades', 'Disponibilidad', 'Estado']
    const csvContent = [
      headers.join(','),
      ...filteredVolunteers.map(volunteer => [
        volunteer.name,
        volunteer.email,
        volunteer.phone || '',
        volunteer.skills ? volunteer.skills.join('; ') : '',
        volunteer.availability ? volunteer.availability.join('; ') : '',
        volunteer.status === 'active' ? 'Activo' : 'Inactivo'
      ].join(','))
    ].join('\n')

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
    const link = document.createElement('a')
    const url = URL.createObjectURL(blob)
    link.setAttribute('href', url)
    link.setAttribute('download', `voluntarios_${new Date().toISOString().split('T')[0]}.csv`)
    link.style.visibility = 'hidden'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    
    toast.success('Lista de voluntarios exportada exitosamente')
  }

  // Filter volunteers
  const filteredVolunteers = volunteers.filter(volunteer => {
    const matchesSearch = volunteer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         volunteer.email.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = filterStatus === 'all' || volunteer.status === filterStatus
    return matchesSearch && matchesStatus
  })

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-display font-bold text-text">Voluntarios</h1>
          <p className="text-gray-600 mt-2">
            Gestiona la información de los voluntarios de la iglesia
          </p>
        </div>
        <div className="flex items-center space-x-3 mt-4 sm:mt-0">
          <button
            onClick={exportToCSV}
            className="btn-outline inline-flex items-center"
          >
            <Download className="w-4 h-4 mr-2" />
            Exportar CSV
          </button>
          <button
            onClick={() => setIsModalOpen(true)}
            className="btn-primary inline-flex items-center"
          >
            <Plus className="w-4 h-4 mr-2" />
            Registrar Voluntario
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="card">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="search" className="block text-sm font-medium text-gray-700 mb-1">
              Buscar voluntarios
            </label>
            <input
              type="text"
              id="search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input-field"
              placeholder="Buscar por nombre o email..."
            />
          </div>
          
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
              <option value="active">Activos</option>
              <option value="inactive">Inactivos</option>
            </select>
          </div>
        </div>
      </div>

      {/* Volunteers List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredVolunteers.map((volunteer) => (
          <div key={volunteer.id} className="card group">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
                  <User className="w-6 h-6 text-primary-500" />
                </div>
                <div className="ml-3">
                  <h3 className="text-lg font-medium text-text">{volunteer.name}</h3>
                  <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                    volunteer.status === 'active' 
                      ? 'bg-green-100 text-green-800'
                      : 'bg-gray-100 text-gray-800'
                  }`}>
                    {volunteer.status === 'active' ? 'Activo' : 'Inactivo'}
                  </span>
                </div>
              </div>
              
              <div className="flex items-center space-x-2 opacity-0 group-hover:opacity-100 transition-opacity duration-180">
                <button
                  onClick={() => openEditModal(volunteer)}
                  className="p-2 text-gray-400 hover:text-secondary-500 hover:bg-secondary-50 rounded-lg transition-all duration-180"
                  aria-label="Editar voluntario"
                >
                  <Edit className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setShowDeleteConfirm(volunteer.id)}
                  className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all duration-180"
                  aria-label="Eliminar voluntario"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center text-sm text-gray-600">
                <Mail className="w-4 h-4 mr-2" />
                {volunteer.email}
              </div>
              
              {volunteer.phone && (
                <div className="flex items-center text-sm text-gray-600">
                  <Phone className="w-4 h-4 mr-2" />
                  {volunteer.phone}
                </div>
              )}

              {volunteer.skills && volunteer.skills.length > 0 && (
                <div>
                  <p className="text-sm font-medium text-gray-700 mb-1">Habilidades:</p>
                  <div className="flex flex-wrap gap-1">
                    {volunteer.skills.map((skill, index) => (
                      <span
                        key={index}
                        className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-secondary-100 text-secondary-800"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {volunteer.availability && volunteer.availability.length > 0 && (
                <div>
                  <p className="text-sm font-medium text-gray-700 mb-1">Disponibilidad:</p>
                  <div className="flex flex-wrap gap-1">
                    {volunteer.availability.map((day, index) => (
                      <span
                        key={index}
                        className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-accent-100 text-accent-800"
                      >
                        {day}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}

        {filteredVolunteers.length === 0 && (
          <div className="col-span-full text-center py-12">
            <User className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              {searchTerm || filterStatus !== 'all' 
                ? 'No se encontraron voluntarios' 
                : 'No hay voluntarios registrados'
              }
            </h3>
            <p className="text-gray-600 mb-4">
              {searchTerm || filterStatus !== 'all'
                ? 'Intenta ajustar los filtros de búsqueda'
                : 'Comienza registrando tu primer voluntario'
              }
            </p>
            {!searchTerm && filterStatus === 'all' && (
              <button
                onClick={() => setIsModalOpen(true)}
                className="btn-primary inline-flex items-center"
              >
                <Plus className="w-4 h-4 mr-2" />
                Registrar Primer Voluntario
              </button>
            )}
          </div>
        )}
      </div>

      {/* Create/Edit Volunteer Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={closeModal}
        title={editingVolunteer ? 'Editar Voluntario' : 'Registrar Nuevo Voluntario'}
        size="md"
      >
        <form onSubmit={handleSubmit(editingVolunteer ? handleUpdateVolunteer : handleCreateVolunteer)} className="space-y-4">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
              Nombre Completo *
            </label>
            <input
              type="text"
              id="name"
              {...register('name', { required: 'El nombre es requerido' })}
              className="input-field"
              placeholder="Ej: María González"
            />
            {errors.name && (
              <p className="text-red-600 text-sm mt-1">{errors.name.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
              Correo Electrónico *
            </label>
            <input
              type="email"
              id="email"
              {...register('email', { 
                required: 'El email es requerido',
                pattern: {
                  value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                  message: 'Email inválido'
                }
              })}
              className="input-field"
              placeholder="maria@ejemplo.com"
            />
            {errors.email && (
              <p className="text-red-600 text-sm mt-1">{errors.email.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
              Teléfono
            </label>
            <input
              type="tel"
              id="phone"
              {...register('phone')}
              className="input-field"
              placeholder="+1234567890"
            />
          </div>

          <div>
            <label htmlFor="skills" className="block text-sm font-medium text-gray-700 mb-1">
              Habilidades
            </label>
            <input
              type="text"
              id="skills"
              {...register('skills')}
              className="input-field"
              placeholder="Música, Enseñanza, Técnico (separadas por comas)"
            />
            <p className="text-xs text-gray-500 mt-1">
              Separa las habilidades con comas
            </p>
          </div>

          <div>
            <label htmlFor="availability" className="block text-sm font-medium text-gray-700 mb-1">
              Disponibilidad
            </label>
            <input
              type="text"
              id="availability"
              {...register('availability')}
              className="input-field"
              placeholder="Domingo, Miércoles, Viernes (separados por comas)"
            />
            <p className="text-xs text-gray-500 mt-1">
              Separa los días con comas
            </p>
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
              {editingVolunteer ? 'Actualizar' : 'Registrar'} Voluntario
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
            ¿Estás seguro de que deseas eliminar este voluntario? Esta acción no se puede deshacer.
          </p>
          
          <div className="flex justify-end space-x-3">
            <button
              onClick={() => setShowDeleteConfirm(null)}
              className="btn-outline"
            >
              Cancelar
            </button>
            <button
              onClick={() => handleDeleteVolunteer(showDeleteConfirm)}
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