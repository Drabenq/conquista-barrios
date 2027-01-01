# Pasar el juego a app

El mismo código sirve para la web y para la app. Se usa [Capacitor](https://capacitorjs.com): una app nativa que lleva el juego adentro y le da acceso al GPS, al botón atrás y al almacenamiento del celular.

## Qué está listo
- Proyecto de Android en `android/`, con ícono, pantalla de arranque y permisos.
- `plataforma.js`: lo único que sabe si corre en la web o en la app.
- La partida se guarda dos veces en la app, por si el sistema limpia el almacenamiento web.
- Compilación automática en GitHub: pestaña **Actions**, «App Android de prueba».

## Probar la app en tu celular
1. En GitHub, entrá a **Actions**, «App Android de prueba», y abrí la última corrida en verde.
2. Bajá `conquista-apk` y descomprimilo.
3. Pasá `app-debug.apk` al celular, abrilo y aceptá instalar de orígenes desconocidos.
4. En la web: Ajustes, «Llevar mi partida». En la app: «Ya tengo una partida guardada».

## Compilar en tu compu
Hace falta Node 22 y Android Studio.
```
npm ci
npm run abrir
```
`npm run android` vuelve a copiar el juego a la app después de cada cambio.

## Subirla a Google Play
| Paso | Quién |
|---|---|
| Cuenta de desarrollador de Google Play (pago único) | Vos |
| Crear tu firma y guardarla en dos lugares. Si la perdés, no podés actualizar la app | Vos |
| Copiar `android/keystore.properties.ejemplo` como `keystore.properties` y completarlo | Vos |
| Armar el paquete: `npm run android`, y en `android/`: `./gradlew bundleRelease` | Cualquiera de los dos |
| Política de privacidad publicada: el juego usa la ubicación | Pendiente |
| Ficha: textos, capturas, clasificación por edad y formulario de datos | Pendiente |
| Prueba cerrada con testers, si Google la pide para tu cuenta | Vos |

Antes de publicar conviene confirmar el identificador `online.emprendher.conquista`: **después no se puede cambiar**. Está en `capacitor.config.json` y en `android/app/build.gradle`.

## iPhone
El código sirve igual, pero Apple exige una Mac con Xcode y una cuenta anual. Cuando la tengas: `npm i @capacitor/ios@8.7.2`, `npx cap add ios` y agregar en `Info.plist` el texto `NSLocationWhenInUseUsageDescription`.

## Lo que falta decidir
- **GPS con la pantalla apagada.** Hoy el viaje cuenta con el juego abierto. Seguir de fondo pide un permiso especial que Google revisa aparte.
- **Caminos.** Hoy salen de servidores gratuitos de OpenStreetMap, pensados para poco uso. Si la app crece, hace falta un servidor propio. Va junto con la fase 3.

## En cada entrega
Subir `VERSION` en `sw.js`, `versionCode` y `versionName` en `android/app/build.gradle`, y `version` en `package.json`.
