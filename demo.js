
const {
    catalogo,
    contarServicios,
    listarCatalogo,
    profundidad,
    buscarServicio,
    rutaDeServicio,
    precioPaquete,
    serviciosEnRango
} = require('./src/dominio/catalogo');

const { ejecutarSimulacion } = require('./src/simulacion');

// ==========================================
// DEMO PATITAS v1.0
// ==========================================

// ==========================================
// 1. CATÁLOGO JERÁRQUICO
// ==========================================

console.log('\n========================================');
console.log('1. CATÁLOGO DE SERVICIOS');
console.log('========================================\n');

console.log('CATÁLOGO COMPLETO:');
listarCatalogo(catalogo);

console.log('\nCantidad total de servicios:');
console.log(contarServicios(catalogo));

console.log('\nProfundidad del catálogo:');
console.log(profundidad(catalogo));

// ==========================================
// 2. SIMULACIÓN DE LA MAÑANA
// ==========================================

console.log('\n========================================');
console.log('2. SIMULACIÓN DE LA MAÑANA');
console.log('========================================');

const datosSimulacion = ejecutarSimulacion();

// ==========================================
// 3. DESHACER Y REHACER
// ==========================================

console.log('\n========================================');
console.log('3. PRUEBA DE DESHACER Y REHACER');
console.log('========================================\n');

const { registro, editor } = datosSimulacion;

const nuevaAtencion = {
    fecha: 'Sábado',
    motivo: 'Prueba de corrección',
    horaLlegada: '10:30',
    horaAtencion: '10:30',
    costo: 0
};

console.log('Agregando una atención de prueba a Toby...');

editor.agregar('Toby', nuevaAtencion);

console.log('Deshaciendo la última acción...');
editor.deshacer();

console.log('Rehaciendo la última acción...');
editor.rehacer();

console.log('Prueba de deshacer y rehacer completada.');

// ==========================================
// 4. HISTORIALES CLÍNICOS FINALES
// ==========================================

console.log('\n========================================');
console.log('4. HISTORIALES CLÍNICOS FINALES');
console.log('========================================\n');

registro.historiales.forEach((historial, mascota) => {

    console.log(`Mascota: ${mascota}`);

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

    console.log('------------------------------');
});

// ==========================================
// 5. BÚSQUEDA Y PAQUETES DE SERVICIOS
// ==========================================

console.log('\n========================================');
console.log('5. BÚSQUEDA DE SERVICIOS');
console.log('========================================\n');

console.log('Buscar servicio: Rabia');
console.log(buscarServicio(catalogo, 'Rabia'));

console.log('\nRuta del servicio: Rabia');
console.log(rutaDeServicio(catalogo, 'Rabia'));

console.log('\nBuscar servicio: Gata');
console.log(buscarServicio(catalogo, 'Gata'));

console.log('\nRuta del servicio: Gata');
console.log(rutaDeServicio(catalogo, 'Gata'));

console.log('\nPrecio del paquete de Cirugías con 10% de descuento:');

const categoriaCirugias = catalogo.subcategorias.find(
    categoria => categoria.nombre === 'Cirugías'
);

console.log(`$${precioPaquete(categoriaCirugias)}`);

console.log('\nServicios entre $40.000 y $100.000:');

const serviciosEconomicos = serviciosEnRango(
    catalogo,
    40000,
    100000
);

serviciosEconomicos.forEach(servicio => {
    console.log(`${servicio.nombre}: $${servicio.precio}`);
});

console.log('\n========================================');
console.log('FIN DE LA DEMOSTRACIÓN PATITAS v1.0');
console.log('========================================');
