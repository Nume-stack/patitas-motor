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
