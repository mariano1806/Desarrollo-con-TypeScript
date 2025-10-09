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

Perfecto, acá tenés el contenido listo para copiar directamente en tu **`README.md`**, con todo el formato correcto en **Markdown**, incluyendo encabezados (`#`, `##`, etc.) y los bloques de código con `bash` para que se vean como consola en GitHub.

Podés copiarlo tal cual y se verá bien formateado.

---

# Implementación de Docker Compose en un Servidor

## Objetivo

Contenerizar el servidor desarrollado previamente en TypeScript, utilizando Docker Compose, de modo que tanto la aplicación como la base de datos puedan ejecutarse en contenedores interconectados con un solo comando.

---

## Descripción de Archivos

### Dockerfile

Define cómo se construye la imagen del servidor Node.js.
Incluye los siguientes pasos:

* Usa la imagen base `node:20-alpine`.
* Copia los archivos del proyecto.
* Instala las dependencias con `npm install`.
* Copia el resto del código fuente.
* Ejecuta el comando `npm run dev` para iniciar la aplicación en modo desarrollo.

### .dockerignore

Excluye archivos y carpetas innecesarias del contexto de construcción de Docker, como:

```
node_modules
dist
.env
.git
npm-debug.log
```

### docker-compose.yml

Orquesta los contenedores de la aplicación y la base de datos.
Contiene dos servicios principales:

* **api**: contenedor para el servidor Node.js.
* **mongo**: contenedor para la base de datos MongoDB.

Ambos servicios están conectados en la misma red interna y utilizan volúmenes para mantener los datos persistentes.
El contenedor `api` depende del contenedor `mongo`, garantizando que la base de datos se inicie primero.

---

## Variables de Entorno

El archivo `.env.example` contiene las variables necesarias para ejecutar el proyecto.
Antes de iniciar los contenedores, se debe crear un archivo `.env` con los valores reales.

Ejemplo de contenido del archivo `.env.example`:

```
PORT=3000
JWT_SECRET=tu_clave_secreta
MONGO_URI=mongodb://mongo:27017/formotex_inventario
```

---

## Instrucciones para levantar el entorno

### 1. Construir y levantar los contenedores

Ejecutar el siguiente comando desde la raíz del proyecto:

```bash
docker-compose up --build
```

Este comando:

* Construye las imágenes necesarias.
* Levanta los servicios `api` y `mongo`.
* Crea una red interna entre ambos contenedores.

### 2. Verificar el funcionamiento

Una vez iniciado, el servidor debería estar disponible en:

```
http://localhost:4000
```

La base de datos MongoDB estará disponible en el contenedor `formotex_db_dev` y accesible desde:

```
mongodb://localhost:27017/formotex_inventario
```

### 3. Detener los contenedores

Para detener los contenedores en ejecución:

```bash
docker-compose down
```

Si se desea eliminar también los volúmenes (por ejemplo, para limpiar la base de datos):

```bash
docker-compose down -v
```

---

## Notas adicionales

* Los cambios realizados en el código local se reflejan automáticamente dentro del contenedor gracias al volumen sincronizado.
* Los datos de la base de datos se mantienen incluso si los contenedores se eliminan, debido al volumen persistente `mongo-data`.
* Si se utiliza un cliente como MongoDB Compass, se puede conectar usando la URI:

```
mongodb://localhost:27017/formotex_inventario
```

---

## Entrega final

El repositorio debe incluir los siguientes archivos:

```
Dockerfile
.dockerignore
docker-compose.yml
.env.example
README.md
```

Con estos archivos, el entorno puede levantarse completamente con un solo comando utilizando Docker Compose.

---
