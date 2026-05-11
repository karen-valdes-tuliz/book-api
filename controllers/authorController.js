//Controlador para manejar comandos relacionados con autores
const authorModel = require('../models/authorModel');
//Importamos la vista para formatear la respuesta
const authorView = require('../views/authorView');

//Función que se ejecuta cuando el cliente pide los autores
function getAuthors() {
    //Obtenemos los autores del modelo
    const autores = authorModel.getAllAuthors();

    //Formateamos la respuesta usando view
    const respuesta = authorView.formatAuthors(autores);

    //Devolvemos la respuesta
    return respuesta;
}

//Exportamos la función
module.exports = {
    getAuthors
};