# Fase 2.13: el personaje hace lo que le pedís, automático opcional y caballo a la vista

## Regla de intención
- El personaje solo junta y ataca lo que elegiste: la misión que tocaste, un recurso o un animal.
- Tocar un árbol, una roca, una flor o un animal lo manda a eso. Con recursos, sigue con los iguales en 20 m a la redonda.
- Al lado de algo aparece un botón: Talar, Picar, Cosechar, Juntar, Desollar o Atacar.
- Pasar cerca de un animal no lo ataca. Si algo muerde, se defiende (se puede apagar). Los animales que persiguen se cansan a los 24 m.

## Automático (opcional, apagado de entrada)
- Botón bajo la misión, desde la primera fogata. Encadena misiones y encargos: junta, caza, vuelve a la base y abre el panel que hace falta.
- Las batallas, los viajes, las zonas y las compras quedan para el jugador, y avisa cuando la misión principal lo espera.
- Mover al personaje lo pausa. Tocar el botón lo reanuda.
- Sin automático, al cumplir una misión el personaje se detiene.

## Caballo
- A más de 30 m aparece una ficha bajo el minimapa con distancia y dirección.
- "Ver dónde está" abre el mapa con los dos y una línea entre ellos, aunque sea tierra sin descubrir.

## Errores corregidos
- La guía del primer encargo no arrancaba: su número es 0 y se tomaba como "sin guía".
- Al cumplirse un encargo el personaje seguía juntando.
- El personaje atacaba a cualquier animal que se le cruzara.

## Casos de prueba
| Caso | Esperado |
|---|---|
| Quedarse quieto junto a un árbol | No junta; aparece el botón |
| Tocar un árbol | Lo tala y sigue con los de alrededor |
| Tocar el piso mientras junta | Corta y camina |
| Cumplir un encargo a mano | Se detiene, 0 recursos de más |
| Cumplir un encargo en automático | Pasa solo al siguiente |
| Caminar pegado a un jabalí que no muerde | No le saca vida |
| Que lo muerda un jabalí, con y sin defensa | Lo pelea / lo ignora |
| Lobo que persigue | Abandona y se va |
| Caballo a 490 m y a 2,8 km | Ficha, línea y marca en el mapa |
| Partida nueva completa a mano | Castillo a los 77 min de juego, sin trabas |
| Partida nueva completa en automático | Castillo a los 98 min de juego, sin trabas |

En la partida automática, el robot hizo de jugador en batallas, viajes y paneles.
