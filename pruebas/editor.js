const { RegistroClinico } = require('../src/dominio/RegistroClinico');
const { Editor } = require('../src/dominio/Editor');

const registro = new RegistroClinico();
const editor = new Editor(registro);

const A = {
    id: 'A',
    motivo: 'Vacunación',
    costo: 85000
};

const B = {
    id: 'B',
    motivo: 'Control',
    costo: 40000
};

const C = {
    id: 'C',
    motivo: 'Limpieza dental',
    costo: 150000
};

function mostrarEstado(paso) {

    const historial = registro.historiales.get('Lola');

    console.log(`\n--- ${paso} ---`);

    console.log(
        'Historial:',
        historial ? historial.aArreglo().map(a => a.id) : []
    );

    console.log(
        'Deshacer:',
        editor.deshacerPila.tamanio()
    );

    console.log(
        'Rehacer:',
        editor.rehacerPila.tamanio()
    );
}


editor.agregar('Lola', A);
mostrarEstado('Agregar A');

editor.agregar('Lola', B);
mostrarEstado('Agregar B');

editor.eliminar('Lola', atencion => atencion.id === 'A');
mostrarEstado('Eliminar A');


editor.deshacer();
mostrarEstado('Deshacer');


editor.deshacer();
mostrarEstado('Deshacer nuevamente');


editor.rehacer();
mostrarEstado('Rehacer');


editor.agregar('Lola', C);
mostrarEstado('Agregar C');


editor.rehacer();
mostrarEstado('Intentar rehacer');

registro.historiales.forEach((historial, mascota) => {
    console.log(`\nHISTORIAL DE ${mascota}`);

    console.log("Tamaño iterativo:", historial.obtenerTamanio());
    console.log("Tamaño recursivo:", historial.tamanioRecursivo());

    console.log(
        "Costo recursivo:",
        historial.costoTotalRecursivo()
    );

    console.log("Búsqueda iterativa:");
    console.log(
        historial.buscar(atencion => atencion.motivo === "Vacunación")
    );

    console.log("Búsqueda recursiva:");
    console.log(
        historial.buscarRecursivo(atencion => atencion.motivo === "Vacunación")
    );

    console.log("Historial en orden inverso:");
    historial.imprimirAlReves();
});
