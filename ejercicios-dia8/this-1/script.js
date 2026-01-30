/* En el método informacion() del objeto automóvil, agregar las referencias this para los dos atributos utilizados allí. */

let automovil = { 
    marca: 'Ford', 
    modelo: 'Fiesta', 
    anio: 2015, 
    informacion() { console.log("Marca: " + this.marca + ", Modelo: " + this.modelo) }
};