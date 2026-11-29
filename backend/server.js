const express = require('express');
const cors = require('cors');
const swaggerUi = require('swagger-ui-express');
const swaggerJsdoc = require('swagger-jsdoc');

const app = express();
const PORT = process.env.PORT || 3001;

// Middlewares globales
app.use(cors());
app.use(express.json());

// Configuración de Swagger (OpenAPI 3.0)
const swaggerOptions = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'API Mesa de Ayuda (Help Desk)',
      version: '1.0.0',
      description: 'API RESTful para la gestión centralizada de incidencias de soporte técnico'
    },
    servers: [{ url: `http://localhost:${PORT}` }]
  },
  apis: ['./server.js']
};

const swaggerDocs = swaggerJsdoc(swaggerOptions);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocs));

// Base de datos simulada en memoria (Estructura relacional normalizada)
let tickets = [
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

/**
 * @swagger
 * /api/tickets:
 *   get:
 *     summary: Obtiene todos los tickets de soporte registrados
 *     responses:
 *       200:
 *         description: Lista de incidencias recuperada exitosamente
 */
app.get('/api/tickets', (req, res, next) => {
  try {
    res.status(200).json({ ok: true, data: tickets });
  } catch (error) {
    next(error);
  }
});

/**
 * @swagger
 * /api/tickets:
 *   post:
 *     summary: Crea un nuevo ticket de soporte técnico
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [titulo, descripcion, prioridad, solicitante]
 *             properties:
 *               titulo: { type: string }
 *               descripcion: { type: string }
 *               prioridad: { type: string, enum: [Baja, Media, Alta] }
 *               solicitante: { type: string }
 *     responses:
 *       201:
 *         description: Ticket creado correctamente
 *       400:
 *         description: Datos de entrada incompletos
 */
app.post('/api/tickets', (req, res, next) => {
  try {
    const { titulo, descripcion, prioridad, solicitante } = req.body;

    if (!titulo || !descripcion || !solicitante) {
      const err = new Error('Los campos título, descripción y solicitante son obligatorios.');
      err.statusCode = 400;
      throw err;
    }

    const nuevoTicket = {
      id: tickets.length > 0 ? Math.max(...tickets.map(t => t.id)) + 1 : 1,
      titulo: titulo.trim(),
      descripcion: descripcion.trim(),
      prioridad: prioridad || 'Media',
      estado: 'Abierto',
      solicitante: solicitante.trim(),
      fechaCreacion: new Date().toISOString()
    };

    tickets.unshift(nuevoTicket);
    res.status(201).json({ ok: true, data: nuevoTicket });
  } catch (error) {
    next(error);
  }
});

/**
 * @swagger
 * /api/tickets/{id}:
 *   put:
 *     summary: Actualiza el estado de un ticket existente
 */
app.put('/api/tickets/:id', (req, res, next) => {
  try {
    const id = parseInt(req.params.id, 10);
    const { estado } = req.body;
    const index = tickets.findIndex(t => t.id === id);

    if (index === -1) {
      const err = new Error(`No se encontró el ticket con ID ${id}`);
      err.statusCode = 404;
      throw err;
    }

    tickets[index].estado = estado || tickets[index].estado;
    res.status(200).json({ ok: true, data: tickets[index] });
  } catch (error) {
    next(error);
  }
});

/**
 * @swagger
 * /api/tickets/{id}:
 *   delete:
 *     summary: Elimina un ticket del sistema
 */
app.delete('/api/tickets/:id', (req, res, next) => {
  try {
    const id = parseInt(req.params.id, 10);
    const existe = tickets.some(t => t.id === id);

    if (!existe) {
      const err = new Error(`No existe el ticket con ID ${id}`);
      err.statusCode = 404;
      throw err;
    }

    tickets = tickets.filter(t => t.id !== id);
    res.status(200).json({ ok: true, mensaje: 'Ticket eliminado correctamente' });
  } catch (error) {
    next(error);
  }
});

// Middleware centralizado de detección y gestión de errores
app.use((err, req, res, next) => {
  const status = err.statusCode || 500;
  res.status(status).json({
    ok: false,
    error: err.message || 'Error interno del servidor'
  });
});

app.listen(PORT, () => {
  console.log(`Servidor Back-End ejecutándose en http://localhost:${PORT}`);
  console.log(`Documentación Swagger disponible en http://localhost:${PORT}/api-docs`);
});