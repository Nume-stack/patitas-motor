
const assert = require('node:assert/strict');

const { Nodo } = require('../src/estructuras/Nodo');
const { ListaEnlazada } = require('../src/estructuras/ListaEnlazada');
const { Cola } = require('../src/estructuras/Cola');
const { Pila } = require('../src/estructuras/Pila');

const { RegistroClinico } = require('../src/dominio/RegistroClinico');
const { Editor } = require('../src/dominio/Editor');


// SISTEMA DE PRUEBAS


let aprobadas = 0;
let fallidas = 0;

function probar(nombre, callback) {
    try {
        callback();

        console.log(`OK: ${nombre}`);
        aprobadas++;

    } catch (error) {

        console.log(`FALLA: ${nombre}`);
        console.log(`   Motivo: ${error.message}`);

        fallidas++;
    }
}


// PRUEBAS DE NODO


console.log('\n========== PRUEBAS DE NODO ==========\n');

probar('Crear un nodo con un dato', () => {
    const nodo = new Nodo('Toby');

    assert.equal(nodo.dato, 'Toby');
});

probar('El siguiente de un nodo nuevo es null', () => {
    const nodo = new Nodo('Luna');

    assert.equal(nodo.siguiente, null);
});


// PRUEBAS DE LISTA ENLAZADA


console.log('\n========== PRUEBAS DE LISTA ENLAZADA ==========\n');

probar('Agregar un elemento al inicio', () => {
    const lista = new ListaEnlazada();

    lista.agregarAlInicio(10);

    assert.equal(lista.cabeza.dato, 10);
    assert.equal(lista.cola.dato, 10);
    assert.equal(lista.obtenerTamanio(), 1);
});

probar('Agregar elementos al final', () => {
    const lista = new ListaEnlazada();

    lista.agregarAlFinal(10);
    lista.agregarAlFinal(20);

    assert.deepEqual(lista.aArreglo(), [10, 20]);
    assert.equal(lista.obtenerTamanio(), 2);
});

probar('Detectar una lista vacía', () => {
    const lista = new ListaEnlazada();

    assert.equal(lista.estaVacia(), true);
    assert.equal(lista.obtenerTamanio(), 0);
});

probar('Eliminar un elemento existente', () => {
    const lista = new ListaEnlazada();

    lista.agregarAlFinal(10);
    lista.agregarAlFinal(20);

    const eliminado = lista.eliminar(dato => dato === 10);

    assert.equal(eliminado, 10);
    assert.deepEqual(lista.aArreglo(), [20]);
});

probar('Eliminar un elemento inexistente', () => {
    const lista = new ListaEnlazada();

    lista.agregarAlFinal(10);

    const eliminado = lista.eliminar(dato => dato === 50);

    assert.equal(eliminado, null);
    assert.equal(lista.obtenerTamanio(), 1);
});

probar('Buscar un elemento existente', () => {
    const lista = new ListaEnlazada();

    lista.agregarAlFinal(10);
    lista.agregarAlFinal(20);

    assert.equal(lista.buscar(dato => dato === 20), 20);
});

probar('Buscar en una lista vacía', () => {
    const lista = new ListaEnlazada();

    assert.equal(lista.buscar(dato => dato === 10), null);
});

probar('Insertar después de un elemento', () => {
    const lista = new ListaEnlazada();

    lista.agregarAlFinal(10);
    lista.agregarAlFinal(30);

    const resultado = lista.insertarDespuesDe(
        dato => dato === 10,
        20
    );

    assert.equal(resultado, true);
    assert.deepEqual(lista.aArreglo(), [10, 20, 30]);
});

probar('Insertar después de un elemento inexistente', () => {
    const lista = new ListaEnlazada();

    lista.agregarAlFinal(10);

    const resultado = lista.insertarDespuesDe(
        dato => dato === 50,
        20
    );

    assert.equal(resultado, false);
    assert.deepEqual(lista.aArreglo(), [10]);
});

probar('Insertar en un índice válido', () => {
    const lista = new ListaEnlazada();

    lista.agregarAlFinal(10);
    lista.agregarAlFinal(30);

    const resultado = lista.insertarEnIndice(1, 20);

    assert.equal(resultado, true);
    assert.deepEqual(lista.aArreglo(), [10, 20, 30]);
});

probar('Rechazar un índice inválido', () => {
    const lista = new ListaEnlazada();

    lista.agregarAlFinal(10);

    const resultado = lista.insertarEnIndice(5, 20);

    assert.equal(resultado, false);
    assert.deepEqual(lista.aArreglo(), [10]);
});

