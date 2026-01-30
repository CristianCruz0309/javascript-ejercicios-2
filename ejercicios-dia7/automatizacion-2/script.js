/* En el archivo script.js, programe la función generarContenido() que agregue elementos HTML mediante código JavaScript. Se debe agregar, en el div con ID contenido, una etiqueta <label> con el texto "Label 1" y una etiqueta <input> con el ID txtInput. El label debe contar con el atributo for que lo vincule con txtInput y al input agregarle el atributo type igual a number y un atributo valor igual a 0. */

function generarContenido() {
    let content = document.getElementById("contenido");
    
    let label = document.createElement("label");
    label.setAttribute("for", "txtInput");
    label.innerText = "Label 1";
    
    
    let input = document.createElement("input");
    input.setAttribute("id", "txtInput");
    input.setAttribute("type", "number");
    input.setAttribute("value", 0);
    
    content.appendChild(label);
    content.appendChild(input);
    
    return content;
}