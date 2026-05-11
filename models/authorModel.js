//Archivo para manejar los datos de los autores
const fs = require('fs');
const path = require('path');

//Importamos UUID para generar ID's únicos
const { v4: uuidv4 } = require ('uuid');

//Ruta al archivo authors.json
const rutaAuthors = path.join(__dirname, '..', 'data', 'authors.json');

//Función para obtener todos los autores
function getAllAuthors() {
    const data = fs.readFileSync(rutaAuthors, 'utf8');
    return JSON.parse(data);
}

//Función para guardar todos los autores
function saveAuthors(authors) {
    const data = JSON.stringify(authors, null, 2);
    fs.writeFileSync(rutaAuthors, data);
}

//Función para agregar un autor
function addAuthor(nombre, nacionalidad) {
    const authors = getAllAuthors();
    const nuevoAutor = {
        id: uuidv4(),
        nombre: nombre,
        nacionalidad: nacionalidad
    };
    authors.push(nuevoAutor);
    saveAuthors(authors);
    return nuevoAutor;
}

//Exporto las funciones para usarlas en otros archivos
module.exports = {
    getAllAuthors,
    saveAuthors,
    addAuthor
};