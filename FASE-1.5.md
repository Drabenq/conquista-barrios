# Fase 1.5: caminar por el barrio en ruinas

**Objetivo:** comprobar si moverse por tu barrio en versión apocalipsis es divertido.
**Cambio de ambientación:** de fantasía medieval a apocalipsis zombie. `FASE-1.md` conserva los nombres anteriores.

| Antes | Ahora |
|---|---|
| Carruaje | Camioneta |
| Piedra de hogar | Bengala de rescate |
| Castillo (futuro) | Refugio |
| Tropas (futuro) | Sobrevivientes armados |

## Qué cambió
- Mapa propio en ruinas, dibujado con las calles, vías, plazas y estaciones de OpenStreetMap.
- Movimiento libre por calles y manzanas, tocando el mapa o con la palanca.
- Personaje de unos 8 m en el mapa (antes unos 60 m).
- El cartel de arriba dice en qué calles estás.
- El modo viaje conserva la vista tipo GPS, ahora oscura.

## Reglas nuevas
| Regla | Valor |
|---|---|
| Velocidad por la calle | 9 m/s |
| Velocidad por la manzana | 5 m/s |
| Al tocar el mapa | Elige lo más rápido: derecho o por las calles |

Casas, autos y árboles son inventados por el juego: no representan viviendas reales.

## Casos de prueba
| # | Acción | Resultado esperado |
|---|---|---|
| 1 | Abrir la partida de la fase 1 | Conserva el mapa descubierto |
| 2 | Mover la palanca | El personaje camina en esa dirección |
| 3 | Pasar de calle a manzana | Va más lento y el cartel lo indica |
| 4 | Tocar un punto lejano | Usa las calles si conviene |
| 5 | Llegar al borde de la niebla | Se frena y avisa |
| 6 | Alejar el mapa con dos dedos | Se ven más manzanas y carteles |

## Límites conocidos
- Las ruinas todavía se atraviesan.
- No hay zombies, recursos ni construcción.
