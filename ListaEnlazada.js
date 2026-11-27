
const {Nodo} = require('./Nodo');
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

    recorrecr(){
        let actual = this.cabeza;
        while (actual != null){
            console.log(actual.dato)
            console.log("-----------------");
            actual = actual.siguiente;
        }
    }

    costoTotalLista(){
        let actual = this.cabeza;
        let valorTotal = 0;
        while (actual != null){
            valorTotal += actual.dato.costo;
            actual = actual.siguiente;
        }
        console.log(`El valor total de la lista es $${valorTotal}`);
    }

    agregarAlFinal(dato){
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

    aArreglo(){
        let actual = this.cabeza;
        let lista =[];
        while(actual != null){
            lista.push(actual.dato);
            actual = actual.siguiente;
        }
        return lista;
    }

    obtenerTamanio(){
        return this.tamanio;
    }

    estaVacia(){
        if (this.cabeza === null && this.cola === null){
            return true;
        }else{
            return false;
        }
    }

}

module.exports = {
    ListaEnlazada
}