# 📚 API de Gestión de Biblioteca

## Descripción
API para gestionar una biblioteca usando un servidor TCP implementado con Node.js. Permite listar y agregar libros, autores y editoriales.

## Requisitos
- Node.js instalado
- npm (viene con Node.js)

## Instalación
npm install

## Ejecución
Servidor: node server.js
Cliente: node client.js

## Comandos disponibles
GET BOOKS - Muestra todos los libros
GET AUTHORS - Muestra todos los autores
GET PUBLISHERS - Muestra todas las editoriales
ADD BOOK|título|autor|año|género - Ejemplo: ADD BOOK|One Piece|Oda|1997|Aventura
ADD AUTHOR|nombre|nacionalidad - Ejemplo: ADD AUTHOR|Oda|Japón
ADD PUBLISHER|nombre|país - Ejemplo: ADD PUBLISHER|Shueisha|Japón

## Estructura del proyecto
book-api/
├── data/
├── models/
├── controllers/
├── views/
├── server.js
├── client.js
└── package.json

## Comandos desde el menú
Al ejecutar node client.js, se muestra un menú interactivo:

1. GET BOOKS
2. GET AUTHORS
3. GET PUBLISHERS
4. ADD BOOK
5. ADD AUTHOR
6. ADD PUBLISHER
7. SALIR

Para los comandos ADD, el cliente pregunta los datos paso a paso.

## Autora
Karen Ariadna Valdes Tuliz
