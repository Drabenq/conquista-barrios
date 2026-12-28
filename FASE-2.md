# Fase 2: castillo y conquista

**Objetivo:** probar el ciclo completo: juntar, construir, entrenar, viajar y conquistar.
**Todavía no hay otros jugadores:** los bandidos hacen de rivales.

## Reglas
| Tema | Regla |
|---|---|
| Zonas | Hexágonos de 250 m, unas dos manzanas de lado |
| Castillo | En una plaza real, 30 de madera. No se puede perder |
| Guardia | 5 de madera y 3 de comida. Fuerza 1 |
| Caballero | 4 de hierro y 5 de comida. Fuerza 3 |
| Comida | Trigo o hierbas |
| Tu personaje | Fuerza 5, no muere |
| Tropas que te acompañan | 10, más 2 por zona, hasta 40 |
| Conquistar | Celular a menos de 150 m del personaje. En carruaje, con un toque |
| Atacar a distancia | Se puede hasta dejar el 40% de los bandidos. Da botín, no la zona |
| Rinde | 1 recurso por hora por zona, hasta 12 h acumuladas |
| Guarnición | Hasta 10 guardias por zona y 20 en el castillo |
| Ataques de bandidos | Cada 8 h, 15% de chance por zona, después de 24 h de conquistada |

## Batalla
Carga vence a flanqueo, flanqueo vence a muro y muro vence a carga. La pista de los exploradores acierta la mayoría de las veces.

## Casos de prueba
| # | Acción | Resultado esperado |
|---|---|---|
| 1 | Conquistar tierra libre estando ahí | La zona se pinta de rojo |
| 2 | Conquistar con el personaje lejos de vos | No deja y explica por qué |
| 3 | Fundar el castillo fuera de una plaza | Botón apagado e indica la plaza más cercana |
| 4 | Atacar bandidos a distancia | Se debilitan, pero la zona no es tuya |
| 5 | Conquistar desde el carruaje | Un toque, y el viaje sigue |
| 6 | Dejar guardias | Baja tu ejército y sube el número del estandarte |
| 7 | Volver al otro día | Noticias con lo que rindieron tus zonas y los ataques |

## Límites conocidos
- El tiempo sale del reloj del celular: cambiarlo hace trampa. Se resuelve con el servidor.
- Los impuestos y las reglas de zona necesitan otros jugadores.
