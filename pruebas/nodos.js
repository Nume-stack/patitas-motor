const {Nodo} = require('../Nodo');
const {ListaEnlazada} = require('../ListaEnlazada');
let nodo1 ={
    nombre : 'lola',
    especie : 'gato',
    fecha: '02/02',
    motivo: 'vacunacion',
    veterinario: 'Dra. Rios',
    costo: 85000
};

let nodo2 ={
    nombre : 'lola',
    especie : 'gato',
    fecha: '15/03',
    motivo: 'control de peso',
    veterinario: 'Dr. Gomez',
    costo: 40000
};

let nodo3 ={
    nombre : 'lola',
    especie : 'gato',
    fecha: '20/05',
    motivo: 'limpieza dental',
    veterinario: 'Dra. Rios',
    costo: 150000
};



new Nodo(nodo1);
new Nodo(nodo2);
new Nodo(nodo3);

nodo1.siguiente = nodo2;
nodo2.siguiente = nodo3;

let lista = new ListaEnlazada(nodo1);
console.log(lista);
// console.log(nodo1);
console.log("recorriendo la lista")
lista.imprimirLista();
lista.costoTotalLista();