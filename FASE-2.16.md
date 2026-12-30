# Fase 2.16: guaridas, mazmorras que tienen sentido

## Regla: lo de adentro se entiende desde afuera
- **Campamento chico:** carpas al aire libre. La pelea es ahí mismo, en una sola pantalla.
- **Guarida:** un lugar que baja bajo tierra, con la entrada a la vista en el mapa. Hay tres, según el terreno:

| Guarida | Entrada en el mapa | Adentro | Jefe |
|---|---|---|---|
| Mina | Cerro con boca apuntalada, vías y vagoneta | Galerías con vigas, vías y vetas | El Capataz |
| Cueva | Rocas con una boca oscura | Estalagmitas y hongos que brillan | Mano Negra |
| Cripta | Mausoleo con escalera de piedra | Losas, columnas y sepulcros | El Sepulturero |

- La entrada está siempre en el mismo lugar, al costado de la calle. Cuando la zona es tuya, sigue ahí sin bandidos.
- En el mapa general tiene su propio dibujo, distinto de las carpas.
- Son guaridas 3 de cada 4 campamentos de fuerza base 7 o más.

## El recorrido
- 3 salas hasta fuerza 9, 4 hasta 15 y 5 desde 16. La última es la del jefe.
- El tamaño, las columnas, las trampas y los bandidos cambian cada vez.
- Al limpiar una sala elegís una de tres mejoras, que dura hasta salir. Hay ocho.
- Después elegís entre dos puertas, y cada una dice qué hay detrás:

| Sala | Qué tiene |
|---|---|
| Bandidos | Pelea |
| Cofre custodiado | Monedas y materiales |
| Pasillo de trampas | Pinchos que también dañan a los bandidos. Menos enemigos y monedas |
| Prisionero | Si lo liberás, pelea a tu lado. Si sale con vida, +5 de reputación |
| Manantial | Sin pelea ni mejora: recupera media vida. Aparece si venís golpeado |

- El jefe hace caer piedras del techo, con aviso, y a media vida pide refuerzos.

## Premios y reglas
- Al terminar: una pieza rara o mejor, monedas extra y una gema la mitad de las veces.
- Si salís o caés, te quedás con lo de las salas superadas, y quedan adentro los bandidos que faltaban.
- Para tomar la zona, tu celular tiene que estar ahí, igual que en los campamentos.
- **Se puede volver:** a una guarida en zona tuya vuelven a meterse bandidos cada 20 horas. No arriesgás la zona ni hace falta estar en el lugar.

## Casos de prueba
| Caso | Esperado |
|---|---|
| Tres guaridas completas en 3D, una por tema | Se recorren hasta el final |
| Salir en la primera sala | Sin botín; la fuerza no baja |
| Caer en la segunda de tres | Conserva la primera; la fuerza baja un tercio |
| Conquistar y volver a la entrada | Dice cuántas horas faltan |
| A las 21 horas | "Volver a bajar" |
| Gráficos 2D | Se ven salas, trampas, puertas y carteles |
| Arquero de lejos, con guía y en automático | Va, lo vence y sigue con la misión |
| Partida nueva completa, a mano y en automático | Castillo a los 66 y 82 min de juego, sin trabas ni caídas |

## Error corregido
- En automático, si un arquero tiraba de lejos, el personaje se quedaba quieto hasta caer. Ahora va a buscarlo.

## Límites conocidos
- Cada sala es una pantalla aparte: se pasa de una a otra por la puerta, con un fundido.
- El automático no entra: la misión de campamentos queda para el jugador.
