/* Dado el código HTML proporcionado, programar la función agregarEvento() del archivo index.js, que agregue un evento keydown al input miInput. Al disparar el evento, deberá validar que el usuario no pueda ingresar en el input la barra espaciadora si la presiona. El número keyCode de la barra espaciadora es 32. */

function agregarEvento() {
    let input = document.getElementById("miInput");
    
    input.addEventListener('keydown', validate);
}

function validate(event) {
    if(event.keyCode == 32) {
        event.preventDefault();
    }
}