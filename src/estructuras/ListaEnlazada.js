
const { Nodo } = require('./Nodo');
class ListaEnlazada {

    constructor() {
        this.cabeza = null;
        this.cola = null;
        this.tamanio = 0;
    }

    agregarAlInicio(dato) {
        const nuevo = new Nodo(dato);

        nuevo.siguiente = this.cabeza;
        this.cabeza = nuevo;

        if (this.cola === null) {
            this.cola = nuevo;
        }

        this.tamanio++;
    }

    imprimir() {
        let actual = this.cabeza;
        while (actual != null) {
            console.log(actual.dato)
            console.log("-----------------");
            actual = actual.siguiente;
        }
    }

    recorrer(callback) {
        let actual = this.cabeza;

        while (actual !== null) {
            callback(actual.dato);

            actual = actual.siguiente;
        }
    }

    costoTotalLista() {
        let actual = this.cabeza;
        let valorTotal = 0;
        while (actual != null) {
            valorTotal += actual.dato.costo;
            actual = actual.siguiente;
        }
        console.log(`El valor total de la lista es $${valorTotal}`);
    }

    agregarAlFinal(dato) {
        const nuevo = new Nodo(dato);

        if (this.cabeza === null) {
            this.cabeza = nuevo;
            this.cola = nuevo;
        } else {

            this.cola.siguiente = nuevo;
            this.cola = nuevo;
        }
        this.tamanio++;
    }

    aArreglo() {
        let actual = this.cabeza;
        let lista = [];
        while (actual != null) {
            lista.push(actual.dato);
            actual = actual.siguiente;
        }
        return lista;
    }

    obtenerTamanio() {
        return this.tamanio;
    }

    estaVacia() {
        if (this.cabeza === null && this.cola === null) {
            return true;
        } else {
            return false;
        }
    }

    buscar(condicion) {
        let actual = this.cabeza;
        while (actual != null) {
            if (condicion(actual.dato)) {
                return actual.dato;
            }
            actual = actual.siguiente;
        }
        return null;
    }


    insertarDespuesDe(condicion, dato) {
        let actual = this.cabeza;

        while (actual !== null) {
            if (condicion(actual.dato)) {
                const nuevo = new Nodo(dato);
                nuevo.siguiente = actual.siguiente;
                actual.siguiente = nuevo;

                if (actual === this.cola) {
                    this.cola = nuevo;
                }
                this.tamanio++;
                return true;
            }
            actual = actual.siguiente;
        }
        return false;
    }


    eliminar(condicion) {
        let actual = this.cabeza;
        let anterior = null;

        while (actual !== null) {

            if (condicion(actual.dato)) {

                if (actual === this.cabeza) {
                    this.cabeza = actual.siguiente;
                } else {
                    anterior.siguiente = actual.siguiente;
                }

                if (actual === this.cola) {
                    this.cola = anterior;
                }

                if (this.cabeza === null) {
                    this.cola = null;
                }

                this.tamanio--;

                return actual.dato;
            }

            anterior = actual;
            actual = actual.siguiente;
        }
        return null;
    }


    insertarEnIndice(indice, dato) {

        if (indice < 0 || indice > this.tamanio) {
            return false;
        }

        if (indice === 0) {
            this.agregarAlInicio(dato);
            return true;
        }


        if (indice === this.tamanio) {
            this.agregarAlFinal(dato);
            return true;
        }

        let actual = this.cabeza;

        for (let i = 0; i < indice - 1; i++) {
            actual = actual.siguiente;
        }


        const nuevo = new Nodo(dato);

        nuevo.siguiente = actual.siguiente;
        actual.siguiente = nuevo;

        this.tamanio++;

        return true;
    }

    tamanioRecursivo() {
        function contar(nodo) {
            if (nodo === null) return 0;

            return 1 + contar(nodo.siguiente);
        }

        return contar(this.cabeza);
    }

    costoTotalRecursivo() {
        function sumar(nodo) {
            if (nodo === null) return 0;

            return nodo.dato.costo + sumar(nodo.siguiente);
        }

        return sumar(this.cabeza);
    }

    buscarRecursivo(condicion) {
        function buscar(nodo) {
            if (nodo === null) return null;

            if (condicion(nodo.dato)) {
                return nodo.dato;
            }

            return buscar(nodo.siguiente);
        }

        return buscar(this.cabeza);
    }

    imprimirAlReves() {
        function imprimir(nodo) {
            if (nodo === null) return;

            imprimir(nodo.siguiente);
            console.log(nodo.dato);
        }

        imprimir(this.cabeza);
    }
    

}

module.exports = {
    ListaEnlazada
}