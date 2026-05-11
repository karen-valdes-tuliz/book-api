// Controlador para manejar comandos relacionados con editoriales
//Importamos el modelo para acceder a los datos
const publisherModel = require('../models/publisherModel');
//Importamos la vista para formatear la respuesta
const publisherView = require('../views/publisherView');

//Función que se ejecuta cuando el cliente pide las editoriales
function getPublishers() {
    //Obtenemos las editoriales del modelo
    const editoriales = publisherModel.getAllPublishers();
    
    //Formateamos la respuesta usando view
    const respuesta = publisherView.formatPublishers(editoriales);
    
    // Devolvemos la respuesta
    return respuesta;
}

//Exportamos la función
module.exports = {
    getPublishers
};