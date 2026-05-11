// Vista para formatear la respuesta de libros
function formatBooks(libros) {
    //Convertimos el array a JSON
    return JSON.stringify(libros, null, 2);
}
// Exportamos la función para usarla en el controlador
module.exports = {
    formatBooks
};