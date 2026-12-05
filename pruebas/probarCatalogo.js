
const {
    catalogo,
    contarServicios,
    listarCatalogo,
    profundidad,
    buscarServicio,
    rutaDeServicio,
    precioPaquete,
    serviciosEnRango
} = require('../src/dominio/catalogo');

const consultas = catalogo.subcategorias.find(
    categoria => categoria.nombre === "Consultas"
);

const especializada = consultas.subcategorias.find(
    categoria => categoria.nombre === "Especializada"
);

especializada.subcategorias.push({
    nombre: "Oftalmología",
    servicios: [
        { nombre: "Examen ocular", precio: 75000 }
    ],
    subcategorias: []
});


console.log("TOTAL DE SERVICIOS:");
console.log(contarServicios(catalogo));

console.log("\nCATÁLOGO COMPLETO:");
listarCatalogo(catalogo);

console.log("\nPROFUNDIDAD:");
console.log(profundidad(catalogo));


console.log("BUSCAR SERVICIOS:");

console.log(buscarServicio(catalogo, "Rabia"));
console.log(buscarServicio(catalogo, "Gata"));
console.log(buscarServicio(catalogo, "Servicio inexistente"));


console.log("\nRUTAS:");

console.log(rutaDeServicio(catalogo, "Rabia"));
console.log(rutaDeServicio(catalogo, "Gata"));
console.log(rutaDeServicio(catalogo, "Servicio inexistente"));


console.log("\nPAQUETE DE CIRUGÍAS:");

const cirugias = catalogo.subcategorias.find(
    categoria => categoria.nombre === "Cirugías"
);

console.log(precioPaquete(cirugias));

console.log("\nSERVICIOS ENTRE $40.000 Y $100.000:");

console.table(serviciosEnRango(catalogo, 40000, 100000));
