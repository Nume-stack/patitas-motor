const { ListaEnlazada } = require('../src/estructuras/ListaEnlazada');
const { Nodo } = require('../src/estructuras/Nodo');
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

let nodo4 ={
    nombre : 'firu',
    especie : 'perro',
    fecha: '20/05',
    motivo: 'limpieza dental',
    veterinario: 'Dra. Rios',
    costo: 150000
};

let nodo5 ={
    nombre : 'lola',
    especie : 'gato',
    fecha: '17/04',
    motivo: 'Dolor de estomago',
    veterinario: 'Dra. Rios',
    costo: 150000
};

let nodo6 ={
    nombre : 'firu',
    especie : 'perro',
    fecha: '20/05',
    motivo: 'limpieza dental',
    veterinario: 'Dra. Rios',
    costo: 150000
};

const lista = new ListaEnlazada()

lista.agregarAlInicio(nodo3);
lista.agregarAlInicio(nodo2);
lista.agregarAlInicio(nodo1);
lista.agregarAlFinal(nodo4);
lista.insertarDespuesDe(nodo => nodo.fecha === '15/03',nodo5);
console.log(lista.aArreglo());
console.log(lista.obtenerTamanio());
console.log("-------------")

console.log(lista.eliminar(nodo => nodo.fecha === '15/03'));
console.log(lista.aArreglo());
console.log(lista.obtenerTamanio());


/* lista.recorrer((dato) => {console.log(dato)});
lista.costoTotalLista();

console.log(lista.aArreglo());
console.log(lista.obtenerTamanio());

const buscarDato = lista.buscar(nodo => {
    return nodo.fecha == '20/05';
});

console.log(buscarDato); */
