//Vista para formatear la respuesta de editoriales
function formatPublishers(editoriales) {
    //Convertimos el array a JSON
    return JSON.stringify(editoriales, null, 2);
}
//Exportamos la función para usarla en el controlador
module.exports = {
    formatPublishers
};