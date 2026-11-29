import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { TicketsProvider } from './context/TicketsContext';
import TicketList from './components/TicketList';
import TicketForm from './components/TicketForm';

export default function App() {
  return (
    <TicketsProvider>
      <BrowserRouter>
        <div style={styles.container}>
          <header style={styles.header}>
            <h1 style={{ margin: 0, fontSize: '22px' }}>Mesa de Ayuda TI (Help Desk)</h1>
            <nav style={styles.nav}>
              <Link to="/" style={styles.link}>Tablero de Tickets</Link>
              <Link to="/nuevo" style={styles.btnLink}>+ Nuevo Ticket</Link>
            </nav>
          </header>

          <main style={styles.main}>
            <Routes>
              <Route path="/" element={<TicketList />} />
              <Route path="/nuevo" element={<TicketForm />} />
            </Routes>
          </main>
        </div>
      </BrowserRouter>
    </TicketsProvider>
  );
}

const styles = {
  container: { fontFamily: 'system-ui, sans-serif', background: '#f8fafc', minHeight: '100vh', color: '#0f172a' },
  header: { background: '#1e293b', color: '#fff', padding: '16px 32px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  nav: { display: 'flex', gap: '16px', alignItems: 'center' },
  link: { color: '#e2e8f0', textDecoration: 'none', fontWeight: '500' },
  btnLink: { background: '#3b82f6', color: '#fff', padding: '8px 14px', borderRadius: '6px', textDecoration: 'none', fontWeight: 'bold' },
  main: { maxWidth: '1000px', margin: '28px auto', padding: '0 20px' }
};