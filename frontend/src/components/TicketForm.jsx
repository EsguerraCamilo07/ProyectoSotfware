import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { TicketsContext } from '../context/TicketsContext';

export default function TicketForm() {
  const { crearTicket } = useContext(TicketsContext);
  const navigate = useNavigate();

  // Estados locales del formulario con useState
  const [titulo, setTitulo] = useState('');
  const [solicitante, setSolicitante] = useState('');
  const [prioridad, setPrioridad] = useState('Media');
  const [descripcion, setDescripcion] = useState('');
  const [mensajeError, setMensajeError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMensajeError('');

    try {
      await crearTicket({ titulo, solicitante, prioridad, descripcion });
      navigate('/'); // Redirección mediante React Router tras guardar
    } catch (err) {
      setMensajeError(err.response?.data?.error || 'No se pudo registrar el ticket');
    }
  };

  return (
    <div style={styles.card}>
      <h2>Registrar Nueva Incidencia</h2>
      {mensajeError && <p style={styles.error}>{mensajeError}</p>}
      <form onSubmit={handleSubmit} style={styles.form}>
        <label>
          Título de la falla:
          <input
            type="text"
            value={titulo}
            onChange={(e) => setTitulo(e.target.value)}
            placeholder="Ej. Sin acceso a correo corporativo"
            required
            style={styles.input}
          />
        </label>

        <label>
          Nombre del solicitante:
          <input
            type="text"
            value={solicitante}
            onChange={(e) => setSolicitante(e.target.value)}
            placeholder="Ej. Ana Martínez"
            required
            style={styles.input}
          />
        </label>

        <label>
          Prioridad:
          <select value={prioridad} onChange={(e) => setPrioridad(e.target.value)} style={styles.input}>
            <option value="Baja">Baja</option>
            <option value="Media">Media</option>
            <option value="Alta">Alta</option>
          </select>
        </label>

        <label>
          Descripción detallada:
          <textarea
            value={descripcion}
            onChange={(e) => setDescripcion(e.target.value)}
            rows="4"
            required
            style={styles.input}
          />
        </label>

        <button type="submit" style={styles.button}>Enviar Solicitud</button>
      </form>
    </div>
  );
}

const styles = {
  card: { background: '#fff', padding: '24px', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.08)' },
  form: { display: 'flex', flexDirection: 'column', gap: '14px' },
  input: { width: '100%', padding: '10px', marginTop: '4px', borderRadius: '6px', border: '1px solid #cbd5e1', boxSizing: 'border-box' },
  button: { background: '#2563eb', color: '#fff', padding: '12px', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' },
  error: { color: '#dc2626', background: '#fee2e2', padding: '10px', borderRadius: '6px' }
};