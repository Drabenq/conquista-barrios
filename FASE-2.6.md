# Fase 2.6: mapa siempre dibujado y conquista más difícil

Surge de la primera prueba en la calle.

## Mapa
- El terreno se dibuja en cualquier zoom y modo, también viajando.
- De lejos tiene estilo de mapa antiguo: arbolitos, montañas y espigas según la región.
- Los caminos se bajan por cuadros de unos 2 km, solo donde ya descubriste, más el cuadro hacia donde vas. Quedan guardados en el celular.
- Si el servidor de calles no responde, el terreno se ve igual y se reintenta a los 20 segundos.

## Conquista
| Situación | Antes | Ahora |
|---|---|---|
| Primera zona | Un toque | Un toque |
| Tierra libre, a pie | Un toque | Hay que vencer saqueadores; son más cuantas más zonas tenés |
| Tierra libre, desde el carruaje | Un toque | Se planta un estandarte y se dejan 2 guardias. Queda en disputa 2 horas |
| Campamento de bandidos | Batalla | Igual |

**En disputa** (borde naranja): no da recursos ni suma lugar para tropas. Al terminar, hay 45% de chance de un ataque de 1 a 4 bandidos. Con 2 guardias se pierde cerca de una de cada cuatro; con 4 o más, nunca. Volviendo a pie se puede asegurar en el momento con una pelea.

**Arraigo:** cada día que tenés una zona suma 1 de defensa, hasta 5. Hoy frena a los bandidos; con el servidor va a frenar a otros jugadores.

Los valores están en `R`: `estandarte`, `disputa` y `arraigoMax`. La cantidad de saqueadores está en `saqueadores()`.

## Pendiente
- Subir la dificultad de los campamentos (anotado, a propósito sin tocar).

## Casos de prueba
| # | Acción | Resultado esperado |
|---|---|---|
| 1 | Viajar más de 3 km | Nunca aparece el mapa común |
| 2 | Alejar todo el mapa | Sigue dibujado |
| 3 | Plantar un estandarte con menos de 2 guardias | No deja y ofrece ir a Castillo |
| 4 | Plantar con guardias | Borde naranja y 2 guardias menos con vos |
| 5 | Volver a las 2 horas | Noticia de si se aseguró o se perdió |
| 6 | Reclamar tierra libre a pie | Empieza una pelea |
