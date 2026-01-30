/* Desarrolla la función consultarElementos, donde utilizando la herramienta axios realice una solicitud GET al servidor con URL https://api.restful-api.dev/objects para consultar todos registros almacenados en la API.

El resultado de la petición será un objeto JSON con todos los elementos y sus datos. Esta respuesta se debe imprimir en consola. */

function consultarElementos() {
    axios.get('https://api.restful-api.dev/objects')
    .then(respuesta => console.log(respuesta.data))
    .catch(error => console.error(error))
}