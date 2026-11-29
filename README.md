# Sistema Web de Mesa de Ayuda (Help Desk) y Soporte Técnico Interno

Aplicación web full-stack desarrollada para centralizar, gestionar y dar trazabilidad a las incidencias y solicitudes de soporte técnico dentro de una organización[cite: 3]. El proyecto implementa una arquitectura desacoplada cliente-servidor con una API RESTful documentada mediante Swagger en el Back-End y una interfaz interactiva basada en componentes con ReactJS en el Front-End.

---

## 📋 Características Principales

* **Gestión integral de tickets (CRUD):** Creación, consulta, actualización de estado (`Abierto`, `En Proceso`, `Cerrado`) y eliminación de incidencias en tiempo real.
* **Filtrado dinámico:** Visualización rápida de solicitudes según su nivel de prioridad (`Alta`, `Media`, `Baja`).
* **Documentación interactiva de API:** Especificación OpenAPI 3.0 con interfaz visual mediante **Swagger UI**.
* **Arquitectura modular y manejo de estado:** Uso de **Context API** y *Hooks* de React (`useState`, `useEffect`, `useContext`, `useReducer`) para una gestión predecible de los datos.
* **Control de errores centralizado:** Validación de entradas y manejo estructurado de excepciones HTTP en el servidor y en el cliente.

---

## 🛠️ Tecnologías Utilizadas

### Back-End
* **Node.js & Express:** Entorno de ejecución y framework para la construcción de los *endpoints* RESTful.
* **Swagger (swagger-jsdoc & swagger-ui-express):** Documentación y pruebas interactivas de la API.
* **CORS:** Habilitación de comunicación segura entre el servidor y el cliente web.

### Front-End
* **ReactJS (v18) & Vite:** Biblioteca de interfaz de usuario y herramienta de compilación rápida.
* **React Router DOM:** Enrutamiento y navegación SPA (*Single Page Application*) sin recargas de página.
* **Axios:** Cliente HTTP basado en promesas para el consumo de servicios REST.
* **Context API & Hooks:** Gestión de estado global (`useReducer`, `useContext`) y ciclo de vida (`useEffect`, `useState`).

---

## 📁 Estructura del Repositorio

```text
ProyectoSotfware/
├── backend/
│   ├── package.json
│   └── server.js                  # Servidor Express, rutas REST, Swagger y manejo de errores
├── frontend/
│   ├── index.html
│   ├── package.json
│   └── src/
│       ├── components/
│       │   ├── TicketForm.jsx     # Formulario de creación de incidencias
│       │   └── TicketList.jsx     # Tablero principal y filtrado de tickets
│       ├── context/
│       │   └── TicketsContext.jsx # Estado global con Context API, useReducer y Axios
│       ├── App.jsx                # Configuración de rutas (React Router) y navegación
│       └── main.jsx               # Punto de entrada de React
├── Actividad4_HelpDesk_APA7.docx  # Documento teórico entregable bajo Normas APA 7.ª ed.
├── .gitignore
└── README.md



Instalación y Ejecución LocalRequisitos previosTener instalado Node.js (versión 18 o superior) y npm.1. Clonar el repositorioBashgit clone [https://github.com/TU-USUARIO/helpdesk-aplicacion-web-ii.git](https://github.com/TU-USUARIO/helpdesk-aplicacion-web-ii.git)
cd helpdesk-aplicacion-web-ii
2. Configurar e iniciar el Back-EndAbre una terminal, accede a la carpeta backend, instala las dependencias y levanta el servidor:Bashcd backend
npm install
npm start
Servidor API: http://localhost:3001Documentación Swagger: http://localhost:3001/api-docs3. Configurar e iniciar el Front-EndAbre una segunda terminal (sin cerrar la del back-end), accede a la carpeta frontend, instala las dependencias y ejecuta el entorno de desarrollo:Bashcd frontend
npm install
npm run dev
Aplicación Web: http://localhost:5173/🔌 Endpoints de la API RESTMétodoRutaDescripciónGET/api/ticketsObtiene el listado completo de tickets registrados.POST/api/ticketsRegistra un nuevo ticket de soporte técnico.PUT/api/tickets/:idActualiza el estado de un ticket existente (Abierto, En Proceso, Cerrado).DELETE/api/tickets/:idElimina un ticket específico según su ID.
