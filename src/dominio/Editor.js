
const { Pila } = require('../estructuras/Pila');
const { RegistroClinico } = require('./RegistroClinico');

class Editor {
    constructor(registro) {
        this.registro = registro;
        this.deshacerPila = new Pila();
        this.rehacerPila = new Pila();
    }

    agregar(mascota, atencion) {


        this.registro.registrarAtencion(mascota, atencion);

        this.deshacerPila.apilar({
            tipo: 'agregar',
            mascota,
            atencion
        });

 
        this.rehacerPila = new Pila();

        return atencion;
    }

    eliminar(mascota, condicion) {

        const resultado = this.registro.eliminarAtencion(
            mascota,
            condicion
        );


        if (resultado === null) {
            return null;
        }

        const accion = {
            tipo: 'eliminar',
            mascota,
            atencion: resultado.atencion,
            indice: resultado.indice
        };

        this.deshacerPila.apilar(accion);

        this.rehacerPila = new Pila();

        return resultado.atencion;
    }

    deshacer() {

        if (this.deshacerPila.estaVacia()) {
            return null;
        }


        const accion = this.deshacerPila.desapilar();

        if (accion.tipo === 'agregar') {


            this.registro.eliminarAtencion(
                accion.mascota,
                atencion => atencion === accion.atencion
            );

        } else if (accion.tipo === 'eliminar') {


            this.registro.restaurarAtencion(
                accion.mascota,
                accion.atencion,
                accion.indice
            );
        }


        this.rehacerPila.apilar(accion);

        return accion;
    }

    rehacer() {

        if (this.rehacerPila.estaVacia()) {
            return null;
        }


        const accion = this.rehacerPila.desapilar();

        if (accion.tipo === 'agregar') {


            this.registro.registrarAtencion(
                accion.mascota,
                accion.atencion
            );

        } else if (accion.tipo === 'eliminar') {

            this.registro.eliminarAtencion(
                accion.mascota,
                atencion => atencion === accion.atencion
            );
        }


        this.deshacerPila.apilar(accion);

        return accion;
    }
}

module.exports = { Editor };