probar('Recorrer todos los elementos', () => {
    const lista = new ListaEnlazada();

    lista.agregarAlFinal(10);
    lista.agregarAlFinal(20);
    lista.agregarAlFinal(30);

    const elementos = [];

    lista.recorrer(dato => elementos.push(dato));

    assert.deepEqual(elementos, [10, 20, 30]);
});

probar('Calcular el tamaño recursivamente', () => {
    const lista = new ListaEnlazada();

    lista.agregarAlFinal(10);
    lista.agregarAlFinal(20);
    lista.agregarAlFinal(30);

    assert.equal(lista.tamanioRecursivo(), 3);
});

probar('Calcular costo total recursivamente', () => {
    const lista = new ListaEnlazada();

    lista.agregarAlFinal({ costo: 100 });
    lista.agregarAlFinal({ costo: 200 });

    assert.equal(lista.costoTotalRecursivo(), 300);
});

probar('Buscar recursivamente un elemento', () => {
    const lista = new ListaEnlazada();

    lista.agregarAlFinal(10);
    lista.agregarAlFinal(20);

    assert.equal(
        lista.buscarRecursivo(dato => dato === 20),
        20
    );
});

probar('Eliminar el último elemento y actualizar la cola', () => {
    const lista = new ListaEnlazada();

    lista.agregarAlFinal(10);
    lista.agregarAlFinal(20);

    lista.eliminar(dato => dato === 20);

    assert.equal(lista.cola.dato, 10);
    assert.equal(lista.cola.siguiente, null);
});


// PRUEBAS DE COLA


console.log('\n========== PRUEBAS DE COLA ==========\n');

probar('Encolar un elemento', () => {
    const cola = new Cola();

    cola.encolar('Toby');

    assert.equal(cola.verFrente(), 'Toby');
    assert.equal(cola.tamanio(), 1);
});

probar('Respetar el orden FIFO', () => {
    const cola = new Cola();

    cola.encolar('Toby');
    cola.encolar('Luna');
    cola.encolar('Kira');

    assert.equal(cola.desencolar(), 'Toby');
    assert.equal(cola.desencolar(), 'Luna');
    assert.equal(cola.desencolar(), 'Kira');
});

probar('Desencolar una cola vacía', () => {
    const cola = new Cola();

    assert.equal(cola.desencolar(), null);
    assert.equal(cola.estaVacia(), true);
});

probar('Actualizar el frente después de desencolar', () => {
    const cola = new Cola();

    cola.encolar('Toby');
    cola.encolar('Luna');

    cola.desencolar();

    assert.equal(cola.verFrente(), 'Luna');
    assert.equal(cola.tamanio(), 1);
});

probar('Actualizar el final al vaciar la cola', () => {
    const cola = new Cola();

    cola.encolar('Toby');
    cola.desencolar();

    assert.equal(cola.estaVacia(), true);
    assert.equal(cola.frente, null);
    assert.equal(cola.final, null);
});


// PRUEBAS DE PILA


console.log('\n========== PRUEBAS DE PILA ==========\n');

probar('Apilar un elemento', () => {
    const pila = new Pila();

    pila.apilar('Toby');

    assert.equal(pila.verTope(), 'Toby');
    assert.equal(pila.tamanio(), 1);
});

probar('Respetar el orden LIFO', () => {
    const pila = new Pila();

    pila.apilar('Toby');
    pila.apilar('Luna');
    pila.apilar('Kira');

    assert.equal(pila.desapilar(), 'Kira');
    assert.equal(pila.desapilar(), 'Luna');
    assert.equal(pila.desapilar(), 'Toby');
});

probar('Desapilar una pila vacía', () => {
    const pila = new Pila();

    assert.equal(pila.desapilar(), null);
    assert.equal(pila.estaVacia(), true);
});

probar('Actualizar el tope después de desapilar', () => {
    const pila = new Pila();

    pila.apilar('Toby');
    pila.apilar('Luna');

    pila.desapilar();

    assert.equal(pila.verTope(), 'Toby');
    assert.equal(pila.tamanio(), 1);
});


// PRUEBAS DE REGISTRO CLÍNICO


console.log('\n========== PRUEBAS DE REGISTRO CLÍNICO ==========\n');

probar('Registrar una atención para una mascota', () => {
    const registro = new RegistroClinico();

    const atencion = {
        motivo: 'Vacunación',
        costo: 50000
    };

    registro.registrarAtencion('Toby', atencion);

    const historial = registro.historiales.get('Toby');

    assert.equal(historial.obtenerTamanio(), 1);
    assert.equal(historial.cabeza.dato, atencion);
});

probar('Mantener historiales independientes', () => {
    const registro = new RegistroClinico();

    registro.registrarAtencion('Toby', { motivo: 'Vacunación' });
    registro.registrarAtencion('Luna', { motivo: 'Control' });

    assert.equal(registro.historiales.get('Toby').obtenerTamanio(), 1);
    assert.equal(registro.historiales.get('Luna').obtenerTamanio(), 1);
});

