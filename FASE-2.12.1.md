# Fase 2.12.1: revisión completa, del minuto 0 al castillo

## Cómo se revisó
- Un robot jugó partidas con el reloj acelerado, sin materiales regalados, con el celular en casa y viajes cuando hacían falta. Una partida completa fue desde crear el personaje hasta fundar el castillo.
- Auditoría de 22 pantallas en cinco tamaños (de 320 a 1280 px): desbordes, textos cortados y botones encimados.
- Se repitieron las pruebas de tienda, NPC, reputación, caballo y demo.

## Errores corregidos
- El guía quedaba parado para siempre junto a un árbol al tocar "Conseguir lo que falta". Además hay un seguro: si en 9 segundos no avanza, cambia de recurso o avisa.
- En 2D la fogata, la casa y el fuerte se dibujaban como choza.
- Desuello prometía "nodos ricos", que no existen para ese oficio.
- La ayuda hablaba de un botón "Viajar" que ya no está, y no mencionaba a la gente ni a los comerciantes.
- Dos NPC podían quedar uno encima del otro.
- Encabezado del inventario encimado en pantallas de 320 px.

## Ritmo
- Oficios: cada 6 niveles se junta uno más por vez.
- El guía prefiere nodos ricos si valen el camino.
- Las zonas dan 3 por hora (antes 1).
- La casa cuesta menos. Los comerciantes traen más a medida que crece la base.
- La base ofrece "Comprar materiales". La carne sirve para entrenar tropas.
- Hasta el nivel 5 los encargos no piden vencer campamentos.
- "Montar" ya no aparece como botón principal en los primeros minutos.

## Misiones nuevas
Elegir oficio principal, hacer un favor, herramienta de hierro, pieza de segundo nivel y vencer 5 campamentos. Las partidas guardadas retoman en la que les falte.

## Medición (robot, minutos de juego)
| Tramo | Antes | Ahora |
|---|---|---|
| Inicio a choza | 6 | 6 |
| Fuerte a castillo | sin medir | 27 |

La partida completa llevó 1 h 59 min antes del último ajuste de mercadería. Una persona va a tardar más: el robot no se distrae.

## Límites conocidos
- El inventario en horizontal obliga a deslizar.
- El robot no mide si es divertido: eso se prueba jugando.
