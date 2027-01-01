/* Todo lo que cambia entre la página web y la app instalada pasa por acá. El juego no sabe dónde corre.
   En la web usa el navegador; en la app, los complementos de Capacitor. */
window.Plataforma = (() => {
  const C = window.Capacitor, nativa = !!C?.isNativePlatform?.(), plug = n => nativa ? C.registerPlugin(n) : null;
  const Geo = plug('Geolocation'), App = plug('App'), Pref = plug('Preferences'), Luz = plug('KeepAwake'), Arch = plug('Filesystem'), Comp = plug('Share');
  const NO = {code:1}, sinSenal = {code:2};

  /* ----- GPS ----- */
  async function permiso() { let p = await Geo.checkPermissions(); if (p.location !== 'granted') p = await Geo.requestPermissions({permissions:['location']}); if (p.location !== 'granted') throw NO; }
  const gps = {
    hay: () => nativa || !!navigator.geolocation,
    ahora(si, no, op) { if (!nativa) return navigator.geolocation.getCurrentPosition(si,no,op); permiso().then(() => Geo.getCurrentPosition(op)).then(si).catch(e => no(e === NO ? NO : sinSenal)); },
    seguir(si, no, op) { // devuelve cómo cortar
      if (!nativa) { const id = navigator.geolocation.watchPosition(si,no,op); return () => navigator.geolocation.clearWatch(id); }
      let id = null, fin = false; permiso().then(() => fin ? null : Geo.watchPosition(op,(p,e) => { if (!fin) p ? si(p) : no(sinSenal); })).then(i => { id = i; if (fin && id) Geo.clearWatch({id}); }).catch(e => no(e === NO ? NO : sinSenal));
      return () => { fin = true; if (id) Geo.clearWatch({id}); };
    }
  };

  /* ----- Pantalla prendida ----- */
  let traba = null;
  const pantalla = { async prender() { try { if (nativa) await Luz.keepAwake(); else traba = await navigator.wakeLock?.request('screen'); } catch (e) {} }, apagar() { if (nativa) Luz.allowSleep().catch(() => {}); traba?.release().catch(() => {}); traba = null; } };

  /* ----- Partida: la app guarda una segunda copia, porque el sistema puede vaciar el almacenamiento web ----- */
  let reloj = null, ultimo = null;
  const escribir = () => { clearTimeout(reloj); reloj = null; if (ultimo) { const [key,value] = ultimo; ultimo = null; Pref.set({key,value}).catch(() => {}); } };
  const copia = {
    guardar(k, v) { if (!nativa) return; ultimo = [k,v]; reloj ??= setTimeout(escribir,4000); },
    async ya(k, v) { if (nativa) { ultimo = null; await Pref.set({key:k,value:v}).catch(() => {}); } },
    borrar(k) { if (!nativa) return Promise.resolve(); ultimo = null; clearTimeout(reloj); reloj = null; return Pref.remove({key:k}).catch(() => {}); },
    async traer(k) { if (!nativa) return null; try { return (await Pref.get({key:k})).value; } catch (e) { return null; } }
  };

  /* ----- Sacar un archivo: compartir en el celular, descargar en la compu. Devuelve cómo salió ----- */
  async function entregar(nombre, texto) {
    if (nativa) { const {uri} = await Arch.writeFile({path:nombre,data:texto,directory:'CACHE',encoding:'utf8'}); try { await Comp.share({title:'Mi partida',files:[uri]}); } catch (e) {} return 'compartido'; }
    const f = new File([texto],nombre,{type:'application/json'});
    if (matchMedia('(pointer:coarse)').matches && navigator.canShare?.({files:[f]})) { try { await navigator.share({files:[f],title:'Mi partida'}); return 'compartido'; } catch (e) { if (e.name === 'AbortError') return 'cancelado'; } }
    const a = document.createElement('a'); a.href = URL.createObjectURL(f); a.download = nombre; a.click(); setTimeout(() => URL.revokeObjectURL(a.href),9000); return 'descargado';
  }

  /* ----- Botón atrás de Android y pase a segundo plano ----- */
  function atras(f) { App?.addListener('backButton',() => { if (!f()) App.minimizeApp(); }); }
  App?.addListener('appStateChange',s => { if (!s.isActive) escribir(); });

  /* ----- Web instalable: funciona sin conexión con lo ya visitado ----- */
  let invitacion = null;
  if (!nativa && 'serviceWorker' in navigator && isSecureContext) { addEventListener('beforeinstallprompt',e => { e.preventDefault(); invitacion = e; }); addEventListener('load',() => navigator.serviceWorker.register('sw.js').catch(() => {})); }
  const instalar = { puede: () => !!invitacion, async pedir() { const i = invitacion; invitacion = null; await i?.prompt(); } };

  return {nativa, gps, pantalla, copia, entregar, atras, instalar};
})();
