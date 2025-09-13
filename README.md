# Gestor de Voluntarios y Turnos - Coordinador Iglesia

Una aplicación web moderna y elegante para gestionar voluntarios, eventos y turnos en organizaciones religiosas. Diseñada específicamente para coordinadores de iglesia que necesitan organizar eficientemente los servicios y actividades.

## 🚀 Características Principales

### ✨ Funcionalidades MVP
- **Gestión de Eventos**: Crear, editar y eliminar eventos con detalles completos
- **Registro de Voluntarios**: Administrar información de voluntarios, habilidades y disponibilidad
- **Gestión de Turnos**: Crear turnos con roles específicos, horarios y requisitos
- **Asignación de Voluntarios**: Sistema inteligente para asignar voluntarios a turnos
- **Solicitudes de Intercambio**: Permitir y gestionar intercambios entre voluntarios
- **Exportación CSV**: Exportar listas de voluntarios para análisis externo

### 🎨 Diseño y UX
- **Diseño Responsivo**: Optimizado mobile-first con layout de 12 columnas
- **Paleta de Colores Profesional**:
  - Primario: `#0B2545` (Azul marino profundo)
  - Secundario: `#0A74DA` (Azul brillante)
  - Acento: `#F2C94C` (Amarillo dorado)
  - Fondo: `#F8FAFC` (Gris claro)
  - Texto: `#111827` (Gris oscuro)
- **Tipografías Elegantes**:
  - Encabezados: Playfair Display
  - Texto: Inter
- **Transiciones Suaves**: 180-260ms para una experiencia fluida
- **Accesibilidad**: Contraste ≥4.5:1, navegación por teclado, etiquetas ARIA

### 📱 Interfaz Adaptativa
- **Desktop**: Sidebar fijo con navegación completa
- **Mobile**: Menú hamburguesa con overlay
- **Componentes Reutilizables**: Modal, Sidebar, VolunteerSelect

## 🛠️ Tecnologías Utilizadas

- **Frontend**: React 18 + Vite
- **Styling**: Tailwind CSS
- **Routing**: React Router DOM
- **Forms**: React Hook Form
- **Icons**: Lucide React
- **Notifications**: React Hot Toast
- **Date Handling**: date-fns
- **State Management**: React Context + useReducer

## 📦 Instalación y Configuración

### Prerrequisitos
- Node.js 16+ 
- npm o yarn

### Instalación

1. **Clonar el repositorio**
```bash
git clone <repository-url>
cd gestor-voluntarios-iglesia
```

2. **Instalar dependencias**
```bash
npm install
```

3. **Iniciar servidor de desarrollo**
```bash
npm run dev
```

4. **Abrir en el navegador**
```
http://localhost:3000
```

### Comandos Disponibles

```bash
# Desarrollo
npm run dev          # Inicia servidor de desarrollo

# Producción
npm run build        # Construye para producción
npm run preview      # Vista previa de build de producción

# Calidad de código
npm run lint         # Ejecuta ESLint
```

## 🏗️ Estructura del Proyecto

```
src/
├── components/          # Componentes reutilizables
│   ├── Modal.jsx       # Modal genérico
│   ├── Sidebar.jsx     # Navegación desktop
│   ├── MobileMenu.jsx  # Navegación mobile
│   └── VolunteerSelect.jsx # Selector de voluntarios
├── pages/              # Páginas principales
│   ├── Dashboard.jsx   # Panel principal
│   ├── Events.jsx      # Gestión de eventos
│   ├── Volunteers.jsx  # Gestión de voluntarios
│   ├── Shifts.jsx      # Gestión de turnos
│   └── SwapRequests.jsx # Solicitudes de intercambio
├── context/            # Estado global
│   └── AppContext.jsx  # Context principal
├── App.jsx            # Componente raíz
├── main.jsx           # Punto de entrada
└── index.css          # Estilos globales
```

## 📊 Gestión de Estado

La aplicación utiliza React Context con useReducer para manejar el estado global:

### Entidades Principales
- **Events**: Eventos de la iglesia
- **Volunteers**: Información de voluntarios
- **Shifts**: Turnos de trabajo
- **SwapRequests**: Solicitudes de intercambio

### Persistencia
- **LocalStorage**: Almacenamiento local automático
- **Preparado para**: Firestore o PostgreSQL

