const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const swaggerUi = require('swagger-ui-express');
const swaggerJsdoc = require('swagger-jsdoc');

const app = express();
const PORT = process.env.PORT || 3001;
const DB_PATH = path.join(__dirname, 'database.json');

app.use(cors());
app.use(express.json());

// Inicialización de Base de Datos persistente en disco
const inicializarDB = () => {
  if (!fs.existsSync(DB_PATH)) {
    const datosIniciales = [
      {
        id: 1,
        titulo: 'Falla de conexión VPN en Contabilidad',
        descripcion: 'El cliente VPN arroja error de tiempo de espera agotado.',
        prioridad: 'Alta',
        estado: 'Abierto',
        solicitante: 'Laura Gómez',
        fechaCreacion: new Date().toISOString()
      },
      {
        id: 2,
        titulo: 'Actualización de suite ofimática',
        descripcion: 'Se requiere instalar licencia corporativa en equipo nuevo.',
        prioridad: 'Media',
        estado: 'En Proceso',
        solicitante: 'Carlos Ruiz',
        fechaCreacion: new Date().toISOString()
      }
    ];
    fs.writeFileSync(DB_PATH, JSON.stringify(datosIniciales, null, 2));
  }
};

const leerTickets = () => JSON.parse(fs.readFileSync(DB_PATH, 'utf-8'));
const guardarTickets = (data) => fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2));

inicializarDB();

// Configuración Swagger (OpenAPI 3.0)
const swaggerOptions = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'API Mesa de Ayuda (Help Desk)',
      version: '1.0.0',
      description: 'API RESTful con persistencia y gestión de errores para soporte técnico'
    }
  },
  apis: ['./server.js']
};

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerJsdoc(swaggerOptions)));

/**
 * @swagger
 * /api/tickets:
 *   get:
 *     summary: Lista todos los tickets almacenados en la base de datos
 *     responses:
 *       200:
 *         description: Lista recuperada exitosamente
 */
app.get('/api/tickets', (req, res, next) => {
  try {
    const tickets = leerTickets();
    res.status(200).json({ ok: true, data: tickets });
  } catch (error) {
    next(error);
  }
});

/**
 * @swagger
 * /api/tickets:
 *   post:
 *     summary: Registra un nuevo ticket con validación de datos
 *     responses:
 *       201:
 *         description: Ticket creado
 *       400:
 *         description: Error de validación
 */
app.post('/api/tickets', (req, res, next) => {
  try {
    const { titulo, descripcion, prioridad, solicitante } = req.body;
    if (!titulo || !descripcion || !solicitante) {
      const err = new Error('Los campos título, descripción y solicitante son obligatorios.');
      err.statusCode = 400;
      throw err;
    }

    const tickets = leerTickets();
    const nuevoTicket = {
      id: tickets.length > 0 ? Math.max(...tickets.map(t => t.id)) + 1 : 1,
      titulo: titulo.trim(),
      descripcion: descripcion.trim(),
      prioridad: ['Baja', 'Media', 'Alta'].includes(prioridad) ? prioridad : 'Media',
      estado: 'Abierto',
      solicitante: solicitante.trim(),
      fechaCreacion: new Date().toISOString()
    };

    tickets.unshift(nuevoTicket);
    guardarTickets(tickets);
    res.status(201).json({ ok: true, data: nuevoTicket });
  } catch (error) {
    next(error);
  }
});

/**
 * @swagger
 * /api/tickets/{id}:
 *   put:
 *     summary: Actualiza el estado de un ticket
 */
app.put('/api/tickets/:id', (req, res, next) => {
  try {
    const id = parseInt(req.params.id, 10);
    if (isNaN(id)) {
      const err = new Error('El ID debe ser un número válido.');
      err.statusCode = 400;
      throw err;
    }

    const tickets = leerTickets();
    const index = tickets.findIndex(t => t.id === id);
    if (index === -1) {
      const err = new Error(`No se encontró el ticket con ID ${id}`);
      err.statusCode = 404;
      throw err;
    }

    tickets[index].estado = req.body.estado || tickets[index].estado;
    guardarTickets(tickets);
    res.status(200).json({ ok: true, data: tickets[index] });
  } catch (error) {
    next(error);
  }
});

/**
 * @swagger
 * /api/tickets/{id}:
 *   delete:
 *     summary: Elimina un ticket de la base de datos
 */
app.delete('/api/tickets/:id', (req, res, next) => {
  try {
    const id = parseInt(req.params.id, 10);
    const tickets = leerTickets();
    if (!tickets.some(t => t.id === id)) {
      const err = new Error(`No existe el ticket con ID ${id}`);
      err.statusCode = 404;
      throw err;
    }

    const filtrados = tickets.filter(t => t.id !== id);
    guardarTickets(filtrados);
    res.status(200).json({ ok: true, mensaje: 'Ticket eliminado correctamente' });
  } catch (error) {
    next(error);
  }
});

// Middleware centralizado de detección y gestión de errores
app.use((err, req, res, next) => {
  console.error(`[ERROR ${new Date().toISOString()}]:`, err.message);
  res.status(err.statusCode || 500).json({
    ok: false,
    error: err.message || 'Error interno del servidor'
  });
});

app.listen(PORT, () => {
  console.log(`Servidor Back-End activo en puerto ${PORT}`);
});