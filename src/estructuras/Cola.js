const {Nodo} = require('./Nodo');

class Cola {
    constructor(){
        this.frente = null;
        this.final = null;
        this.cantidad = 0;
    }

    estaVacia(){
        if(this.frente === null){
            return true;
        }else{
            return false;
        }
    }

    tamanio(){
        return this.cantidad;
    }

    encolar(dato){
        const nuevo = new Nodo(dato);
        if (this.estaVacia()){
            this.frente = nuevo;
            this.final = nuevo;       
        }else{
            this.final.siguiente = nuevo;
            this.final = nuevo;
        }
        this.cantidad++;
    }

    desencolar(){
        if(this.estaVacia()){
            return null;
        }else{
            const dato = this.frente.dato;

            this.frente = this.frente.siguiente;

            if(this.frente === null){
                this.final = null;
            }
            this.cantidad--;

            return dato;
        }
    }

    verFrente(){
        if(this.frente === null){
            return null;
        }else{
            return this.frente.dato;
        }
    }
}

module.exports = {Cola};