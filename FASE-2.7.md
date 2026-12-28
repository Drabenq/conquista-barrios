# Fase 2.7: empezar de abajo

**Objetivo:** un inicio progresivo, con siempre algo para hacer. Las partidas anteriores se borran.

## Base
| Etapa | Costo | Pide | Habilita |
|---|---|---|---|
| Fogata | 5 madera | | Cocinar y herramientas de piedra. Entran 40 de cada recurso |
| Choza | 25 madera, 8 piedra, 4 cuero | | Entran 100 |
| Casa | 70 madera, 40 piedra, 15 cuero, 10 lino | Nivel 4 | Guardias y herramientas de hierro. Entran 250 |
| Fuerte | 180 madera, 140 piedra, 40 hierro | Nivel 7, 3 zonas | Caballeros. Entran 500 |
| Castillo | 350 madera, 350 piedra, 120 hierro, 5 gemas | Nivel 10, 8 zonas, plaza | Sede del reino. Entran 2000 |

Hasta el fuerte, la base se puede mudar por 10 de madera.

## Oficios
Tala, minería, herboristería y desuello suben con el uso, hasta 50. Cada nivel junta más rápido y da más chance de sacar doble.

| Nodo | Aro | Pide | Da |
|---|---|---|---|
| Común | | | 1 |
| Rico | Azul | Oficio 5 y herramienta | 3 |
| Ancestral | Dorado | Oficio 15 y herramienta | 6 |

El hierro siempre pide un pico. Las gemas salen de rocas y vetas ricas o ancestrales, y de cada quinto encargo.

En cualquier terreno aparece algo de madera, piedra, hierro, hierbas y lino, para que nadie quede trabado.

## Animales
Jabalí, lobo, oso y ciervo, en el mapa mismo. Los golpes son automáticos; hay torbellino, embestida y carne asada para curarse. Al caer no se pierde nada: volvés a la base.

## Misiones
- **Principal:** 21 pasos, desde caminar hasta el castillo. Después, conquistar cada vez más zonas.
- **Encargos:** tres siempre activos, que se renuevan. Dos se pueden hacer sin moverse de casa.
- **Tocar una misión** lleva al personaje solo: camina, junta, caza y abre el panel que haga falta. Si falta un material, va a buscarlo. Arrastrar el dedo devuelve el control.

## Pantalla
- Los recursos se ven en Mochila; en pantalla solo aparece lo que acabás de juntar.
- Los botones de abajo se atenúan al caminar. Ajustes pasó a Héroe.
- Pantalla de carga hasta que el 3D está listo, para que no aparezca el mapa plano.

## Casos de prueba
| # | Acción | Resultado esperado |
|---|---|---|
| 1 | Crear personaje | Carga y pasa directo al 3D |
| 2 | Tocar solo la misión durante 5 minutos | Avanza sin quedar trabado |
| 3 | Acercarse a un nodo rico sin nivel | Dice qué falta |
| 4 | Dejarse vencer por un animal | Volvés a la base sin perder nada |
| 5 | Llenar la mochila de madera | Avisa y sugiere mejorar la base |
| 6 | Arrastrar mientras te guía | Recuperás el control |

## Para la 2.8
Herrero, peletero y sastre, seis piezas de ropa visibles y botín de ropa. Hoy la ropa solo sale de los campamentos.
