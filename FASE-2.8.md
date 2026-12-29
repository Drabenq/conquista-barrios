# Fase 2.8: talleres, ropa visible y botín

## Reglas
- Seis lugares: arma, cabeza, pecho, piernas, manos y pies. Cada pieza se ve puesta, en el mapa y en el combate.
- Tres talleres, desde la choza: herrería (armadura pesada, más vida), peletería (media, críticos y velocidad) y sastrería (ligera, menos espera entre habilidades).
- Un oficio principal llega a nivel 50; los otros dos, a 25. Cambiarlo cuesta 3 gemas y baja el anterior a 25 si lo había pasado.
- Cuatro materiales: niveles de oficio 1, 6, 14 y 26. Piden choza, casa, fuerte y fuerte.
- Cuatro calidades: común, rara, épica y legendaria. La chance mejora con el nivel del oficio.
- Botín: siempre en campamentos de fuerza 6 o más, 45% en los menores. También lobos y jabalíes (5%) y osos (16%).
- Una pieza va directo a su lugar si está vacío. Si no, se guarda (hasta 24). Con el lugar lleno se desarma la de menor valor.
- Topes de la ropa: +45% de crítico, +35% de velocidad, −45% de espera.
- El equipo de las fases anteriores se convierte solo.

## Casos de prueba
| Caso | Esperado |
|---|---|
| Abrir una partida de la 2.7 | Se conserva; el arma y las botas pasan al sistema nuevo |
| Tocar una receta sin material | El personaje va a buscarlo y al tenerlo abre el taller |
| Fabricar con el lugar vacío | La prenda queda puesta y se ve |
| Fabricar con el lugar ocupado | Se guarda y avisa si es mejor |
| "Ponerme lo mejor" | No queda ningún aviso de "Hay mejor" |
| Recibir más de 24 prendas | Quedan 24 y se recupera material |
| Elegir material de nivel alto | Dice qué nivel y qué base pide |
| Recargar la página | El equipo sigue igual |

## Límites conocidos
- Los números son un primer balance, sin medir con horas reales de juego.
- Con buena ropa los bandidos quedan todavía más fáciles. El ajuste de dificultad sigue pendiente.
- "Hay mejor" compara la fuerza de la pieza, no el estilo: puede sugerir una de otro oficio.
- En vista 2D la figura no muestra cada pieza por separado.
