//Vista para formatear la respuesta de autores
function formatAuthors(autores) {
    //Convertimos el array a JSON
    return JSON.stringify(autores, null, 2);
}

//Exportamos la función para usarla en el controlador
module.exports = {
    formatAuthors
};