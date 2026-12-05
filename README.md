# 🐾 Patitas - Motor de gestión veterinaria

## Descripción del proyecto

Patitas es un motor de gestión para una clínica veterinaria, desarrollado en JavaScript utilizando estructuras de datos lineales y algoritmos recursivos.

El proyecto permite administrar la recepción de mascotas, organizar los turnos según su prioridad, registrar atenciones en historiales clínicos y corregir errores mediante operaciones de deshacer y rehacer.

También incorpora un catálogo jerárquico de servicios veterinarios que permite realizar búsquedas, consultar rutas, calcular precios de paquetes y filtrar servicios por rangos de precios.

## Funcionalidades principales

- Gestión de turnos mediante colas de urgencias y consultas generales.
- Atención prioritaria para mascotas con urgencias.
- Simulación de una jornada con un consultorio y atenciones de 20 minutos.
- Cálculo de tiempos de espera y promedios por tipo de turno.
- Registro de atenciones en historiales clínicos independientes.
- Corrección de registros mediante operaciones de deshacer y rehacer.
- Catálogo jerárquico de servicios veterinarios.
- Búsqueda recursiva de servicios y consulta de sus rutas.
- Cálculo de paquetes de servicios con un descuento del 10%.
- Filtrado de servicios por rangos de precios.
- Pruebas automatizadas de estructuras y operaciones principales.

## Estructuras de datos implementadas

| Estructura | Uso dentro de Patitas |
|---|---|
| Nodo | Conecta los elementos de las estructuras enlazadas. |
| Lista enlazada | Almacena las atenciones del historial clínico de cada mascota. |
| Cola | Administra los turnos mediante el principio FIFO. |
| Pila | Gestiona las acciones de deshacer y rehacer mediante LIFO. |
| Map | Relaciona cada mascota con su historial clínico. |
| Objeto jerárquico | Organiza las categorías y servicios del catálogo veterinario. |

## Organización del proyecto

```text
patitas-motor/
│
├── src/
│   ├── estructuras/
│   │   ├── Nodo.js
│   │   ├── ListaEnlazada.js
│   │   ├── Cola.js
│   │   └── Pila.js
│   │
│   ├── dominio/
│   │   ├── catalogo.js
│   │   ├── Editor.js
│   │   ├── Recepcion.js
│   │   └── RegistroClinico.js
│   │
│   ├── reporte.js
│   └── simulacion.js
│
├── pruebas/
│   ├── cola.js
│   ├── editor.js
│   ├── listas.js
│   ├── nodos.js
│   ├── probarCatalogo.js
│   ├── pruebaRecursividad.js
│   └── todo.js
│
├── demo.js
├── bitacora.md
└── README.md
```

## Instalación y ejecución

### Requisitos

- Node.js instalado.
- Git instalado para clonar el repositorio.

### Clonar el repositorio

```bash
git clone URL_DEL_REPOSITORIO
cd patitas-motor
```

### Ejecutar la demostración completa

```bash
node demo.js
```

La demostración ejecuta las siguientes secciones:

1. Visualización del catálogo jerárquico.
2. Simulación de la jornada de atención.
3. Prueba de deshacer y rehacer.
4. Consulta de historiales clínicos.
5. Búsqueda de servicios, rutas y cálculo de paquetes.

### Ejecutar las pruebas automatizadas

```bash
node pruebas/todo.js
```

El archivo ejecuta 40 pruebas que verifican las estructuras de datos y las operaciones principales del sistema.

Resultado de validación:

- Pruebas aprobadas: 40.
- Pruebas fallidas: 0.
- Estado: todas las pruebas fueron exitosas.

### Ejecutar módulos individuales

También es posible ejecutar algunos componentes por separado:

```bash
node src/simulacion.js
node pruebas/probarCatalogo.js
node pruebas/pruebaRecursividad.js
```

## Complejidad de las operaciones

Las complejidades corresponden a las implementaciones desarrolladas en el proyecto.

| Estructura | Operación | Complejidad |
|---|---|---|
| Nodo | Crear nodo | O(1) |
| Lista enlazada | Agregar al inicio | O(1) |
| Lista enlazada | Agregar al final | O(1) |
| Lista enlazada | Buscar | O(n) |
| Lista enlazada | Eliminar | O(n) |
| Lista enlazada | Insertar después de un elemento | O(n) |
| Lista enlazada | Insertar en un índice | O(n) |
| Lista enlazada | Recorrer | O(n) |
| Lista enlazada | Obtener tamaño | O(1) |
| Lista enlazada | Calcular tamaño recursivo | O(n) |
| Lista enlazada | Buscar recursivamente | O(n) |
| Cola | Encolar | O(1) |
| Cola | Desencolar | O(1) |
| Cola | Consultar frente | O(1) |
| Pila | Apilar | O(1) |
| Pila | Desapilar | O(1) |
| Pila | Consultar tope | O(1) |
| Map | Consultar historial por mascota | O(1) promedio |
| Editor | Agregar y registrar una acción | O(1) |
| Editor | Deshacer una acción de agregado | O(n) |
| Editor | Rehacer una acción de eliminación | O(n) |
| Catálogo | Contar servicios recursivamente | O(n) |
| Catálogo | Buscar un servicio | O(n) |
| Catálogo | Calcular profundidad | O(n) |
| Catálogo | Buscar ruta de un servicio | O(n) |
| Catálogo | Filtrar servicios por precio | O(n) |
| Catálogo | Calcular precio de un paquete | O(n) |

**Nota:** n representa la cantidad de elementos recorridos. Las operaciones de eliminación y restauración del Editor pueden requerir recorrer una lista enlazada para encontrar la atención correspondiente.

## Versiones del proyecto

### Versión 0.2 - Integración del motor Patitas

- Integración de colas para la recepción de mascotas.
- Priorización de turnos de urgencia.
- Integración de listas enlazadas para los historiales clínicos.
- Implementación del Editor con deshacer y rehacer.
- Simulación de una jornada de atención veterinaria.

### Versión 1.0 - Integración y validación final

- Organización de los módulos en carpetas de estructuras y dominio.
- Implementación del catálogo jerárquico mediante recursividad.
- Integración de todas las estructuras en una demostración general.
- Implementación de búsquedas, rutas y cálculos de servicios.
- Creación de pruebas automatizadas para validar el funcionamiento.
- Validación de 40 pruebas exitosas y 0 fallidas.
- Documentación de las operaciones y sus complejidades.

## Estado del proyecto

**Patitas v1.0 - Versión integrada y validada.**

Proyecto desarrollado con JavaScript y Node.js como ejercicio práctico de estructuras de datos, algoritmos, recursividad e integración de módulos.