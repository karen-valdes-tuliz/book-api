// server.js - Servidor para la API de la biblioteca
// Importamos el módulo net para poder crear el servidor TCP
const net = require('net');

//Importamos el modelo de libros para leer/escribir datos
const bookModel = require('./models/bookModel');

//Importamos el modelo de autores para leer/escribir datos
const authorModel = require('./models/authorModel');

//Importamos el modelo de editoriales para leer/escribir datos
const publisherModel = require('./models/publisherModel');

//Importamos controlador de libros
const bookController = require('./controllers/bookController');

//Importamos controladores de autores
const authorController = require('./controllers/authorController');

//Importamos controladores de editoriales
const publisherController = require('./controllers/publisherController');

//Configuramos UTF-8 para que los emojis y acentos se vean bien
process.stdout.setEncoding('utf8');

// Esta función se ejecuta cada vez que alguien se conecta
const server = net.createServer((socket) => {
    // Cuando el cliente se conecta, esto aparece en la terminal:
    console.log('🟢 Cliente conectado 🟢');

    // Escuchamos los datos que envía el cliente
    socket.on('data', (data) => {
        // Convertimos los datos a texto
        const mensaje = data.toString().trim();
        // Mostramos el mensaje en la terminal
        console.log('✅ Mensaje recibido:', mensaje);

        //Procesamos el comando
        //Si el cliente pide libros
        if (mensaje === 'GET BOOKS') {
            const respuesta = bookController.getBooks();
            socket.write(respuesta + '\n');
        }
        //Si el cliente pide autores
        else if (mensaje === 'GET AUTHORS') {
            const respuesta = authorController.getAuthors();
            socket.write(respuesta + '\n');
        }
        //Si el cliente pide editoriales 
        else if (mensaje === 'GET PUBLISHERS') {
            const respuesta = publisherController.getPublishers();
            socket.write(respuesta + '\n');
        }
        //Comando para agregar un libro
        else if (mensaje.startsWith('ADD BOOK')) {
            const partes = mensaje.split('|');
            if (partes.length === 5) {
                const nuevoLibro = bookModel.addBook(partes[1], partes[2], parseInt(partes[3]), partes[4]);
                socket.write(`✅ Libro agregado: ${JSON.stringify(nuevoLibro)}\n`);
            } else {
                socket.write('❌ Formato incorrecto. Usá: ADD BOOK|título|autor|año|género');
            }
        }
        //Comando para agregar un autor
        else if (mensaje.startsWith('ADD AUTHOR')) {
            const partes = mensaje.split('|');
            if (partes.length === 3) {
                const nuevoAutor = authorModel.addAuthor(partes[1], partes[2]);
                socket.write(`✅ Autor agregado: ${JSON.stringify(nuevoAutor)}\n`);
            } else {
                socket.write('❌ Formato incorrecto. Usá: ADD AUTHOR|nombre|nacionalidad');
            }
        }
        //Comando para agregar una editorial
        else if (mensaje.startsWith('ADD PUBLISHER')) {
            const partes = mensaje.split('|');
            if (partes.length === 3) {
                const nuevaEditorial = publisherModel.addPublisher(partes[1], partes[2]);
                socket.write(`✅ Editorial agregada: ${JSON.stringify(nuevaEditorial)}\n`);
            } else {
                socket.write('❌ Formato incorrecto. Usá: ADD PUBLISHER|nombre|país');
            }
        }
        else {
            //Si no se reconoce un comando, damos un aviso
            socket.write('❌ Comando no reconocido. Comandos disponibles: GET BOOKS, GET AUTHORS, GET PUBLISHERS, ADD BOOK, ADD AUTHOR, ADD PUBLISHER');
        }
    });   // ← Cierra socket.on('data')

    // Cuando el cliente se desconecta
    socket.on('end', () => {
        console.log('🔴 Cliente desconectado 🔴');
    });

    // Si hay un error en la conexión con el cliente
    socket.on('error', (err) => {
        console.log('❌ ERROR EN LA CONEXIÓN:', err.message);
        socket.write(`Error: ${err.message}\n`);
    });

    // Cuando el socket se cierra
    socket.on('close', () => {
        console.log('El socket se ha cerrado');
    });
});   // ← Cierra net.createServer

// Manejo de errores del servidor
server.on('error', (err) => {
    console.log('❌ ERROR DEL SERVIDOR:', err.message);
});

// El servidor empieza a escuchar en el puerto 8080
server.listen(8080, () => {
    console.log('Servidor escuchando en el puerto 8080');
});