
const { Recepcion } = require('./dominio/Recepcion');
const { RegistroClinico } = require('./dominio/RegistroClinico');
const { Editor } = require('./dominio/Editor');


const DURACION_ATENCION = 20;

function aMinutos(hora) {
    const [horas, minutos] = hora.split(':').map(Number);
    return horas * 60 + minutos;
}

function formatearHora(totalMinutos) {
    const horas = Math.floor(totalMinutos / 60);
    const minutos = totalMinutos % 60;

    return `${horas}:${String(minutos).padStart(2, '0')}`;
}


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


function registrarAtencionTerminada(turno, editor, estado) {

    const atencion = {
        fecha: 'Sábado',
        motivo: turno.motivo,
        horaLlegada: turno.horaLlegada,
        horaAtencion: turno.horaAtencion,
        costo: 0
    };


    if (!estado.errorSimulado) {

        console.log('\nERROR: atención registrada en la mascota equivocada');

        editor.agregar('Luna', atencion);

        console.log('Historial incorrecto registrado.');

        editor.deshacer();

        console.log('Se deshizo el registro incorrecto.');

        editor.agregar(turno.mascota, atencion);

        console.log(
            `Atención registrada correctamente para ${turno.mascota}.`
        );

        editor.deshacer();
        editor.rehacer();

        console.log('Se comprobó el funcionamiento de deshacer y rehacer.');

        estado.errorSimulado = true;

    } else {

        editor.agregar(turno.mascota, atencion);
    }
}



function promedioEspera(resultados, tipo) {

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


function ejecutarSimulacion() {

    const recepcion = new Recepcion();
    const registro = new RegistroClinico();
    const editor = new Editor(registro);

    const estado = {
        errorSimulado: false
    };

    let turnoActual = null;
    let indiceLlegada = 0;

    const resultados = [];

    const inicio = aMinutos('8:00');
    const fin = aMinutos('10:20');

    console.log('\n========== SIMULACIÓN DE PATITAS ==========\n');

    for (let minuto = inicio; minuto <= fin; minuto++) {


        while (
            indiceLlegada < turnos.length &&
            aMinutos(turnos[indiceLlegada].horaLlegada) === minuto
        ) {
            recepcion.registrarLlegada(turnos[indiceLlegada]);

            indiceLlegada++;
        }


        if (
            turnoActual !== null &&
            turnoActual.finAtencion === minuto
        ) {

            registrarAtencionTerminada(
                turnoActual.turno,
                editor,
                estado
            );

            console.log(
                `Terminó la atención de ${turnoActual.turno.mascota}`
            );

            turnoActual = null;
        }

        if (turnoActual === null) {

            if (
                !recepcion.urgencias.estaVacia() ||
                !recepcion.generales.estaVacia()
            ) {

                const siguiente = recepcion.llamarSiguiente();

                if (siguiente !== null) {

                    siguiente.horaAtencion = formatearHora(minuto);

                    siguiente.minutosEspera =
                        minuto - aMinutos(siguiente.horaLlegada);

                    turnoActual = {
                        turno: siguiente,
                        finAtencion: minuto + DURACION_ATENCION
                    };

                    resultados.push(siguiente);

                    console.log(
                        `${siguiente.mascota} comienza a las ${siguiente.horaAtencion}`
                    );
                }
            }
        }
    }


    console.log('\n========== REPORTE DE ATENCIÓN ==========\n');

    console.table(
        resultados.map(turno => ({
            mascota: turno.mascota,
            tipo: turno.tipo,
            llegada: turno.horaLlegada,
            atención: turno.horaAtencion,
            espera: `${turno.minutosEspera} minutos`
        }))
    );

    console.log(
        'Promedio urgencias:',
        promedioEspera(resultados, 'Urgencia'),
        'minutos'
    );

    console.log(
        'Promedio generales:',
        promedioEspera(resultados, 'General'),
        'minutos'
    );


    console.log('\n========== HISTORIALES CLÍNICOS ==========');

    registro.historiales.forEach((historial, mascota) => {

        console.log(`\nMascota: ${mascota}`);

        if (historial.estaVacia()) {
            console.log('Sin atenciones registradas.');
            return;
        }

        historial.recorrer(atencion => {

            console.log({
                fecha: atencion.fecha,
                motivo: atencion.motivo,
                llegada: atencion.horaLlegada,
                atencion: atencion.horaAtencion,
                costo: atencion.costo
            });

        });
    });

    return {
        resultados,
        registro,
        editor
    };
}



module.exports = {
    ejecutarSimulacion
};

if (require.main === module) {
    ejecutarSimulacion();
}
