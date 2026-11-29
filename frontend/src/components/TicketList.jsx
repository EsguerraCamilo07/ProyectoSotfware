import React, { useState, useContext } from 'react';
import { TicketsContext } from '../context/TicketsContext';

export default function TicketList() {
  const { tickets, loading, error, cambiarEstadoTicket, eliminarTicket } = useContext(TicketsContext);
  const [filtroPrioridad, setFiltroPrioridad] = useState('TODAS');

  if (loading) return <p>Cargando incidencias del servidor...</p>;
  if (error) return <p style={{ color: '#dc2626' }}>Error: {error}</p>;

  const ticketsFiltrados = filtroPrioridad === 'TODAS'
    ? tickets
    : tickets.filter(t => t.prioridad === filtroPrioridad);

  return (
    <div>
      <div style={styles.toolbar}>
        <h2>Panel de Tickets ({ticketsFiltrados.length})</h2>
        <select
          value={filtroPrioridad}
          onChange={(e) => setFiltroPrioridad(e.target.value)}
          style={styles.select}
        >
          <option value="TODAS">Todas las prioridades</option>
          <option value="Alta">Prioridad Alta</option>
          <option value="Media">Prioridad Media</option>
          <option value="Baja">Prioridad Baja</option>
        </select>
      </div>

      {ticketsFiltrados.length === 0 ? (
        <p>No hay incidencias registradas bajo este filtro.</p>
      ) : (
        <div style={styles.grid}>
          {ticketsFiltrados.map(ticket => (
            <div key={ticket.id} style={styles.card}>
              <div style={styles.cardHeader}>
                <span style={styles.badge(ticket.prioridad)}>{ticket.prioridad}</span>
                <span style={styles.status}>{ticket.estado}</span>
              </div>
              <h3 style={{ margin: '10px 0 6px' }}>#{ticket.id} - {ticket.titulo}</h3>
              <p style={{ color: '#475569', fontSize: '14px' }}>{ticket.descripcion}</p>
              <p style={{ fontSize: '13px', color: '#64748b' }}>
                <strong>Solicitante:</strong> {ticket.solicitante}
              </p>

              <div style={styles.actions}>
                <select
                  value={ticket.estado}
                  onChange={(e) => cambiarEstadoTicket(ticket.id, e.target.value)}
                  style={styles.actionSelect}
                >
                  <option value="Abierto">Abierto</option>
                  <option value="En Proceso">En Proceso</option>
                  <option value="Cerrado">Cerrado</option>
                </select>
                <button
                  onClick={() => eliminarTicket(ticket.id)}
                  style={styles.deleteBtn}
                >
                  Eliminar
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

const styles = {
  toolbar: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' },
  select: { padding: '8px 12px', borderRadius: '6px', border: '1px solid #cbd5e1' },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '16px' },
  card: { background: '#fff', padding: '18px', borderRadius: '8px', boxShadow: '0 2px 6px rgba(0,0,0,0.06)', border: '1px solid #e2e8f0' },
  cardHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  badge: (prio) => ({
    padding: '4px 10px',
    borderRadius: '12px',
    fontSize: '12px',
    fontWeight: 'bold',
    background: prio === 'Alta' ? '#fee2e2' : prio === 'Media' ? '#fef3c7' : '#dcfce7',
    color: prio === 'Alta' ? '#991b1b' : prio === 'Media' ? '#92400e' : '#166534'
  }),
  status: { fontSize: '12px', fontWeight: 'bold', color: '#2563eb' },
  actions: { display: 'flex', justifyContent: 'space-between', marginTop: '14px', paddingTop: '10px', borderTop: '1px solid #f1f5f9' },
  actionSelect: { padding: '6px', borderRadius: '4px', border: '1px solid #cbd5e1' },
  deleteBtn: { background: '#ef4444', color: '#fff', border: 'none', padding: '6px 12px', borderRadius: '4px', cursor: 'pointer' }
};