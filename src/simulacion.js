
const { Recepcion } = require('./Recepcion');

function aMinutos(hora) {
    const [horas, minutos] = hora.split(':').map(Number);
    return horas * 60 + minutos;
}

function formatearHora(totalMinutos) {
    const horas = Math.floor(totalMinutos / 60);
    const minutos = totalMinutos % 60;

    return `${horas}:${String(minutos).padStart(2, '0')}`;
}

const recepcion = new Recepcion();

const turnos = [
    {
        horaLlegada: '8:00',
        mascota: 'Toby',
        tipo: 'General',
        motivo: 'Control de vacunas'
    },
    {
        horaLlegada: '8:05',
        mascota: 'Max',
        tipo: 'General',
        motivo: 'Revisión de piel'
    },
    {
        horaLlegada: '8:10',
        mascota: 'Luna',
        tipo: 'Urgencia',
        motivo: 'Intoxicación'
    },
    {
        horaLlegada: '8:20',
        mascota: 'Simón',
        tipo: 'General',
        motivo: 'Corte de uñas'
    },
    {
        horaLlegada: '8:25',
        mascota: 'Kira',
        tipo: 'Urgencia',
        motivo: 'Herida en pata'
    },
    {
        horaLlegada: '8:40',
        mascota: 'Nala',
        tipo: 'General',
        motivo: 'Desparasitación'
    },
    {
        horaLlegada: '9:00',
        mascota: 'Rocky',
        tipo: 'Urgencia',
        motivo: 'Dificultad para respirar'
    }
];

const DURACION_ATENCION = 20;

let turnoActual = null;
const resultados = [];

// Recorremos la mañana minuto a minuto
for (let minuto = aMinutos('8:00'); minuto <= aMinutos('10:20'); minuto++) {


    for (const turno of turnos) {
        if (aMinutos(turno.horaLlegada) === minuto) {
            recepcion.registrarLlegada(turno);
        }
    }


    if (turnoActual !== null && turnoActual.finAtencion === minuto) {
        turnoActual = null;
    }


    if (turnoActual === null) {
        const siguiente = recepcion.llamarSiguiente();

        if (siguiente !== null) {
            siguiente.horaAtencion = formatearHora(minuto);

            siguiente.minutosEspera = minuto - aMinutos(siguiente.horaLlegada);
            
            turnoActual = {
                turno: siguiente,
                finAtencion: minuto + DURACION_ATENCION
            };

            resultados.push(siguiente);
        }
    }
}


console.log('\n--- REPORTE DE ATENCIÓN ---');

console.table(resultados.map(turno => ({
    mascota: turno.mascota,
    tipo: turno.tipo,
    llegada: turno.horaLlegada,
    atención: turno.horaAtencion,
    espera: turno.minutosEspera
})));


function promedioEspera(tipo) {
    const turnosTipo = resultados.filter(
        turno => turno.tipo.toLowerCase() === tipo.toLowerCase()
    );

    if (turnosTipo.length === 0) {
        return 0;
    }

    const totalEspera = turnosTipo.reduce(
        (acumulado, turno) => acumulado + turno.minutosEspera,
        0
    );

    return totalEspera / turnosTipo.length;
}

console.log(
    'Promedio urgencias:',
    promedioEspera('Urgencia'),
    'minutos'
);

console.log(
    'Promedio generales:',
    promedioEspera('General'),
    'minutos'
);
