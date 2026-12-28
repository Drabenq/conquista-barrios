# Fase 1.6: tierras y recursos

**Ambientación definitiva:** medieval puro. Reemplaza la prueba zombie de la fase 1.5; se conserva su movimiento libre.
**Objetivo:** que las calles y las manzanas tengan una función propia.

## Cómo se convierte la ciudad
| Ciudad real | En el juego |
|---|---|
| Calle o avenida | Camino de tierra: el más rápido (9 m/s) |
| Manzana | Un terreno a campo traviesa (5 m/s) |
| Vía de tren | Arroyo: se cruza lento (2,5 m/s) o por un puente |
| Plaza | Plaza con mojones, reservada para el castillo |
| Estación | Posta |

## Terrenos
A cada manzana le toca uno al azar, siempre el mismo.

| Terreno | Recurso |
|---|---|
| Bosque | Madera |
| Trigal | Trigo |
| Cantera | Piedra |
| Mina | Hierro (el más escaso) |
| Pradera | Hierbas y algo de madera |
| Claro | Poca madera; pensado para construir |

**Juntar:** quedarse quieto a menos de 9 m del recurso. Tarda 1,3 s y vuelve a crecer en 15 min.

## Casos de prueba
| # | Acción | Resultado esperado |
|---|---|---|
| 1 | Abrir una partida anterior | Conserva el mapa descubierto |
| 2 | Parar al lado de un árbol | Suma 1 de madera y queda el tocón |
| 3 | Moverse mientras junta | Se cancela sin sumar |
| 4 | Recargar la página | Se conservan los recursos |
| 5 | Volver a los 15 min | El recurso creció de nuevo |
| 6 | Cruzar un arroyo fuera del puente | Va más lento |

## Límites conocidos
- Los recursos todavía no se gastan en nada.
- No hay enemigos, castillo ni conquista.
