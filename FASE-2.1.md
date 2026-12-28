# Fase 2.1: combate en tiempo real

**Objetivo:** que pelear sea frenético y dé ganas de repetir. Reemplaza la batalla por turnos.

## Controles
| Acción | Celular | Teclado |
|---|---|---|
| Moverse | Arrastrar en cualquier parte | WASD o flechas |
| Atacar | Automático al acercarse | Igual |
| Torbellino: daño en área | Botón rojo | Espacio o 1 |
| Embestida: atraviesa y esquiva | Botón azul | Shift o 2 |
| Poción: cura 45% | Botón verde | Q o 3 |

Cada enemigo vencido acorta la espera de las habilidades. Cada poción usada gasta 1 hierba, hasta 3 por pelea.

## Enemigos
| Enemigo | Qué hace |
|---|---|
| Bandido | Ataca en grupo |
| Arquero | Mantiene distancia y tira flechas |
| Bruto | Golpe en área: salir del círculo rojo |
| Jefe | Aparece al final en campamentos de fuerza 6 o más |

## Progreso
- Tu personaje sube de nivel: más vida y más daño.
- Arma, armadura y botas en cuatro calidades: común, raro, épico y legendario. Se equipa solo lo mejor; lo peor se funde en hierro.
- Las tropas pelean al lado tuyo y las que caen se pierden.
- Si caés, conservás lo que juntaste y los bandidos vencidos no vuelven hasta que el campamento se recupere (24 h).

## Dificultad medida con un jugador simulado (nivel 1, sin tropas, 3 pociones)
| Fuerza del campamento | Jugador hábil | Jugador torpe |
|---|---|---|
| 5 | 100% | 100% |
| 7 | 96% | 28% |
| 10 | 76% | 0% |
| 15 | 32% | 0% |

## Casos de prueba
| # | Acción | Resultado esperado |
|---|---|---|
| 1 | Atacar un campamento | Empieza la pelea en el terreno de esa región |
| 2 | Quedarse en un círculo rojo | Recibís un golpe fuerte |
| 3 | Embestir durante un golpe | No recibís daño |
| 4 | Tocar Huir | Terminás con lo juntado y sin la zona |
| 5 | Pelear desde el carruaje | El viaje sigue registrándose |
| 6 | Mover y usar habilidades a la vez | Los dos dedos responden |
