# Fase 2.9: inventario en grilla

## Reglas
- Grilla de 8 × 6. Arma 1×3, pecho 2×3 y las demás piezas 2×2.
- Tres pestañas: Equipo (personaje con sus seis lugares), Baúl y Materiales.
- Tocar una pieza abre su ficha con la comparación. Arrastrarla la mueve, la pone, la saca o la cambia con otra.
- El baúl tiene tres hojas de 8 × 6 y solo se abre en la base.
- Flecha verde: tiene más fuerza que la puesta. Punto amarillo: recién llegada.
- "Ordenar" reacomoda. "Ponerme lo mejor" elige la de más fuerza por lugar. "Desarmar peores" pide confirmar y nunca toca épicas ni legendarias.
- Desarmar a mano una épica o legendaria pide un segundo toque.
- Inventario lleno: estando en la base va al baúl. Si no, se desarma la de menor valor y se avisa cuál.
- Lo guardado en la 2.8 pasa a la grilla; lo que no entra, al baúl.

## Casos de prueba
| Caso | Esperado |
|---|---|
| Abrir una partida de la 2.8 con muchas piezas | No se pierde ninguna |
| Soltar en un lugar libre | Queda ahí |
| Soltar sobre otra pieza | Cambian de lugar si las dos entran; si no, vuelve |
| Soltar sobre el personaje | Se la pone y la anterior ocupa su hueco |
| Sacar una pieza a la grilla | El lugar queda vacío y se ve en el personaje |
| Abrir el baúl lejos de la base | Ofrece volver a la base |
| 45 movimientos al azar | Ninguna pieza se superpone, se duplica ni se pierde |
| Recargar | Todo queda donde estaba |

## Límites conocidos
- En pantallas de menos de 640 px de alto hay que deslizar un poco para llegar a los botones de abajo.
- La primera vez, los dibujos tardan un momento. Sin conexión se ven íconos simples.
- La flecha verde compara fuerza, no estilo de juego.
