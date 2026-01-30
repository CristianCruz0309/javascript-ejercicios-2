/* Haciendo uso de lo visto en la clase anterior, implementar la función automatizarSuma() que debe calcular y guardar el resultado de sumar el contenido de los inputs en la variable sumaTotal. Para ello, hacer uso de la propiedad children vista y tener en cuenta que la estructura de elementos en nuestra página HTML es la siguiente:

<div id="contenido">

<p>

<input>

Tener en cuenta, que este ejercicio es muy similar al anterior pero se modifico la estructura de elementos de nuestra página HTML y cambio el índice para acceder a los elementos input. */

let sumaTotal = 0;

function automatizarSuma() {
    let contenedor = document.getElementById("contenido");
    
    for (let item of contenedor.children) {
        sumaTotal += Number(item.children[0].value);
    }
}