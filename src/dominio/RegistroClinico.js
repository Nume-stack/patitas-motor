const { ListaEnlazada } = require('../estructuras/ListaEnlazada');

class RegistroClinico {
    constructor() {
        this.historiales = new Map();
    }

    registrarAtencion(mascota, atencion) {
        if (!this.historiales.has(mascota)) {
            this.historiales.set(mascota, new ListaEnlazada());
        }

        const historial = this.historiales.get(mascota);

        historial.agregarAlFinal(atencion);
    }

    eliminarAtencion(mascota, condicion) {


        if (!this.historiales.has(mascota)) {
            return null;
        }

        const historial = this.historiales.get(mascota);


        let actual = historial.cabeza;
        let indice = 0;

        while (actual !== null) {

            if (condicion(actual.dato)) {

                // Eliminamos la atención
                const atencion = historial.eliminar(condicion);

                return {
                    atencion,
                    indice
                };
            }

            actual = actual.siguiente;
            indice++;
        }

        return null;
    }

    restaurarAtencion(mascota, atencion, indice) {

        if (!this.historiales.has(mascota)) {
            this.historiales.set(mascota, new ListaEnlazada());
        }

        const historial = this.historiales.get(mascota);

        return historial.insertarEnIndice(indice, atencion);
    }
}

module.exports = { RegistroClinico };