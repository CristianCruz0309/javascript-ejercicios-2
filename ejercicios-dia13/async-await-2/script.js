/* Utilizando las palabras claves async y await, transformar el código de la función request(url) en una función asíncrona que simule ser sincrona. */

async function request(url) {
    let respuesta = await fetch(url);
    return await respuesta.json();
}