/* Escriba en formato JSON (dentro de los corchetes de la variable json1), la siguiente información sobre un colegio:

nombre-> Collegium

direccion (objeto)

calle -> Calle Publica 123

ciudad -> Buenos Aires

cantEstudiantes -> 3

estudiantes (array) -> Pedro Picapiedra, Pablo Marmol y Vilma Picapiedra */

let json1 = {
    "nombre": "Collegium",
    "direccion": {
        "calle": "Calle Publica 123",
        "ciudad": "Buenos Aires"
    },
    "cantEstudiantes": 3,
    "estudiantes": [
        "Pedro Picapiedra",
        "Pablo Marmol",
        "Vilma Picapiedra"
    ]
};