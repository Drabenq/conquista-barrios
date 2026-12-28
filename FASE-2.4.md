# Fase 2.4: mapa a pie en 3D

**Objetivo:** caminar por tu barrio con la misma cámara del combate.

## Qué cambió
- El suelo es tu mapa real con sus caminos y nombres. Encima hay árboles, rocas, vetas, trigo y flores con volumen.
- El castillo tiene murallas, torres y patio, con tus guardias patrullando alrededor.
- Los campamentos tienen carpas, fogata y bandidos. Cada uno muestra su fuerza.
- El borde de cada zona se ve en el suelo: rojo es tuyo, oscuro es de bandidos y claro está libre.
- Dos dedos acercan o alejan. El minimapa cambia al mapa plano, para ver más terreno.
- El modo viaje sigue plano, tipo GPS.

## Archivos
| Archivo | Qué hace |
|---|---|
| `index.html` | Reglas, interfaz, mapa plano y pintado del suelo |
| `mapa3d.js` | Mapa a pie en 3D |
| `combate3d.js` | Combate en 3D |
| `piezas3d.js` | Personajes y piezas que comparten los dos |

## Rendimiento y batería
- Quieto, dibuja a la mitad de velocidad para gastar menos.
- Si el celular no llega, baja la resolución y después apaga las sombras.
- El menú permite pasar todo a 2D.

## Casos de prueba
| # | Acción | Resultado esperado |
|---|---|---|
| 1 | Entrar a pie | A los pocos segundos el mapa pasa a 3D |
| 2 | Tocar el suelo | El personaje camina y se marca el recorrido |
| 3 | Juntar un árbol | Queda el tocón |
| 4 | Tocar el minimapa | Pasa al mapa plano; otro toque vuelve al 3D |
| 5 | Subir y bajar del carruaje | Al bajar, lo recién descubierto se ve en 3D |
| 6 | Entrar y salir de una batalla | Vuelve al mismo lugar en 3D |
| 7 | Jugar 15 minutos seguidos | No se calienta ni se pone lento |

## Límites conocidos
- El terreno es plano, sin colinas.
- El personaje atraviesa árboles y murallas.
