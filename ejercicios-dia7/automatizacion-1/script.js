/* En el archivo script.js, programe la función generarContenido() que agregue elementos HTML mediante código JavaScript. Se debe agregar, en el div con ID contenido, una etiqueta <p> con el texto "Parrafo 1" y además agregar una etiqueta <input> con el ID txtInput y el atributo type igual a text */

function generarContenido() {
    let content = document.getElementById("contenido");
    
    let parrafo = document.createElement("p");
    parrafo.innerText = "Parrafo 1"
    
    let input = document.createElement("input");
    input.setAttribute("type", "text");
    input.setAttribute("id", "txtInput");
    
    content.appendChild(parrafo);
    content.appendChild(input);
    
    return content;
}