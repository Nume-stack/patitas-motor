
const { Cola } = require('../src/Cola');

const cola = new Cola();

const turnos = [
    {
        mascota: 'Lola',
        tutor: 'Carlos',
        horaLlegada: '08:00',
        motivo: 'Vacunación'
    },
    {
        mascota: 'Toby',
        tutor: 'María',
        horaLlegada: '08:05',
        motivo: 'Consulta general'
    },
    {
        mascota: 'Mía',
        tutor: 'Andrés',
        horaLlegada: '08:10',
        motivo: 'Control'
    },
    {
        mascota: 'Max',
        tutor: 'Laura',
        horaLlegada: '08:15',
        motivo: 'Desparasitación'
    },
    {
        mascota: 'Luna',
        tutor: 'Pedro',
        horaLlegada: '08:20',
        motivo: 'Revisión'
    }
];

// Encolar los cinco turnos
turnos.forEach(turno => {
    cola.encolar(turno);
});

console.log('Cantidad de turnos:', cola.tamanio());
console.log('¿Está vacía?', cola.estaVacia());

console.log('Siguiente turno:', cola.verFrente());

// Desencolar los cinco turnos
console.log('\n--- ORDEN DE ATENCIÓN ---');

while (!cola.estaVacia()) {
    const turno = cola.desencolar();

    console.log(
        `${turno.mascota} - ${turno.horaLlegada} - ${turno.motivo}`
    );
}

console.log('\nCantidad final:', cola.tamanio());
console.log('¿Está vacía?', cola.estaVacia());

// Probar desencolar una cola vacía
console.log('Desencolar cola vacía:', cola.desencolar());
console.log('Frente:', cola.frente);
console.log('Final:', cola.final);



const TOTAL = 100000;

// Generamos los datos antes de iniciar las mediciones
const turnosPrueba = Array.from({ length: TOTAL }, (_, i) => ({
    mascota: `Mascota ${i + 1}`,
    tutor: `Tutor ${i + 1}`,
    horaLlegada: '09:00',
    motivo: 'Consulta'
}));
console.table(turnosPrueba);

// --------------------------------
// PRUEBA CON COLA ENLAZADA
// --------------------------------

const colaRendimiento = new Cola();

console.time('Cola enlazada - encolar');

for (const turno of turnosPrueba) {
    colaRendimiento.encolar(turno);
}

console.timeEnd('Cola enlazada - encolar');

console.time('Cola enlazada - desencolar');

while (!colaRendimiento.estaVacia()) {
    colaRendimiento.desencolar();
}

console.timeEnd('Cola enlazada - desencolar');

// --------------------------------
// PRUEBA CON ARRAY
// --------------------------------

const arrayTurnos = [];

console.time('Array - encolar');

for (const turno of turnosPrueba) {
    arrayTurnos.push(turno);
}

console.timeEnd('Array - encolar');

console.time('Array - desencolar');

while (arrayTurnos.length > 0) {
    arrayTurnos.shift();
}

console.timeEnd('Array - desencolar');
