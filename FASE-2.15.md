# Fase 2.15: una sola forma de pelear

## Regla
Todo lo que sirve en un campamento sirve en el mundo abierto, con los mismos botones, en el mismo lugar de la pantalla y con los mismos números. Los dos leen una única tabla (`HABIL`).

| Habilidad | Nivel | Efecto | Recarga |
|---|---|---|---|
| Golpe | 1 | Sale solo; alcanza hasta 5 enemigos al frente | 0,31 s |
| Torbellino | 1 | Daña alrededor durante un segundo | 6,5 s |
| Embestida | 1 | Atraviesa, daña y esquiva todo | 3 s |
| Curarte | 1 | 45 % de la vida. Usa hierbas y después carne asada | 18 s |
| Grito de guerra | 3 | Aturde 2 s y corta los golpes fuertes | 12 s |
| Salto sísmico | 5 | Esquiva en el aire y daña al caer | 9 s |

- Cada enemigo vencido adelanta las recargas, en los dos lados.
- En computadora, las mismas teclas: espacio o 1, Shift o 2, 3 o Q, 4 y 5.

## Enemigos
- Golpe fuerte con aviso: un círculo rojo que se llena en 0,62 s. Se evita saliendo, embistiendo, saltando o aturdiendo.
- En el mundo abierto lo usan el oso (uno de cada dos golpes), el lobo negro (uno de cada tres), el bruto y El Tuerto (siempre).
- Arqueros y brutos también en las caravanas: arquero desde el nivel 4 y bruto desde el 7.
- Todos tienen 50 % más de vida, porque el héroe ahora pega más seguido.

## Error corregido
- Los números de daño en 3D no se leían desde la fase 2.9: un estilo del inventario los convertía en barras verdes al pie de la pantalla.

## Detalles
- Las habilidades solo dañan a quien pelea con vos. Los animales que pasan no reciben nada.
- Los botones aparecen al pelear y se van al terminar. En pelea se ocultan los de zona y de recursos.
- En automático, el personaje se cura solo si baja del 35 %. Las demás habilidades son del jugador.

## Cambio en los campamentos
- Antes entraban 3 pociones como máximo. Ahora valen todas tus hierbas y asados, con 18 s entre una y otra.

## Casos de prueba
| Caso | Esperado |
|---|---|
| Las 5 habilidades con cuatro bandidos y un ciervo cerca | Dañan a los bandidos y nunca al ciervo |
| Golpe fuerte quieto / embistiendo | Duele / no duele |
| Posición de los botones en los dos lados | Idéntica |
| Caer en pleno salto, con flechas en el aire | Vuelve a la base, sin restos de la pelea |
| Gráficos 2D | Se ven el aviso, las flechas y los botones |
| Partida nueva completa, a mano y en automático | Castillo a los 65 y 68 min de juego, sin trabas ni caídas |

## Límites conocidos
- Los guardias y caballeros propios acompañan solo en campamentos.
- En el mundo abierto no hay racha ni botín en el piso.
