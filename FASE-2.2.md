# Fase 2.2: combate en 3D

**Objetivo:** cámara inclinada y volumen, sin cambiar las reglas de la fase 2.1.

## Cómo está armado
| Archivo | Qué hace |
|---|---|
| `index.html`, función `pasoPelea` | Reglas del combate, sin dibujo |
| `combate3d.js` | Muestra ese estado en 3D con Three.js 0.149 |
| `index.html`, función `dibujarPelea` | Versión 2D, para celulares con pocos recursos |

- Los personajes son figuras low poly hechas por código, con piernas y brazos animados.
- El escenario cambia según el terreno: árboles, rocas, vetas de hierro o trigo.
- Three.js se descarga unos segundos después de abrir el juego.

## Rendimiento
Si el celular no llega, el juego baja primero la resolución y después apaga las sombras. Desde el menú se puede pasar a 2D.

## Casos de prueba
| # | Acción | Resultado esperado |
|---|---|---|
| 1 | Atacar un campamento | Se ve en 3D, con sombras |
| 2 | Pelear en bosque, trigal y mina | El escenario es distinto |
| 3 | Abrir sin poder bajar Three.js | El combate sigue en 2D |
| 4 | Menú, pasar a 2D | La próxima pelea es en 2D y la elección se recuerda |
| 5 | Pelear varias veces seguidas | No se pone más lento |
| 6 | Girar el celular durante la pelea | La imagen se acomoda |

## Límites conocidos
- El mapa sigue en 2D.
- No hay sonido.
