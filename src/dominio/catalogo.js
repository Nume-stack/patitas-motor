const catalogo = {
  nombre: "Patitas",
  servicios: [],
  subcategorias: [
    {
      nombre: "Consultas",
      servicios: [
        { nombre: "Consulta general", precio: 60000 },
        { nombre: "Consulta a domicilio", precio: 90000 }
      ],
      subcategorias: [
        {
          nombre: "Especializada",
          servicios: [
            { nombre: "Dermatología", precio: 110000 },
            { nombre: "Cardiología", precio: 130000 }
          ],
          subcategorias: []
        }
      ]
    },
    {
      nombre: "Cirugías",
      servicios: [],
      subcategorias: [
        {
          nombre: "Esterilización",
          servicios: [
            { nombre: "Gata", precio: 280000 },
            { nombre: "Perra", precio: 350000 }
          ],
          subcategorias: []
        },
        {
          nombre: "Limpieza dental",
          servicios: [
            { nombre: "Con anestesia", precio: 150000 }
          ],
          subcategorias: []
        }
      ]
    },
    {
      nombre: "Vacunas",
      servicios: [
        { nombre: "Rabia", precio: 45000 },
        { nombre: "Triple felina", precio: 85000 }
      ],
      subcategorias: []
    }
  ]
};


function contarServicios(categoria) {

    let total = categoria.servicios.length;

    for (const subcategoria of categoria.subcategorias) {
        // 3. Sumar los servicios de cada subcategoría
        total += contarServicios(subcategoria);
    }

    return total;
}


function listarCatalogo(categoria, nivel = 0) {
    const sangria = " ".repeat(nivel * 4);

    console.log(`${sangria}${categoria.nombre}`);


    for (const servicio of categoria.servicios) {
        console.log(
            `${sangria}    - ${servicio.nombre}: $${servicio.precio}`
        );
    }

    for (const subcategoria of categoria.subcategorias) {
        listarCatalogo(subcategoria, nivel + 1);
    }
}


function profundidad(categoria) {

    if (categoria.subcategorias.length === 0) {
        return 1;
    }

    let mayorProfundidad = 0;

    for (const subcategoria of categoria.subcategorias) {
        const resultado = profundidad(subcategoria);

        if (resultado > mayorProfundidad) {
            mayorProfundidad = resultado;
        }
    }

    return mayorProfundidad + 1;
}

function buscarServicio(categoria, nombre) {

    for (const servicio of categoria.servicios) {
        if (servicio.nombre.toLowerCase() === nombre.toLowerCase()) {
            return servicio;
        }
    }

    for (const subcategoria of categoria.subcategorias) {
        const resultado = buscarServicio(subcategoria, nombre);

        // Retorno temprano: si lo encontramos, detenemos la búsqueda
        if (resultado !== null) {
            return resultado;
        }
    }

    return null;
}

function buscarRuta(categoria, nombre, ruta) {

    const rutaActual = [...ruta, categoria.nombre];

    for (const servicio of categoria.servicios) {
        if (servicio.nombre.toLowerCase() === nombre.toLowerCase()) {
            return [...rutaActual, servicio.nombre];
        }
    }

    for (const subcategoria of categoria.subcategorias) {
        const resultado = buscarRuta(subcategoria, nombre, rutaActual);

        if (resultado !== null) {
            return resultado;
        }
    }

    return null;
}

function rutaDeServicio(categoria, nombre) {
    return buscarRuta(categoria, nombre, []);
}

function sumarServicios(categoria) {
    let total = 0;

    for (const servicio of categoria.servicios) {
        total += servicio.precio;
    }

    for (const subcategoria of categoria.subcategorias) {
        total += sumarServicios(subcategoria);
    }

    return total;
}

function precioPaquete(categoria) {
    const total = sumarServicios(categoria);

    return total * 0.90;
}

function serviciosEnRango(categoria, min, max) {
    let encontrados = [];

    for (const servicio of categoria.servicios) {
        if (servicio.precio >= min && servicio.precio <= max) {
            encontrados.push(servicio);
        }
    }

    for (const subcategoria of categoria.subcategorias) {
        const resultado = serviciosEnRango(subcategoria, min, max);

        encontrados = encontrados.concat(resultado);
    }

    return encontrados;
}


module.exports = {
    catalogo,
    contarServicios,
    listarCatalogo,
    profundidad,
    buscarServicio,
    rutaDeServicio,
    precioPaquete,
    serviciosEnRango
};