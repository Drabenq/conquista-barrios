# Fase 1: descubrir el mapa

**Objetivo:** comprobar si viajar y descubrir el mapa es divertido.
**Incluye:** círculo inicial de 500 m, modo a pie por calles reales, modo viaje, piedra de hogar.
**No incluye:** conquista, castillo, tropas, combate, otros jugadores ni servidor.

## Publicar en GitHub Pages
1. Creá un repositorio público y subí `index.html`.
2. Settings > Pages > Deploy from a branch > `main` / root.
3. Abrí el enlace en el celular y aceptá la ubicación precisa.

## Reglas
Los números están juntos al principio del código, en `R`.

| Regla | Valor |
|---|---|
| Círculo inicial | 500 m |
| Franja que desbloquea un viaje | 200 m a cada lado |
| Distancia máxima para subir al carruaje | 150 m |
| Velocidad máxima válida | 130 km/h |
| Tramo sin señal que se rellena | hasta 1 km |
| Espera de la piedra hacia tu ubicación | 4 h |

Hasta que exista el castillo, el otro destino de la piedra es el punto de inicio.

## Casos de prueba en la calle

| # | Acción | Resultado esperado |
|---|---|---|
| 1 | Crear personaje | Círculo de 500 m visible, el resto con niebla |
| 2 | Tocar una calle visible | El personaje va por las calles |
| 3 | Tocar la niebla | Avisa que falta descubrir esa zona |
| 4 | Viajar 10 min con pantalla prendida | Se abre una franja a lo largo del recorrido |
| 5 | Frenar en un semáforo | El viaje no se corta |
| 6 | Bajar y dejar que el colectivo siga | El personaje queda en ese punto |
| 7 | Querer subir estando lejos | No deja y ofrece la piedra |
| 8 | Apagar la pantalla más de 1 km | Ese tramo queda sin descubrir |
| 9 | Recargar la página | La partida sigue igual |

## Límites conocidos
- La pantalla tiene que quedar prendida durante el viaje.
- La partida vive en el navegador: si borrás sus datos, se pierde.
- El control de trampas corre en el celular y se puede saltear; el control real va en el servidor.
- Los servidores gratuitos de OpenStreetMap y Overpass sirven para probar, no para muchos jugadores.
