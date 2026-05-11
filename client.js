//Client.js- Cliente TCP para la API de la biblioteca
//Importamos el módulo net para la conexión TCP
const net = require('net');
//Importamos readline-sync para preguntar al usuario
const readline = require('readline-sync');
//Configuramos UTF-8 para que los emojis y acentos se vean bien
process.stdout.setEncoding('utf8');

//Creamos al cliente y nos conectamos al servidor en el puerto 8080
const client = net.createConnection({port: 8080}, () => {
    console.log("🟢 Conectado al servidor de la biblioteca 🟢");
    sendCommand();    
});

//Recibimos la respuesta del servidor
client.on('data', (data) => {
    console.log('\n 💻Respuesta del servidor: ');
    console.log(data.toString());
    sendCommand();
});

//Avisamos al cliente cuando el servidor cierra la conexión
client.on('end', () => {
    console.log('🔴Se encuentra desconectado del servidor🔴');   
});

//Avisamos si hay un error en la conexión
client.on('error', (err) => {
    console.log('⚠️ ERROR EN LA CONEXIÓN ⚠️', err.message);
});

//Avisamos cuando el servidor cierra completamente
client.on('close', () => {
    console.log('Conexión cerrada.');
    
});

//Función que muestra el menú interactivo. El usuario elige un número y no necesita escribir el comando completo
function sendCommand() {
    //Estas son las opciones que se van a mostrar
    const opciones = [
        'GET BOOKS', 
        'GET AUTHORS',
        'GET PUBLISHERS',
        'ADD BOOK',
        'ADD AUTHOR',
        'ADD PUBLISHER',
        'SALIR'
    ];

    //Mostramos el menú y guardamos la opción elegida
    const seleccion = readline.keyInSelect(opciones, 'Elija una opcion: ');
    //Si el usuario cancela o quiere salir

    if (seleccion === -1 || opciones[seleccion] === 'SALIR') {
        //Pedimos una confirmación antes de salir
        const confirmar = readline.keyInYN(' ¿Seguro que quiere salir? ');

        if (confirmar) {
            //Si confirma, cerramos la conexión
            console.log('👋🏻 Adios!');
            client.end();
        } else {
            //Si no quiere salir, volvemos a mostrarle el menú
            sendCommand();
        }
        }
    // Si eligió ADD BOOK
    //Pedimos los datos del libro al usuario
    else if (opciones[seleccion] === 'ADD BOOK') {
        const titulo = readline.question('Título: ');
        const autor = readline.question('Autor: ');
        const anio = readline.questionInt('Año: ');
        const genero = readline.question('Género: ');
        const comando = `ADD BOOK|${titulo}|${autor}|${anio}|${genero}`;
        client.write(comando);
    }
    // Si eligió ADD AUTHOR
    //Pedimos los datos del autor al usuario
    else if (opciones[seleccion] === 'ADD AUTHOR') {
        const nombre = readline.question('Nombre: ');
        const nacionalidad = readline.question('Nacionalidad: ');
        const comando = `ADD AUTHOR|${nombre}|${nacionalidad}`;
        client.write(comando);
    }
    // Si eligió ADD PUBLISHER
    //Pedimos los datos de la editorial al usuario
    else if (opciones[seleccion] === 'ADD PUBLISHER') {
        const nombre = readline.question('Nombre: ');
        const pais = readline.question('País: ');
        const comando = `ADD PUBLISHER|${nombre}|${pais}`;
        client.write(comando);
    }
    else {
        // Para GET BOOKS, GET AUTHORS, GET PUBLISHERS, si el usuario elegió un comando válido, lo enviamos al servidor 
        client.write(opciones[seleccion]);
    }
}