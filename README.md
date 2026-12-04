# Practica 8 - Arquitectura MVC y JWT

Esta practica es una continuacion de la practica 7. Se organizo la API de productos utilizando la arquitectura MVC y se agrego un sistema de registro e inicio de sesion con JWT.

## Tecnologias utilizadas

- Node.js
- Express
- MongoDB
- Mongoose
- dotenv
- bcryptjs
- jsonwebtoken

## Funcionalidades

- Registro de usuarios.
- Inicio de sesion.
- Consulta de productos.
- Creacion, actualizacion y eliminacion de productos con token.
- Proteccion de contraseñas con bcrypt.

## Instalacion

1. Ejecutar npm install.
2. Configurar el archivo .env con MONGODB_URI, PORT y JWT_SECRET.
3. Ejecutar node app.js.

## Rutas de la API

| Metodo | Ruta | Acceso |
|---|---|---|
| POST | /auth/registro | Publico |
| POST | /auth/login | Publico |
| GET | /productos | Publico |
| GET | /productos/:id | Publico |
| POST | /productos | Token |
| PUT | /productos/:id | Token |
| DELETE | /productos/:id | Token |

## Autor

Angel Gabriel Moquete de la Rosa

Matricula: 2024-1771