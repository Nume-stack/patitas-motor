
const { RegistroClinico } = require('../src/RegistroClinico');
const { Editor } = require('../src/Editor');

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
