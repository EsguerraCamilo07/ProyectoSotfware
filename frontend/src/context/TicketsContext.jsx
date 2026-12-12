import React, { createContext, useReducer, useEffect } from 'react';
import axios from 'axios';

export const TicketsContext = createContext();

const API_URL = import.meta.env.VITE_API_URL || 'https://proyectosotfware.onrender.com/api/tickets';

const initialState = {
  tickets: [],
  loading: false,
  error: null
};

function ticketsReducer(state, action) {
  switch (action.type) {
    case 'FETCH_INIT':
      return { ...state, loading: true, error: null };
    case 'FETCH_SUCCESS':
      return { ...state, loading: false, tickets: Array.isArray(action.payload) ? action.payload : [] };
    case 'ADD_TICKET':
      return { ...state, tickets: [action.payload, ...state.tickets] };
    case 'UPDATE_TICKET':
      return {
        ...state,
        tickets: state.tickets.map(t => (t.id === action.payload.id ? action.payload : t))
      };
    case 'DELETE_TICKET':
      return {
        ...state,
        tickets: state.tickets.filter(t => t.id !== action.payload)
      };
    case 'FETCH_ERROR':
      return { ...state, loading: false, error: String(action.payload) };
    default:
      return state;
  }
}

export const TicketsProvider = ({ children }) => {
  const [state, dispatch] = useReducer(ticketsReducer, initialState);

  const obtenerTickets = async () => {
    dispatch({ type: 'FETCH_INIT' });
    try {
      const response = await axios.get(API_URL);
      dispatch({ type: 'FETCH_SUCCESS', payload: response.data.data });
    } catch (err) {
      const msg =
        typeof err.response?.data?.error === 'string'
          ? err.response.data.error
          : err.message || 'Error al conectar con el servidor';
      dispatch({ type: 'FETCH_ERROR', payload: msg });
    }
  };

  useEffect(() => {
    obtenerTickets();
  }, []);

  const crearTicket = async (nuevoTicket) => {
    const response = await axios.post(API_URL, nuevoTicket);
    dispatch({ type: 'ADD_TICKET', payload: response.data.data });
  };

  const cambiarEstadoTicket = async (id, nuevoEstado) => {
    const response = await axios.put(`${API_URL}/${id}`, { estado: nuevoEstado });
    dispatch({ type: 'UPDATE_TICKET', payload: response.data.data });
  };

  const eliminarTicket = async (id) => {
    await axios.delete(`${API_URL}/${id}`);
    dispatch({ type: 'DELETE_TICKET', payload: id });
  };

  return (
    <TicketsContext.Provider
      value={{
        ...state,
        crearTicket,
        cambiarEstadoTicket,
        eliminarTicket
      }}
    >
      {children}
    </TicketsContext.Provider>
  );
};