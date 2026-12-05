# CONSULTA 0: EL REPOSITORIO Y EL NODO
nodo1.siguiente => nodo2.siguiente => node3.siguiente => null

Si le decimos a nodo1.siguiente que sea `null` entonces la lista enlazada va a quedar con un solo nodo y los otros 2 nodos (nodo2 y node3) quedaras sueltos, uno enlazado al otro pero sin estar en nuestra lista.

nodo1.siguiente => null
nodo2.siguiente => node3.siguiente => null

# Cambios de referencias al agregar nodos en una lista enlazada simple

## 1. Lista vacía

**Agregar al final o al inicio**

Antes:

cabeza → null
cola   → null


Después de agregar el nodo A:

cabeza ──┐
          ▼
        [ A | null ]
          ▲
cola ────┘


Referencias que cambian:
- cabeza ahora apunta al nodo A.
- cola ahora apunta al nodo A.
- A.siguiente apunta a null.

## 2. Lista con un nodo

Estado inicial:

cabeza ──┐
          ▼
        [ A | null ]
          ▲
cola ────┘


### Agregar al final

Después de agregar B:

cabeza → [ A | B ] → [ B | null ] ← cola


Referencias que cambian:
- A.siguiente ahora apunta a B.
- cola ahora apunta a B.
- cabeza sigue apuntando a A.

### Agregar al inicio

Después de agregar B:

cabeza → [ B | A ] → [ A | null ] ← cola


Referencias que cambian:
- B.siguiente ahora apunta a A.
- cabeza ahora apunta a B.
- cola sigue apuntando a A.

## 3. Lista con varios nodos

Estado inicial:

cabeza → [ A ] → [ B ] → [ C ] → null
                                  ↑
                                 cola


### Agregar al final

Después de agregar D:

cabeza → [ A ] → [ B ] → [ C ] → [ D ] → null
                                           ↑
                                          cola


Referencias que cambian:
- C.siguiente ahora apunta a D.
- cola ahora apunta a D.
- cabeza sigue apuntando a A.

### Agregar al inicio

Después de agregar D:

cabeza → [ D ] → [ A ] → [ B ] → [ C ] → null
                                           ↑
                                          cola


Referencias que cambian:
- D.siguiente ahora apunta a A.
- cabeza ahora apunta a D.
- cola sigue apuntando a C.

# Eliminar

Lista =
cabeza → [ A ] → [ B ] → [ C ] → [ D ] → null
                                           ↑
                                          cola

## Eliminar cabeza

cabeza → [ B ] → [ C ] → [ D ] → null
                                           ↑
                                          cola

dato eliminado = [ A ]

## Eliminar nodo intermedio

Dato eliminar C

Lista =
cabeza → [ A ] → [ B ] → [ C ] → [ D ] → null
                                           ↑
                                          cola


cabeza → [ A ] → [ B ] → [ D ] → null
                                           ↑
                                          cola

dato eliminado =  [ C ]

## Eliminar Cola

Lista =
cabeza → [ A ] → [ B ] → [ C ] → [ D ] → null
                                           ↑
                                          cola

cabeza → [ A ] → [ B ] → [ C ] → null
                                   ↑
                                  cola

Dato eliminado = [ D ]

# Eliminar la cola en una lista simplmente enlazada
Es necesario recorrer la lista ya el nodo solo tiene ".siguiente" para referenciar al siguiente nodo enlazado. Necesitamos una referencia ".anterior" para referenciar al nodo anterior y por eso lo hacemos en el metodo de eliminar. necesitamos coger ese anterior para poder coger el nodo al que estaba enlazado el nodo que queremos eliminar.

# Tabla comparativa entre Lista enlazada y Array

| operacion | lista enlazada | array|
|:--------- | :------------- | :--- |
| agregar al inicio | O(1) | O(n)|
|agregar al final | O(n) | O(1)* |
| acceder a un elemento | O(n) | O(1) |
| buscar un elemento | O(n) | O(n) |
| eliminar el primero | O(1) | O(n) |

# Mini-reto: Implementación de una cola FIFO

## Objetivo

Implementar una estructura de datos tipo cola utilizando nodos, aplicando el principio FIFO (*First In, First Out*), donde el primer elemento en ingresar es también el primero en salir.

## Implementación

Se creó la clase `Cola.js`, reutilizando la clase `Nodo.js`.

La cola utiliza dos referencias:

- `frente`: apunta al primer nodo de la cola.
- `final`: apunta al último nodo de la cola.

También se utiliza un contador para conocer la cantidad de elementos almacenados.

Se implementaron los siguientes métodos:

- `encolar(dato)`: agrega un elemento al final.
- `desencolar()`: retira y devuelve el primer elemento.
- `verFrente()`: consulta el primer elemento sin retirarlo.
- `estaVacia()`: comprueba si la cola está vacía.
- `tamanio()`: devuelve la cantidad de elementos.

## Pruebas

Se realizaron pruebas con cinco turnos veterinarios:

1. Lola
2. Toby
3. Mía
4. Max
5. Luna

Los elementos fueron retirados exactamente en el mismo orden en que ingresaron, comprobando el principio FIFO.

También se comprobó que desencolar una cola vacía devuelve `null` y que las referencias `frente` y `final` quedan en `null` cuando se retira el último elemento.

## Comparación de rendimiento

Se compararon dos implementaciones procesando 100.000 turnos:

- Cola enlazada basada en nodos.
- Arreglo utilizando `push()` y `shift()`.

Los tiempos obtenidos fueron:

| Operación | Cola enlazada | Array |
|---|---|---|
| Encolar | 7.574ms | 11.306ms |
| Desencolar | 2.369ms | 1042ms |

## Análisis de complejidad

