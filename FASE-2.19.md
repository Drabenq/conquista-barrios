# Fase 2.19: gráficos, luz y base para la app

No cambia ninguna regla del juego.

## Mundo 3D
- **Luz:** el sol recorre el cielo según la hora real. De mañana y de tarde las sombras son largas y cálidas; de noche manda la luna, con fuegos y ventanas prendidos.
- **Suelo:** pasto, tierra, trigo y piedra tienen relieve y grano propios. El agua se mueve y refleja.
- **Plantas:** árboles con hojas, pinos con ramas, trigales y pastizales tupidos que se mueven con el viento.
- **Construcciones:** ladrillos, tejas, paja y madera con textura. Las rocas tienen caras partidas y musgo.
- **Personajes:** cantos redondeados, ojos y nariz, y brillo en el metal.
- El combate, las guaridas, el refugio y el inventario usan los mismos materiales.

## Fluidez
- No se bajan imágenes: las texturas se crean al abrir el juego (`luz3d.js`).
- Hay cuatro niveles. El automático arranca en medio, prueba alto si el celular va sobrado y baja si va lento. Lo recuerda tres días.
- Si bajar no mejora nada (por ejemplo, con el ahorro de batería), vuelve al nivel anterior.
- En Ajustes se puede fijar: alta, media o baja.

## Base para la app
Ver [APP.md](APP.md). La web ya se puede instalar y abre sin conexión.
- Ajustes, «Llevar mi partida» y «Traer una partida»: pasan el progreso a la app o a otro celular.
- El juego ya no depende de servidores de terceros para funcionar, salvo OpenStreetMap para los caminos.

## Casos de prueba
| Caso | Esperado |
|---|---|
| Bosque, trigal, mina, río, castillo | Se ven con detalle y sin huecos |
| 7, 12, 19 y 22 hs | Cambian el sol, las sombras y el color |
| Calidad baja | Mismo juego, menos detalle |
| Abrir sin conexión después de la primera vez | Carga el inicio |
| Traer un archivo que no es una partida | Avisa y no toca nada |
| Partida nueva, a mano y en automático | Llega al castillo |

## Límites conocidos
- La fluidez se midió en una computadora sin placa de video. Falta confirmarla en celulares reales.
- Sin conexión no se pueden cargar caminos nuevos.
- En gráficos 2D el mundo se ve como antes.
