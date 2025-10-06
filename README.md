# Inventario Backend - FORMOTEX

## Descripción
Este proyecto es un backend para la gestión de inventario de equipos informáticos de la empresa **FORMOTEX**. Está desarrollado en **Node.js + Express + TypeScript**, con autenticación JWT y roles de usuario (`admin` y `user`). Utiliza **MongoDB** como base de datos y sigue buenas prácticas de modularización.

---

## **Requisitos del Proyecto**
- Node.js (v16 o superior)
- MongoDB
- Dependencias del proyecto (ver `package.json`)

---

## **Instalación y Ejecución**

### 1. Clonar el repositorio

```bash
git clone https://github.com/mariano1806/Desarrollo-con-TypeScript.git
cd inventario-backend
```

### 2.Instalar dependencias

```bash
npm install
```

### 3.Configurar variables de entorno
Crear un archivo .env en la raíz del proyecto con las siguientes variables:

```bash
PORT=4000
MONGODB_URI=mongodb://127.0.0.1:27017/inventario
JWT_SECRET=contraseña123
```

### 4.Iniciar el servidor

```bash
npm run dev
```
El servidor estará disponible en http://localhost:4000

## Estructura del Proyecto

```bash
├── INVENTARIO-BACKEND/
├── config/         # Conexion a la base de datos
├── controllers/    # Controladores para manejar solicitudes HTTP
├── models/         # Modelos de Mongoose (Equipo, Usuario)
├── routes/         # Rutas de Express
├── services/       # Lógica de negocio
├── middlewares/    # Middlewares (autenticación, validación)
├── utils/          # Funciones auxiliares (generación de JWT)
├── src/index.ts    # Configuración del servidor
```

## **Endpoints Principales**

### Autenticación
- **POST /api/auth/register-first-admin** - Crea el primer usuario administrador.  
  Requiere los campos: `nombre`, `email`, `password`.

- **POST /api/auth/register** - Registra un nuevo usuario (solo accesible para administradores autenticados).  
  Requiere token válido, rol admin y los campos: `nombre`, `email`, `password`.

- **POST /api/auth/login** - Inicia sesión de usuario con `email` y `password`.  
  Devuelve un token JWT si las credenciales son correctas.

### Equipos
- **POST /api/equipos** - Crear un equipo (requiere autenticación).  
- **GET /api/equipos** - Listar equipos (requiere autenticación).

## Decisiones Técnicas
### 1. Base de Datos

MongoDB: Se eligió por su flexibilidad para manejar datos no estructurados y su fácil integración con Mongoose.

### 2. Autenticación

JWT: Se implementó para garantizar la seguridad de los endpoints y manejar roles (admin y user).

### 3. Validaciones

express-validator: Se usó para validar campos en las solicitudes HTTP.

Middlewares personalizados: Para verificar tokens y roles.

### 4. Estructura de Carpetas

Separación por capas: Controladores, servicios, modelos y middlewares están separados para mejorar la mantenibilidad.

### 5. Tipado Estricto

TypeScript: Se aplicó tipado estricto en todo el proyecto para reducir errores en tiempo de desarrollo.