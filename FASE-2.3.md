# Fase 2.3: mundo a escala

**Objetivo:** que el mapa se sienta grande y el personaje, chico.

| Cosa | Antes | Ahora |
|---|---|---|
| Personaje | 8 m | 3,4 m |
| Ancho que se ve en un celular | unos 95 m | unos 48 m |
| Árboles | casi iguales al personaje | unas tres veces más altos |
| Castillo | 27 m de cerca | 30 m, con guardias a escala |

La velocidad en metros es la misma, así que cruzar el barrio tarda igual.

## Nuevo
- **Minimapa** de 280 m alrededor: vos en azul, tu castillo en rojo, bandidos en negro y plazas en verde. Si el castillo está lejos, su marca queda en el borde y muestra hacia dónde ir.
- **Tocar el minimapa** aleja o acerca la vista.
- Los nombres de las calles se repiten más seguido de cerca.

Para ajustar: `altoPj` en `R` y el nivel de acercamiento (20) en `entrarModo`.

## Casos de prueba
| # | Acción | Resultado esperado |
|---|---|---|
| 1 | Entrar a pie | Una calle ocupa cerca de un cuarto del ancho de la pantalla |
| 2 | Tocar el minimapa | La vista se aleja; otro toque la acerca |
| 3 | Alejarse del castillo | Su marca se pega al borde del minimapa |
| 4 | Subir al carruaje | El minimapa se oculta |
