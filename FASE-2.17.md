# Fase 2.17: el refugio

## Regla: el interior crece con lo que ves afuera
| Base | Adentro |
|---|---|
| Choza | Un ambiente con fogón, cama, baúl, banco de herramientas, mesa de taller y planos |
| Casa | Sala y taller. Herrería, peletería y telar por separado, cocina y mapa de tropas |
| Fuerte | Taller, salón y dormitorio, con guardias en la puerta |
| Castillo | Salón del trono con alfombra, taller y dormitorio |

La fogata no tiene interior: está al aire libre.

## Cómo se usa
- Al lado de la base aparece "Entrar a tu choza". También está en el menú Base.
- Se camina arrastrando el dedo, o tocando un punto o un mueble: el personaje esquiva los muebles y lo usa al llegar.
- **Adentro nada ataca** y la vida se recupera sola. No se puede entrar en medio de una pelea.
- Cada mesa abre lo suyo. El menú Base sigue igual, como atajo.
- Tocar una misión, o construir la mejora desde los planos, te saca afuera.
- Se sale por la puerta o con el botón.

## Dormir
- Cura del todo y deja descansado: 10 % más de experiencia durante 20 minutos, más 4 por cada adorno distinto, hasta 60. La barra de experiencia se pone celeste.
- Se puede volver a dormir a las 4 horas.

## Decorar
- 12 muebles que se fabrican con materiales y 6 trofeos que se ganan: ciervo blanco, lobo negro, El Tuerto y los jefes de las tres guaridas.
- Se arrastran con el dedo, se giran y se guardan. Lo guardado se vuelve a poner gratis.
- Las mesas de trabajo también se mueven.
- No se puede tapar la puerta ni los pasos, ni encimar muebles. Las alfombras van debajo de todo.
- Al mejorar la base, lo que ya no entra en su lugar queda guardado.
- Si quedás encerrado entre muebles, al terminar volvés a la puerta.

## Casos de prueba
| Caso | Esperado |
|---|---|
| Los cuatro interiores | Todas las mesas entran y se alcanzan desde la puerta |
| Tocar el baúl con el dedo | Camina y lo abre |
| Arrastrar un mueble a un lugar libre / ocupado | Queda ahí / vuelve a donde estaba |
| Guardar y volver a poner | No cuesta nada |
| Llenar la choza con 40 adornos | Ninguno se encima y se puede salir |
| Construir la casa desde los planos | Sale afuera y la casa está hecha |
| Recargar la página | La decoración sigue |
| Partida nueva completa, a mano y en automático | Castillo a los 62 y 105 min de juego, sin trabas |

## Límites conocidos
- En gráficos 2D los muebles son cajas con su nombre.
- El tiempo del mundo se detiene mientras estás adentro, salvo lo que rinden las zonas y los ataques a ellas.
- Con el servidor, otros jugadores podrán visitar el refugio.
