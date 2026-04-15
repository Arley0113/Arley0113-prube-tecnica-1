Prueba Técnica - Autenticacion de Usuarios

Este proyecto es una prueba tecnica donde desarrolle un sistema de autenticacion de usuarios. Tiene un backend con Node.js y Express, una base de datos en MongoDB y un frontend hecho en Angular.

 Tecnologias usadas

 Node.js
 Express
 MongoDB
 JWT
 bcryptjs
 Angular

 Requisitos

 Tener Node.js instalado
Tener MongoDB corriendo en tu computador
Tener Angular CLI instalado

Como correr el proyecto

Primero clona el repositorio y luego sigue los pasos de abajo.

Backend

Entra a la carpeta del backend e instala las dependencias:

```
cd backend
npm install
```

Crea un archivo .env con lo siguiente:

```
PORT=3000
MONGODB_URI=mongodb://localhost:27017/auth_db
JWT_SECRET=tu_clave_secreta
```

Inicia el servidor:

```
npm run dev
```

El backend queda corriendo en http://localhost:3000

 Frontend

Entra a la carpeta del frontend e instala las dependencias:

```
cd frontend
npm install
ng serve
```

La aplicacion queda disponible en http://localhost:4200
 Endpoints

 POST /api/users/register - registrar usuario
 POST /api/users/login - iniciar sesion, devuelve el token
 GET /api/users - ver todos los usuarios (requiere token)
 GET /api/users/:id - ver un usuario (requiere token)
 PUT /api/users/:id - actualizar usuario (requiere token)
 DELETE /api/users/:id - eliminar usuario (requiere token)

Para las rutas que necesitan token hay que enviarlo en el header asi:

```
Authorization: Bearer el_token_aqui
```

 Como funciona

Desde el frontend el usuario puede registrarse y luego iniciar sesion. Al iniciar sesion el sistema genera un token JWT que se guarda en el navegador. Con ese token se puede acceder al dashboard donde se ven todos los usuarios y se pueden editar o eliminar.
