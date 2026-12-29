# Fase 2.12: el caballo es tu celular

## Reglas
- El caballo reemplaza al carruaje y está siempre en la ubicación real del celular.
- A caballo, el personaje sigue el recorrido real y descubre mapa.
- Al desmontar, el personaje explora a pie y el caballo queda con el celular.
- Montar a menos de 70 m: el personaje camina hasta el caballo. Más lejos: aparece montado al instante. No se puede en plena pelea.
- La espera de 4 horas para traer al personaje ya no existe.
- Conquistar: el caballo tiene que estar en la zona o a menos de 150 m del personaje.

## Ubicación
- A caballo: seguimiento continuo, con la pantalla prendida.
- A pie: una consulta cada 30 segundos, solo con el juego a la vista, y otra al volver a abrirlo.
- Se ignoran las señales con más de 100 m de margen y los movimientos de menos de 15 m.
- Sin señal queda en el último lugar conocido, con la antigüedad a la vista.

## Privacidad
- La posición del caballo se guarda solo en el celular. Para dibujar las calles se consulta OpenStreetMap por la zona.
- Regla para la fase del servidor: los demás jugadores nunca ven el punto exacto, solo la zona aproximada y con demora.

## Casos de prueba
| Caso | Esperado |
|---|---|
| Moverse 10 m | El caballo no tiembla |
| Señal con 400 m de margen | Se ignora |
| Montar a 45 m | Camina y monta |
| Montar a 1300 m | Aparece montado |
| Montar lejos y desmontar sin moverse | La tierra queda descubierta y visible |
| Reclamar una zona con el caballo lejos | Explica qué falta y a qué distancia está |
| Bloquear el permiso de ubicación | Avisa una vez y no monta |
| Recargar a caballo | Sigue a caballo |

## Límites conocidos
- Con la pantalla apagada el navegador no recibe GPS: el tramo de más de 1 km sin señal no se descubre.
- A caballo se usa el mapa plano, que deja ver más lejos y gasta menos.
- Falta probarlo con GPS real y medir el consumo de batería.