## 🔧 API Specification (Preparada para Backend)

### Base URL
```
https://api.gestor-voluntarios.com/v1
```

### Endpoints

#### Eventos
```http
GET    /events                 # Listar eventos
POST   /events                 # Crear evento
GET    /events/:id             # Obtener evento
PUT    /events/:id             # Actualizar evento
DELETE /events/:id             # Eliminar evento
```

#### Voluntarios
```http
GET    /volunteers             # Listar voluntarios
POST   /volunteers             # Crear voluntario
GET    /volunteers/:id         # Obtener voluntario
PUT    /volunteers/:id         # Actualizar voluntario
DELETE /volunteers/:id         # Eliminar voluntario
GET    /volunteers/export      # Exportar CSV
```

#### Turnos
```http
GET    /shifts                 # Listar turnos
POST   /shifts                 # Crear turno
GET    /shifts/:id             # Obtener turno
PUT    /shifts/:id             # Actualizar turno
DELETE /shifts/:id             # Eliminar turno
POST   /shifts/:id/assign      # Asignar voluntario
DELETE /shifts/:id/assign/:volunteerId # Desasignar voluntario
```

#### Intercambios
```http
GET    /swap-requests          # Listar solicitudes
POST   /swap-requests          # Crear solicitud
PUT    /swap-requests/:id      # Actualizar estado
DELETE /swap-requests/:id      # Eliminar solicitud
```

### Modelos de Datos

#### Event
```json
{
  "id": "string",
  "name": "string",
  "description": "string",
  "date": "YYYY-MM-DD",
  "startTime": "HH:mm",
  "endTime": "HH:mm",
  "location": "string",
  "status": "active|inactive"
}
```

#### Volunteer
```json
{
  "id": "string",
  "name": "string",
  "email": "string",
  "phone": "string",
  "skills": ["string"],
  "availability": ["string"],
  "status": "active|inactive"
}
```

#### Shift
```json
{
  "id": "string",
  "eventId": "string",
  "role": "string",
  "startTime": "HH:mm",
  "endTime": "HH:mm",
  "slots": "number",
  "assignedVolunteers": ["string"],
  "requirements": "string"
}
```

#### SwapRequest
```json
{
  "id": "string",
  "requesterId": "string",
  "targetId": "string",
  "shiftId": "string",
  "reason": "string",
  "status": "pending|approved|rejected",
  "createdAt": "ISO 8601"
}
```

## 🎯 Validaciones Implementadas

### Eventos
- Nombre requerido
- Fecha válida
- Horarios lógicos (inicio < fin)
- Ubicación requerida

### Voluntarios
- Email válido y único
- Nombre requerido
- Validación de habilidades y disponibilidad

### Turnos
- Evento válido requerido
- Número de slots entre 1-20
- Horarios válidos
- No exceder capacidad de slots

### Intercambios
- Voluntario solicitante debe estar asignado
- Voluntario objetivo no debe estar asignado
- Motivo requerido
- Validación de duplicados

## 🌐 Accesibilidad

- **Contraste**: Todos los colores cumplen WCAG 2.1 AA (≥4.5:1)
- **Navegación por Teclado**: Todos los elementos interactivos
- **ARIA Labels**: Etiquetas descriptivas para lectores de pantalla
- **Focus Management**: Indicadores visuales claros
- **Semantic HTML**: Estructura semántica correcta

## 📱 Responsive Design

### Breakpoints
- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

### Adaptaciones
- Sidebar → Menú hamburguesa en mobile
- Grid responsive (1-2-3 columnas)
- Formularios apilados en mobile
- Botones de tamaño táctil

## 🚀 Próximas Funcionalidades

- [ ] Autenticación y autorización
- [ ] Notificaciones push
- [ ] Check-in con QR codes
- [ ] Reportes y analytics
- [ ] Integración con calendario
- [ ] API REST completa
- [ ] Base de datos PostgreSQL/Firestore

## 🤝 Contribución

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT - ver el archivo [LICENSE](LICENSE) para detalles.

## 📞 Soporte

Para soporte técnico o preguntas:
- Email: soporte@gestor-voluntarios.com
- Documentación: [docs.gestor-voluntarios.com](https://docs.gestor-voluntarios.com)

---

**Desarrollado con ❤️ para la comunidad religiosa**