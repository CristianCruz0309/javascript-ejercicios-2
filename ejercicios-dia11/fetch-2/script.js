/* Dado el archivo auxiliar datos.json, obtener los datos de dicho archivo utilizando fetch y asigne cada campo a la variable correspondiente ya declarada. */

let nombre;
let calle;
let ciudad;
let cantEstudiantes;
let estudiantes;

function obtenerDatos() {
    let datosJson;
    fetch('persona.json')
    .then(res => res.json())
    .then((salida) => {
        datosJson = salida;
        nombre = datosJson.nombre;
        calle = datosJson.calle;
        ciudad = datosJson.calle;
        cantEstudiantes = datosJson.cantEstudiantes;
        estudiantes = datosJson.estudiantes;
    })
}