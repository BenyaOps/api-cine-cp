# Cine API

## Descripción

Cine API es una aplicación diseñada para gestionar información sobre películas, géneros, usuarios y reseñas.

## Características

- Consulta de catálogo de películas
- Gestión de usuarios y autenticación
- Sistema de reseñas y calificaciones
- Filtrado por género y año
- Búsqueda avanzada

## Requisitos

- Node.js 14+
- npm o yarn
- Base de datos (especificar cual)

## Instalación

```bash
git clone <repository-url>
cd cine-api
npm install
```

## Configuración

1. Crea un archivo `.env` en la raíz del proyecto
2. Configura las variables de entorno necesarias

## Uso

```bash
npm start
```

## Estructura del Proyecto

```
cine-api/
├── src/
├── routes/
├── models/
├── controllers/
└── config/
```

## API Endpoints

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/movies` | Obtener todas las películas |
| GET | `/movies/:id` | Obtener película por ID |
| POST | `/movies` | Crear nueva película |

## Contribuir

Las contribuciones son bienvenidas. Por favor abre un issue o pull request.

## Licencia

MIT
