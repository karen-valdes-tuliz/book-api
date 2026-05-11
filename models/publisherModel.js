//Archivo para manear los datos de las editoriales
const fs = require('fs');
const path = require ('path');

//Importamos UUID para generar ID's únicos
const { v4: uuidv4 } = require ('uuid');

//Ruta al archivo publishers.json
const rutaPublishers = path.join(__dirname, '..', 'data', 'publishers.json');

//Función para obtener todas las editoriales
function getAllPublishers() {
    const data = fs.readFileSync(rutaPublishers, 'utf8');
    return JSON.parse(data);
}

//Función para guardar todas las editoriales
function savePublishers(publishers) {
    const data = JSON.stringify(publishers, null, 2);
    fs.writeFileSync(rutaPublishers, data);
}

//Función para agregar una editorial
function addPublisher(nombre, pais) {
    const publishers = getAllPublishers();
    const nuevaEditorial = {
        id: uuidv4(),
        nombre: nombre,
        pais: pais
    };
    publishers.push(nuevaEditorial);
    savePublishers(publishers);
    return nuevaEditorial;
}

//Exporto las funciones para usarlas en otros archivos
module.exports = {
    getAllPublishers,
    savePublishers,
    addPublisher
};