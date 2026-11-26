class ListaEnlazada {

    constructor(cabeza = null) {
        this.cabeza = cabeza;
        this.cola = null;
        this.tamanio = 0;
    }

    agregarAlInicio(dato){
        const nuevo = new Nodo(dato);
            nuevo.siguiente = this.cabeza;
            this.cabeza = nuevo;
    }

    imprimirLista(){
        let actual = this.cabeza;
        while (actual != null){
            console.log(`
        nombre: ${actual.nombre}
        especie: ${actual.especie}
        fecha: ${actual.fecha}
        motivo: ${actual.motivo}
        veterinario: ${actual.veterinario}
        costo: ${actual.costo}
        `);
            console.log("-----------------");
            actual = actual.siguiente;
        }
    }

    costoTotalLista(){
        let actual = this.cabeza;
        let valorTotal = 0;
        while (actual != null){
            valorTotal += actual.costo;
            actual = actual.siguiente;
        }
        console.log(`El valor total de la lista es $${valorTotal}`);
    }
}

module.exports = {
    ListaEnlazada
}