# Fase 2.14: siempre pasa algo cerca

## Sucesos en tierra ya explorada
- Aparecen desde la choza, hasta dos a la vez, uno nuevo cada 3 a 6 minutos de juego. Son opcionales y se van solos.
- Una ficha bajo el minimapa muestra distancia y dirección. Se abren desde ahí, desde Misiones, desde el mapa o tocándolos.

| Suceso | Desde | Qué es | Dura |
|---|---|---|---|
| Cofre escondido | nivel 1 | La guía lleva a la zona; el cofre se busca a ojo. Tocar la ficha otra vez lleva justo ahí | 40 min |
| Ciervo blanco | nivel 1 | Escapa y se cansa | 30 min |
| Caravana atacada | nivel 2 | 2 o 3 bandidos en el mundo abierto. Da reputación | 30 min |
| Lobo negro | nivel 4 | Más vida y más daño que un lobo | 30 min |
| El Tuerto | nivel 5 | Jefe con dos bandidos. Da una gema y una pieza épica o legendaria. Vuelve a las 3 horas de vencerlo | 60 min |

- El premio crece con el nivel. A más de 900 m de la base vale 50 % más.
- Los caídos no vuelven: si el jugador muere o se aleja, encuentra a los que faltaban, con la vida completa.
- El automático no va a sucesos.

## Explorar y quedarse en casa
- Cada plaza y cada estación real se descubre una vez y da monedas y experiencia, a pie o a caballo. Cada tres, una pieza épica.
- Ninguna misión obliga a viajar: "Galopá 1 km real o resolvé 3 sucesos", y después del castillo "Tené N zonas o resolvé 2N sucesos".
- Los encargos de galopar aparecen solo si montaste en los últimos 4 días.
- Si no conocés ninguna plaza, el castillo se funda en el centro de una zona tuya.

## Gente
- Una persona como mucho en una calle común, dos en una avenida, tres cerca de tu casa y hasta cinco en plazas y estaciones, con dos vecinos charlando. De noche, la mitad.
- Un comerciante por vez en las calles y dos cerca de lugares importantes.

## Errores corregidos
- "Conseguí una pieza de segundo nivel" no se cumplía si la pieza estaba guardada.
- La guía de un favor ya entregado podía saltar a otra misión.
- En el mapa general quedaban los botones de pelea.

## Casos de prueba
| Caso | Esperado |
|---|---|
| Primer suceso | Siempre un cofre, con explicación |
| Tocar a un bandido de la caravana | Pelea con todo el grupo, sin perder reputación |
| Suceso que vence mientras vas | Avisa y suelta la guía |
| Suceso que vence con vos al lado | Se extiende 2 minutos |
| Recargar la página | Los sucesos siguen |
| Caer contra El Tuerto | No perdés nada y podés volver |
| Fuerte listo y ninguna plaza conocida | Lleva al centro de una zona tuya y funda ahí |
| Partida nueva completa a mano, sin montar | Castillo a los 66 min de juego, sin trabas |
| Partida nueva completa en automático, sin montar | Castillo a los 64 min de juego, sin trabas |

## Límites conocidos
- Los sucesos son de cada partida. Con el servidor podrán ser compartidos.
- El balance se midió con un robot, no con personas.
