# Fase 1.7: regiones progresivas y más velocidad

## Qué cambió respecto de la 1.6
- El terreno ya no se sortea por manzana: hay regiones de varias manzanas que se mezclan de a poco.
- Los recursos también cambian de a poco: los árboles ralean al salir del bosque.
- Orden de las transiciones: trigal, claro, pradera, bosque. La cantera aparece alrededor de las minas.
- Los trenes, plazas y estaciones se convierten igual que en la 1.6.

| Regla | Antes | Ahora |
|---|---|---|
| Velocidad por camino | 9 m/s | 24 m/s |
| A campo traviesa | 5 m/s | 14 m/s |
| Cruzando un arroyo | 2,5 m/s | 6 m/s |
| Tiempo para juntar | 1,3 s | 0,9 s |

Para ajustar: velocidades en `R` y tamaño de las regiones en `REGION`, dentro de `index.html`.

## Casos de prueba
| # | Acción | Resultado esperado |
|---|---|---|
| 1 | Alejar el mapa | Regiones grandes, sin cortes bruscos en las calles |
| 2 | Caminar del bosque a la pradera | Los árboles ralean de a poco |
| 3 | Cruzar una manzana por el camino | Unos 4 o 5 segundos |
| 4 | Recorrer 1 km seguido | El mapa carga antes de que llegues |
| 5 | Abrir una partida anterior | Conserva mapa descubierto y recursos |
