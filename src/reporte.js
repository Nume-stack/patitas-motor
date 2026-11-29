const { RegistroClinico } = require('./RegistroClinico');

const registro = new RegistroClinico();


// HISTORIAL DE LOLA
registro.registrarAtencion("Lola (gata)", {
    fecha: "02/02",
    motivo: "Vacunación anual",
    veterinario: "Dra. Ríos",
    costo: 85000
});

registro.registrarAtencion("Lola (gata)", {
    fecha: "15/03",
    motivo: "Control de peso",
    veterinario: "Dr. Gómez",
    costo: 40000
});

registro.registrarAtencion("Lola (gata)", {
    fecha: "20/05",
    motivo: "Limpieza dental",
    veterinario: "Dra. Ríos",
    costo: 150000
});


// HISTORIAL DE TOBY
registro.registrarAtencion("Toby (perro)", {
    fecha: "10/01",
    motivo: "Consulta por cojera",
    veterinario: "Dr. Gómez",
    costo: 60000
});

registro.registrarAtencion("Toby (perro)", {
    fecha: "12/01",
    motivo: "Radiografía de pata",
    veterinario: "Dr. Gómez",
    costo: 120000
});

registro.registrarAtencion("Toby (perro)", {
    fecha: "05/04",
    motivo: "Vacunación anual",
    veterinario: "Dra. Ríos",
    costo: 85000
});


// HISTORIAL DE MÍA
registro.registrarAtencion("Mía (gata)", {
    fecha: "18/02",
    motivo: "Esterilización",
    veterinario: "Dra. Ríos",
    costo: 280000
});

registro.registrarAtencion("Mía (gata)", {
    fecha: "25/02",
    motivo: "Control posquirúrgico",
    veterinario: "Dra. Ríos",
    costo: 0
});


// Recorrer todos los historiales
registro.historiales.forEach((historial, mascota) => {

    let cantidadAtenciones = 0;
    let costoTotal = 0;

    console.log("\n==============================");
    console.log(`HISTORIAL DE ${mascota}`);
    console.log("==============================");

    // Recorrer las atenciones de la mascota
    historial.recorrer((atencion) => {

        cantidadAtenciones++;
        costoTotal += atencion.costo;

        console.log(`
Fecha: ${atencion.fecha}
Motivo: ${atencion.motivo}
Veterinario: ${atencion.veterinario}
Costo: ${(atencion.costo)}
        `);
    });

    // Buscar una vacunación
    const vacunacion = historial.buscar((atencion) => {
        return atencion.motivo
            .toLowerCase()
            .includes("vacunación");
    });

    console.log("------------------------------");
    console.log(`Número de atenciones: ${cantidadAtenciones}`);
    console.log(`Costo total: ${(costoTotal)}`);

    if (vacunacion !== null) {
        console.log(
            `Última vacunación registrada: ${vacunacion.fecha}`
        );
    } else {
        console.log("Última vacunación registrada: sin registro");
    }

    console.log("==============================\n");
});
