// Controlador para manejar comandos relacionados con libros
//Importamos el modelo para acceder a los datos
const bookModel = require('../models/bookModel');
//Importamos la vista para formatear la respuesta
const bookView = require('../views/bookView');

//Función que se ejecuta cuando el cliente pide los libros
function getBooks() {
    //Obtenemos los libros del modelo
    const libros = bookModel.getAllBooks();
    
    //Formateamos la respuesta usando view
    const respuesta = bookView.formatBooks(libros);
    
    //Devolvemos la respuesta
    return respuesta;
}

//Exportamos la función
module.exports = {
    getBooks
};