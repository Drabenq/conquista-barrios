# Fase 2.5: pulido general

**Objetivo:** que se entienda sin explicación y que el mundo se sienta vivo.

## Interfaz
| Problema | Solución |
|---|---|
| No se sabía qué hacer | Un objetivo siempre visible, con flecha y distancia. Tocarlo te lleva |
| Botones que no explicaban nada | Un solo botón de acción, que cambia según dónde estás y dice qué pasa |
| Panel enorme abajo | Barra de cuatro secciones: Viajar, Castillo, Mapa y Héroe |
| Palanca fija | Se arrastra en cualquier parte de la pantalla |
| Mensajes fijos | Avisos cortos que se van solos |
| Opciones sin contexto | Cada opción dice para qué sirve, cuánto cuesta o qué te falta |

## Movimiento
| Terreno | Antes | Ahora |
|---|---|---|
| Camino | 24 m/s | 10 m/s |
| Campo | 14 m/s | 7,5 m/s |
| Arroyo | 6 m/s | 3,5 m/s |

El personaje acelera y frena de a poco, y choca con árboles, rocas, casas y murallas. Si una caminata automática queda trabada, atraviesa el obstáculo.

## Inmersión
- Los nombres de las calles ya no están en el suelo: aparecen unos segundos al entrar y se desvanecen. En el mapa plano siguen.
- Caminos con bordes irregulares.
- Casas con humo, molinos, aldeanos que saludan, carretas, ovejas, vacas, ciervos, conejos y pájaros.
- Viento en pasto y árboles, sombras de nubes, y día o noche según la hora del celular.
- Sonidos hechos por código. Se apagan desde el menú.

## Combate
| Habilidad nueva | Nivel | Qué hace |
|---|---|---|
| Grito de guerra | 3 | Aturde a los que te rodean |
| Salto sísmico | 5 | Salta y daña a todo el grupo |

## Conquista
Ahora alcanza con que tu celular esté dentro de la misma zona, o a menos de 150 m del personaje.

## Casos de prueba
| # | Acción | Resultado esperado |
|---|---|---|
| 1 | Darle el celular a alguien que no lo conoce | Cumple los tres primeros objetivos sin ayuda |
| 2 | Tocar el objetivo | El personaje va hacia la flecha |
| 3 | Entrar a otra calle | El nombre aparece y se va |
| 4 | Caminar contra una casa | Se frena y la rodea |
| 5 | Salir del castillo por la puerta | Pasa sin trabarse |
| 6 | Acercarse a un ciervo | Sale corriendo |
| 7 | Jugar de noche | Se ve oscuro, pero se distingue todo |
| 8 | Apagar el sonido y recargar | Sigue apagado |
