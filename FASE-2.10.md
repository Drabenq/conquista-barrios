# Fase 2.10: monedas, comerciantes y dificultad

## Reglas
- 100 de cobre = 1 de plata; 100 de plata = 1 de oro.
- Dan monedas: los bandidos vencidos, las misiones, los encargos y las ventas. En el combate se conservan aunque huyas o pierdas.
- Tres comerciantes caminan por las calles, hasta dos a la vez. En el minimapa son puntos dorados. Aparecen cuando ya tenés una base.
  - Fermín, buhonero: un poco de todo.
  - Baltasar, armero: siete piezas, una siempre épica o legendaria.
  - Ramona, boticaria: hierbas, comida, telas y ropa ligera.
- La mercadería se renueva cada día y depende de tu nivel.
- Pagan alrededor de un tercio del precio. Lo vendido se puede recuperar por lo mismo hasta el día siguiente.
- "Vender peores" pide confirmar y no toca épicas ni legendarias.

## Dificultad
- Hasta fuerza 4 no cambia nada. De ahí en adelante, cada punto suma vida y daño a los bandidos, y también experiencia.
- Los carteles (fácil, parejo, difícil, muy difícil) usan una cuenta nueva que pesa la ropa.
- Medido con un jugador automático en dos versiones, hábil y torpe, 16 peleas por caso.

## Casos de prueba
| Caso | Esperado |
|---|---|
| Tocar a un comerciante lejano | El personaje va y se abre la tienda |
| Arrastrar una pieza tuya hacia arriba | Se vende |
| Arrastrar una de él hacia abajo | Se compra si alcanza la plata |
| Comprar sin plata | No compra y dice cuánto falta |
| Comprar con la grilla llena | No cobra y avisa |
| Vender y recuperar | Queda la misma plata y la misma pieza |
| Comprar y revender materiales | Siempre se pierde plata |
| Cambiar de día | Mercadería nueva |
| Recargar | Se conservan monedas y mercadería |

## Límites conocidos
- La dificultad se midió con un simulador, no con personas.
- Con la hora del celular cambiada se puede renovar la mercadería. Se resuelve con el servidor.
- Precios y premios son un primer balance.