probar('Eliminar una atención existente', () => {
    const registro = new RegistroClinico();

    const atencion = { motivo: 'Vacunación' };

    registro.registrarAtencion('Toby', atencion);

    const resultado = registro.eliminarAtencion(
        'Toby',
        dato => dato.motivo === 'Vacunación'
    );

    assert.equal(resultado.atencion, atencion);
    assert.equal(resultado.indice, 0);
    assert.equal(registro.historiales.get('Toby').estaVacia(), true);
});

probar('Intentar eliminar una atención inexistente', () => {
    const registro = new RegistroClinico();

    const resultado = registro.eliminarAtencion(
        'Toby',
        dato => dato.motivo === 'Vacunación'
    );

    assert.equal(resultado, null);
});

probar('Restaurar una atención eliminada', () => {
    const registro = new RegistroClinico();

    const atencion = { motivo: 'Vacunación' };

    registro.restaurarAtencion('Toby', atencion, 0);

    const historial = registro.historiales.get('Toby');

    assert.equal(historial.cabeza.dato, atencion);
    assert.equal(historial.obtenerTamanio(), 1);
});


// PRUEBAS DEL EDITOR


console.log('\n========== PRUEBAS DEL EDITOR ==========\n');

probar('Agregar una atención con el editor', () => {
    const registro = new RegistroClinico();
    const editor = new Editor(registro);

    const atencion = { motivo: 'Consulta general' };

    editor.agregar('Toby', atencion);

    assert.equal(
        registro.historiales.get('Toby').obtenerTamanio(),
        1
    );
});

probar('Deshacer una atención agregada', () => {
    const registro = new RegistroClinico();
    const editor = new Editor(registro);

    editor.agregar('Toby', { motivo: 'Consulta' });

    const accion = editor.deshacer();

    assert.equal(accion.tipo, 'agregar');
    assert.equal(registro.historiales.get('Toby').estaVacia(), true);
});

probar('Rehacer una atención deshecha', () => {
    const registro = new RegistroClinico();
    const editor = new Editor(registro);

    const atencion = { motivo: 'Consulta' };

    editor.agregar('Toby', atencion);
    editor.deshacer();
    editor.rehacer();

    assert.equal(
        registro.historiales.get('Toby').cabeza.dato,
        atencion
    );
});

probar('Deshacer una acción cuando no hay acciones', () => {
    const registro = new RegistroClinico();
    const editor = new Editor(registro);

    assert.equal(editor.deshacer(), null);
});

probar('Rehacer una acción cuando no hay acciones', () => {
    const registro = new RegistroClinico();
    const editor = new Editor(registro);

    assert.equal(editor.rehacer(), null);
});

probar('Eliminar y deshacer una atención', () => {
    const registro = new RegistroClinico();
    const editor = new Editor(registro);

    const atencion = { motivo: 'Consulta' };

    editor.agregar('Toby', atencion);

    editor.eliminar(
        'Toby',
        dato => dato.motivo === 'Consulta'
    );

    assert.equal(registro.historiales.get('Toby').estaVacia(), true);

    editor.deshacer();

    assert.equal(
        registro.historiales.get('Toby').cabeza.dato,
        atencion
    );
});

probar('Eliminar y rehacer una eliminación', () => {
    const registro = new RegistroClinico();
    const editor = new Editor(registro);

    editor.agregar('Toby', { motivo: 'Consulta' });

    editor.eliminar(
        'Toby',
        dato => dato.motivo === 'Consulta'
    );

    editor.deshacer();
    editor.rehacer();

    assert.equal(registro.historiales.get('Toby').estaVacia(), true);
});

probar('Una nueva acción limpia la pila de rehacer', () => {
    const registro = new RegistroClinico();
    const editor = new Editor(registro);

    editor.agregar('Toby', { motivo: 'Consulta 1' });
    editor.deshacer();

    editor.agregar('Luna', { motivo: 'Consulta 2' });

    assert.equal(editor.rehacer(), null);
});


// RESUMEN FINAL


console.log('\n========================================');
console.log('RESUMEN DE PRUEBAS - PATITAS v1.0');
console.log('========================================');

console.log(`Pruebas aprobadas: ${aprobadas}`);
console.log(`Pruebas fallidas: ${fallidas}`);
console.log(`Total de pruebas: ${aprobadas + fallidas}`);

if (fallidas === 0) {
    console.log('\nTODAS LAS PRUEBAS FUERON EXITOSAS.');
} else {
    console.log('\nHAY PRUEBAS QUE NECESITAN REVISIÓN.');
}
