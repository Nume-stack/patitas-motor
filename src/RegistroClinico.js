const { ListaEnlazada } = require('./ListaEnlazada');

class RegistroClinico {
    constructor() {
        this.historiales = new Map();
    }

    registrarAtencion(mascota, atencion) {
        if (!this.historiales.has(mascota)) {
            this.historiales.set(mascota, new ListaEnlazada());
        }
        const historial1 = this.historiales.get(mascota);

        historial1.agregarAlFinal(atencion);
    }
}

module.exports = {RegistroClinico} ;