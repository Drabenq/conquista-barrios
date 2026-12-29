# Fase 2.11: NPC y reputación

## NPC
- Aldeanos y guardias con nombre caminan por las calles. Se tocan para hablar.
- Un aldeano puede pedir un favor (signo "!"), vender algo barato o decir si pasó un comerciante. Un guardia indica dónde hay bandidos y cobra multas.
- Favores: juntar material, cazar o llevar una carta a otra calle. Uno a la vez, con entrega en persona. Dan monedas, experiencia y +6 de reputación. Abandonarlo resta 3.
- Atacar pide confirmar. El ataque automático nunca apunta a un inocente.

## Reputación (de −100 a 100)
| Nivel | Desde | Comprar | Vender |
|---|---|---|---|
| Honorable | 60 | −15% | +20% |
| Amistoso | 20 | −7% | +8% |
| Neutral | −19 | normal | normal |
| Mal visto | −59 | +25% | −20% |
| Asesino | −100 | +60% | −30% |

- Suma: vencer un campamento (+3 o +4) y cumplir favores (+6).
- Resta: matar a un aldeano (−30) o a un guardia inocente (−26).
- Asesino: los aldeanos huyen, los guardias persiguen y solo comercia el contrabandista. La base es segura.
- Si te vence un guardia pagás el 20% de tus monedas y recuperás 12 puntos.
- La multa se paga desde Héroe o con un guardia, y devuelve a neutral.

## Casos de prueba
| Caso | Esperado |
|---|---|
| Tocar a un aldeano lejano | El personaje va y abre la charla |
| Aceptar cada tipo de favor | El guía lleva hasta cumplirlo y entregarlo |
| Pedido de carne | El guía lleva a cazar |
| Pelear contra un animal con gente al lado | Nadie sale lastimado |
| Matar a un aldeano | Pocas monedas, −30 y no cuenta como caza |
| Bajar a −60 | Nombre en rojo, guardias y contrabandista |
| Morir ante un guardia | −20% de monedas y +12 de reputación |
| Pagar la multa | Vuelve a 0 |

## Límites conocidos
- Los aldeanos cambian al alejarse: no recuerdan charlas anteriores.
- En modo 2D no se ven los globos de diálogo.
- Los valores son un primer balance.
