## Versión 0.2 - Integración del motor Patitas

### Descripción

En esta versión se integran las estructuras de datos desarrolladas para administrar la recepción y los historiales clínicos de una veterinaria.

El sistema simula las llegadas de mascotas, organiza las consultas mediante colas con prioridad para urgencias, controla el tiempo de atención y registra cada consulta terminada en el historial clínico correspondiente.

### Funcionalidades nuevas

- Gestión de turnos mediante dos colas: urgencias y generales.
- Prioridad de atención para urgencias, respetando el orden de llegada dentro de cada categoría.
- Simulación de una mañana de atención con un consultorio y consultas de 20 minutos.
- Cálculo de horas de inicio y tiempos de espera.
- Registro automático de las atenciones terminadas mediante `Editor`.
- Sistema de deshacer y rehacer utilizando dos pilas.
- Simulación y corrección de un registro clínico realizado en la mascota equivocada.
- Validación para evitar errores cuando no hay mascotas esperando.
- Reporte final de atención e historiales clínicos.

### Estructuras utilizadas

- **Cola:** administra los turnos siguiendo FIFO.
- **Pila:** administra las acciones de deshacer y rehacer siguiendo LIFO.
- **Lista enlazada:** almacena las atenciones de cada mascota.
- **Map:** relaciona el nombre de cada mascota con su historial.
- **Nodo:** conecta los elementos de las estructuras enlazadas.

### Ejecución

Desde la carpeta principal del proyecto:

```bash
node src/simulacion.js
```

### Versión

v0.2 - Integración de colas, pilas y listas enlazadas en el motor Patitas.