La cola enlazada permite encolar y desencolar en O(1), porque utiliza las referencias `frente` y `final` para modificar directamente los extremos de la estructura, sin recorrer los nodos.

En un arreglo, `push()` tiene un costo O(1) amortizado, mientras que `shift()` tiene un costo O(n), porque los elementos restantes deben reorganizar sus posiciones.

Por lo tanto, al retirar una gran cantidad de elementos, la cola enlazada tiene una ventaja de rendimiento: realiza todas las extracciones en O(n) total, mientras que el arreglo puede requerir O(n²).

# Calculo manual 
## Duracion de cada atencion : 20mn

| Orden | Mascota | Tipo | Llegada | Inicio atención | Espera |
|---:|---|---|---|---:|
| 1 | Toby | General | 8:00 | 8:00 | 0 min |
| 2 | Luna | Urgencia | 8:10 | 8:20 | 10 min |
| 3 | Kira | Urgencia | 8:25 | 8:40 | 15 min |
| 4 | Rocky | Urgencia | 9:00 | 9:00 | 0 min |
| 5 | Max | General | 8:05 | 9:20 | 75 min |
| 6 | Simón | General | 8:20 | 9:40 | 80 min |
| 7 | Nala | General | 8:40 | 10:00 | 80 min |

El orden real de atención es:

Toby → Luna → Kira → Rocky → Max → Simón → Nala

# Implementación de pila y sistema de deshacer/rehacer

## Estructura utilizada

Se implementó una pila basada en nodos, reutilizando la clase `Nodo` desarrollada anteriormente.

Se eligió esta implementación porque permite apilar y desapilar elementos en tiempo constante O(1), modificando únicamente la referencia al tope.

## Sistema de deshacer y rehacer

Se creó la clase `Editor`, que utiliza una instancia de `RegistroClinico` y dos pilas:

- Pila de deshacer: almacena las acciones realizadas.
- Pila de rehacer: almacena las acciones que fueron deshechas.

Cada acción se representa mediante un objeto que contiene su tipo, la mascota involucrada y la atención correspondiente. Para las eliminaciones también se almacena la posición original de la atención.

## Prueba realizada

Se ejecutó la siguiente secuencia:

1. Agregar A.
2. Agregar B.
3. Eliminar A.
4. Deshacer.
5. Deshacer.
6. Rehacer.
7. Agregar C.
8. Rehacer.

El historial final esperado es A, B y C.

Se comprobó que al realizar una acción nueva después de deshacer, la pila de rehacer se vacía. Por esta razón, el último intento de rehacer no modifica el historial.

# Tabla de estructuras

| Estructura | Principio | Uso en patitas | operaciones principales |
| :----------| :---------| :--------------| :-----------------------|
| Cola | FIFO | Organizar urgencias y generales por llegada | 	Encolar O(1), desencolar O(1) |
| Pila | LIFO | Guardar acciones para deshacer y rehacer | Apilar O(1), desapilar o(1)|
| Lista enlazada | Secuencial | Guardar atenciones de cada mascota | Agregar al final O(1), buscar O(n), eliminar O(n) |
| Nodo | Enlace | Conectar elementos de las listas y pilas | Acceso mediante referencia o(1)|
|Editor | acceiones reversibles | Registrar, deshacer y rehacer atenciones | Depende de las operaciones del registro|

# Caso base, reduccion y combinacion

| funcion | Caso Base | Reduccion | Combinacion |
| :-------| :---------| :---------| :-----------|
| ContarServicios | La categoria no tiene subcategoria | LLamar a la funcion por cada subcategoria | Sumar los servicios actuales y los resultados de las subcategorias |
| ListarCatagalogo | No hay subcategorias que recorrer | llamar a la funcion con cada subcategoria y aumentar el nivel | Imprimir la categoria y sus servicios con la sangria correspondiente |
| Profundidad | la categoria no tiene subcategorias: su profundidad es 1 | Calcular la profundidad de cada subcategoria | tomar la profundidad mayor y sumarle 1 |

# Error de aplicar el descuento en cada llamada

Tomando el paquete de cirugias:

1. Esterilización tiene $630.000. Con descuento devuelve $567.000.
2. Limpieza dental tiene $150.000. Con descuento devuelve $135.000.
3. Cirugías suma esos resultados: $702.000.
4. La función vuelve a descontar el 10 %: $631.800.

Se descuentan 70.200 adicionales por error.

El descuento debe de aplicarse una sola vez, cuando ya se termino de recorrer todo el arbol. POr eso se separa Sumarservicios() de precioPaquete().

# Tabla de complejidad

| Operacion | Version | Tiempo | Memoria auxiliar |
| :---------| :-------| :------| :----------------|
| Tamaño | Iterativa | O(n) | O(1) |
| Tamaño | recursiva | O(n) | O(n) |
| Sumar costso | iterativa | O(n) | O(1) |
| Sumar costos | recursiva | O(n) | O(n) |
| Buscar | Iterativa | O(n) | O(1) | 
| Buscar | Recursiva | O(n) | O(n) |

# Que version dejar como oficial en patitas

| operacion | version oficial | justificacion |
|:----------|:----------------|:--------------|
|ObtenerTamanio() | iterativa | evita consumir memoria adicional en la pila |
| costoTotalLista() | Iterativa | Recorre todos los nodos sin riesgo de desbordamiento recursivo |
| buscar() | iterativa | Permite buscar sin acomular llamada |
| imprimirAlReves() | recursiva para el ejercicio | demuestra el funcionamiento LIFO de la pila de llamadas; usarla solo con historiales pequeños | 

La razón principal es que un historial clínico podría crecer mucho con el tiempo. No conviene que una operación habitual falle porque la lista tiene demasiadas atenciones.

Las versiones recursivas siguen siendo útiles para aprender y demostrar el comportamiento de las estructuras.