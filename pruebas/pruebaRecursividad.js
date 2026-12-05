const { ListaEnlazada } = require('../src/estructuras/ListaEnlazada');

const listaGrande = new ListaEnlazada();

// Generar 100.000 atenciones
for (let i = 1; i <= 100000; i++) {
    listaGrande.agregarAlFinal({
        id: i,
        motivo: `Atención ${i}`,
        costo: 10000
    });
}

console.log("Tamaño iterativo:");
console.log(listaGrande.obtenerTamanio());

console.log("Tamaño recursivo:");

try {
    console.log(listaGrande.tamanioRecursivo());
} catch (error) {
    console.log(error.name);
    console.log(error.message);
}