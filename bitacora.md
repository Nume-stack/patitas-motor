# CONSULTA 0: EL REPOSITORIO Y EL NODO
nodo1.siguiente => nodo2.siguiente => node3.siguiente => null

Si le decimos a nodo1.siguiente que sea `null` entonces la lista enlazada va a quedar con un solo nodo y los otros 2 nodos (nodo2 y node3) quedaras sueltos, uno enlazado al otro pero sin estar en nuestra lista.

nodo1.siguiente => null
nodo2.siguiente => node3.siguiente => null