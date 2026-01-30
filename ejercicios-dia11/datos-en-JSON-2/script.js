/* Dado el archivo auxiliar datos.json, obtener los datos de dicho archivo utilizando XMLHttpRequest y asigne cada campo a la variable correspondiente ya declarada. */

let nombre;
let calle;
let ciudad;
let cantEstudiantes;
let estudiantes;

function obtenerDatos() {
    let datosJson;
    let xhr = new XMLHttpRequest();
    xhr.open('GET', "datos.json", true);
    xhr.responseType = 'json';
    xhr.onload = function() {
        if(xhr.status === 200) {
            datosJson = xhr.response;
            nombre = datosJson.nombre;
            calle = datosJson.calle;
            cantEstudiantes = datosJson.cantEstudiantes;
            estudiantes = datosJson.estudiantes
        }
    }
}