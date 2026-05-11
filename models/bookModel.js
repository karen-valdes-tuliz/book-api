//Archivo para manejar los datos de los libros

const fs = require('fs');
const path = require('path');

//Importamos UUID para generar ID's únicos
const { v4: uuidv4 } = require ('uuid');

//Ruta al archivo books.json
const rutaBooks = path.join(__dirname, '..', 'data', 'books.json');

//Función para obtener todos los libros
function getAllBooks() {
    const data = fs.readFileSync(rutaBooks, 'utf8');
    return JSON.parse(data);
}

//Función para guardar todos los libros
function saveBooks(books) {
    const data =JSON.stringify(books, null, 2);
    fs.writeFileSync(rutaBooks, data);
}

//Función para agregar un libro, en el cual, recibe título, autor, año y género.
function addBook(titulo, autor, anio, genero) {
    //Traemos los libros actuales
    const books = getAllBooks();

    //Creamos el libro con un ID único
    const nuevoLibro = {
        id: uuidv4(),
        titulo: titulo,
        autor: autor,
        anio: anio,
        genero: genero,
        disponible: true
    };

    //Agregamos el libro al array
    books.push(nuevoLibro);
    //Guardamos el array actualizado 
    saveBooks(books);
    //Devolvemos el libro creado
    return nuevoLibro;
}

// /Exporto las funciones para usarlas en otros archivos
module.exports = {
    getAllBooks,
    saveBooks,
    addBook
};