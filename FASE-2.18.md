# Fase 2.18: pulido visual

No cambia ninguna regla del juego. Cambia cómo se ve.

## Estilo
- Una mesa de guerra: roble, hierro, latón y cuero. Los títulos van en cintas rojas, como los nombres de lugares del mapa.
- El rojo queda para una sola cosa por pantalla: lo que conviene hacer ahora.

## Pantalla de juego
- Nivel en un escudo, vida con números y experiencia debajo.
- Misión, automático, sucesos y botón de acción con el mismo material.
- Minimapa con aro de latón y norte. Muestra el color de cada tierra, una flecha que apunta hacia donde vas, carpas en los campamentos, entradas en las guaridas y pergamino donde no exploraste.

## Menús
- La barra de abajo queda siempre a la vista: se salta de un menú a otro sin cerrar. Tocar la pestaña abierta la cierra.
- Héroe, base y caballo abren con su ilustración, hecha con los mismos modelos del juego.
- Los materiales que pide cada cosa se ven con ícono y cantidad. Rojo es que falta.
- Misiones con barra de avance, y un número en la pestaña con los sucesos abiertos.
- Inventario de cuero, con el marco del color de la calidad.

## Mapa
- Lo que no conocés es pergamino con bocetos, no una mancha verde.
- Botones para ir a tu personaje, tu caballo y tu base, y referencias de colores.
- Se esconde lo que no hace falta mientras lo mirás.

## Mundo 3D
- Luz más natural y contraste parejo. El trigo ya no tiene rayas; las plazas tienen pasto con variación y los caminos, borde gastado.

## Inicio y carga
- Portada hecha con el propio juego (`portada.jpg`, 79 KB). En compu y apaisado, el panel va al costado.

## Casos de prueba
| Caso | Esperado |
|---|---|
| Pantallas de 320, 360, 390, 844 y 1280 | Nada tapado ni cortado |
| Abrir Base y tocar Héroe | Cambia sin cerrar |
| Tocar la pestaña abierta | Se cierra |
| Taller con materiales de menos | El que falta, en rojo |
| Mapa lejos | Tierra conocida a color, el resto pergamino |
| Partida nueva, a mano y en automático | Avanza sin trabas |

## Límites conocidos
- Un nombre de personaje muy largo se corta con puntos en la barra de arriba; entero está en Héroe.
- En gráficos 2D el mundo se ve como antes; los menús, el mapa y el inicio son los nuevos.
