import React, { createContext, useContext, useReducer, useEffect } from 'react'
import toast from 'react-hot-toast'

const AppContext = createContext()

// Initial state - empty database
const initialState = {
  events: [],
  volunteers: [],
  shifts: [],
  swapRequests: []
}

// Reducer
function appReducer(state, action) {
  switch (action.type) {
    case 'ADD_EVENT':
      return {
        ...state,
        events: [...state.events, { ...action.payload, id: Date.now().toString() }]
      }
    
    case 'UPDATE_EVENT':
      return {
        ...state,
        events: state.events.map(event => 
          event.id === action.payload.id ? action.payload : event
        )
      }
    
    case 'DELETE_EVENT':
      return {
        ...state,
        events: state.events.filter(event => event.id !== action.payload)
      }
    
    case 'ADD_VOLUNTEER':
      return {
        ...state,
        volunteers: [...state.volunteers, { ...action.payload, id: Date.now().toString() }]
      }
    
    case 'UPDATE_VOLUNTEER':
      return {
        ...state,
        volunteers: state.volunteers.map(volunteer => 
          volunteer.id === action.payload.id ? action.payload : volunteer
        )
      }
    
    case 'DELETE_VOLUNTEER':
      return {
        ...state,
        volunteers: state.volunteers.filter(volunteer => volunteer.id !== action.payload)
      }
    
    case 'ADD_SHIFT':
      return {
        ...state,
        shifts: [...state.shifts, { ...action.payload, id: Date.now().toString(), assignedVolunteers: [] }]
      }
    
    case 'UPDATE_SHIFT':
      return {
        ...state,
        shifts: state.shifts.map(shift => 
          shift.id === action.payload.id ? action.payload : shift
        )
      }
    
    case 'DELETE_SHIFT':
      return {
        ...state,
        shifts: state.shifts.filter(shift => shift.id !== action.payload)
      }
    
    case 'ASSIGN_VOLUNTEER':
      return {
        ...state,
        shifts: state.shifts.map(shift => {
          if (shift.id === action.payload.shiftId) {
            const currentAssigned = shift.assignedVolunteers || []
            if (currentAssigned.length >= shift.slots) {
              toast.error('No hay más espacios disponibles en este turno')
              return shift
            }
            if (currentAssigned.includes(action.payload.volunteerId)) {
              toast.error('El voluntario ya está asignado a este turno')
              return shift
            }
            return {
              ...shift,
              assignedVolunteers: [...currentAssigned, action.payload.volunteerId]
            }
          }
          return shift
        })
      }
    
    case 'UNASSIGN_VOLUNTEER':
      return {
        ...state,
        shifts: state.shifts.map(shift => {
          if (shift.id === action.payload.shiftId) {
            return {
              ...shift,
              assignedVolunteers: (shift.assignedVolunteers || []).filter(
                id => id !== action.payload.volunteerId
              )
            }
          }
          return shift
        })
      }
    
    case 'ADD_SWAP_REQUEST':
      return {
        ...state,
        swapRequests: [...state.swapRequests, { 
          ...action.payload, 
          id: Date.now().toString(),
          status: 'pending',
          createdAt: new Date().toISOString()
        }]
      }
    
    case 'UPDATE_SWAP_REQUEST':
      return {
        ...state,
        swapRequests: state.swapRequests.map(request => 
          request.id === action.payload.id ? action.payload : request
        )
      }
    
    case 'LOAD_DATA':
      return {
        ...state,
        ...action.payload
      }
    
    default:
      return state
  }
}

// Provider component
export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState)

  // Load data from localStorage on mount
  useEffect(() => {
    const savedData = localStorage.getItem('volunteerApp')
    if (savedData) {
      try {
        const parsedData = JSON.parse(savedData)
        dispatch({ type: 'LOAD_DATA', payload: parsedData })
      } catch (error) {
        console.error('Error loading saved data:', error)
      }
    }
  }, [])

  // Save data to localStorage whenever state changes
  useEffect(() => {
    localStorage.setItem('volunteerApp', JSON.stringify(state))
  }, [state])

  const value = {
    ...state,
    dispatch
  }

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  )
}

// Custom hook to use the context
export function useApp() {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within an AppProvider')
  }
  return context
}