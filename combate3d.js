/* Dibujo 3D del combate con Three.js. Las reglas están en index.html (pasoPelea); acá solo se muestra el estado. */
window.Combate3D = function (lienzo, {TIPOS, LADO}) {
  const T = THREE, U = 1/30, M = LADO*U;                     // 30 px del motor = 1 unidad
  const ren = new T.WebGLRenderer({canvas:lienzo, antialias:true, powerPreference:'high-performance'});
  ren.outputEncoding = T.sRGBEncoding; ren.shadowMap.enabled = true; ren.shadowMap.type = T.PCFSoftShadowMap;
  const cam = new T.PerspectiveCamera(42, 1, 1, 160), mat = new T.MeshLambertMaterial({vertexColors:true});
  let esc, sol, P = {}, luzFuego, llama, pools, caidos, vistos, W0 = 0, H0 = 0, q0 = 0, calidad = 2, medio = 16, cuenta = 0, ultimo = 0;

  /* ----- Piezas low poly: se unen varias formas de color en una sola malla ----- */
  const col = new T.Color();
  function unir(partes) {
    const pos = [], cl = [];
    for (const [g, c, p = [0,0,0], r = [0,0,0]] of partes) {
      const h = g.index ? g.toNonIndexed() : g.clone(); h.applyMatrix4(new T.Matrix4().compose(new T.Vector3(...p), new T.Quaternion().setFromEuler(new T.Euler(...r)), new T.Vector3(1,1,1)));
      const a = h.attributes.position; col.set(c).convertSRGBToLinear(); for (let i = 0; i < a.count; i++) { pos.push(a.getX(i), a.getY(i), a.getZ(i)); cl.push(col.r, col.g, col.b); }
    }
    const o = new T.BufferGeometry(); o.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); o.setAttribute('color', new T.Float32BufferAttribute(cl, 3)); o.computeVertexNormals(); return o;
  }
  const B = (w,h,d) => new T.BoxGeometry(w,h,d), C = (a,b,h,n=7) => new T.CylinderGeometry(a,b,h,n), K = (r,h,n=7) => new T.ConeGeometry(r,h,n), E = (r,d=0) => new T.IcosahedronGeometry(r,d);
  const acero = '#c3ccca', oscuro = '#23282a', cuero = '#4b3322', piel = '#d9a57c';
  /* Cada personaje: cuerpo fijo + piernas y brazos que giran en su articulación. Miran hacia +z */
  function persona(o) {
    const a = o.ancho || 1, mano = -.5;
    return {
      cuerpo: unir([[B(.62*a,.64,.4*a), o.ropa, [0,.9,0]], [B(.66*a,.12,.44*a), o.cinto||cuero, [0,.66,0]], [B(.44,.42,.42), o.piel||piel, [0,1.45,0]], ...(o.extra||[])]),
      pierna: unir([[B(.23*a,.5,.27*a), o.pantalon||cuero, [0,-.25,0]], [B(.25*a,.14,.36*a), oscuro, [0,-.52,.04]]]),
      brazoD: unir([[B(.19*a,.5,.21*a), o.manga||o.ropa, [0,-.22,0]], [B(.17*a,.14,.19*a), o.piel||piel, [0,mano,0]], ...(o.arma||[])]),
      brazoI: unir([[B(.19*a,.5,.21*a), o.manga||o.ropa, [0,-.22,0]], [B(.17*a,.14,.19*a), o.piel||piel, [0,mano,0]], ...(o.otra||[])]), ancho: a
    };
  }
  const espada = (l,c=acero) => [[B(.09,.05,l), c, [0,-.5,.12+l/2]], [B(.32,.08,.08), '#d9a441', [0,-.5,.12]]];
  const casco = (c, visor='#14201d') => [[C(.29,.31,.46,8), c, [0,1.5,0]], [K(.29,.2,8), c, [0,1.82,0]], [B(.44,.09,.1), visor, [0,1.52,.27]]];
  const FORMAS = {
    heroe: persona({ropa:'#b52f27', manga:acero, pantalon:'#6f7a78', piel:acero, extra:[...casco('#dfe6e3'), [B(.1,.34,.5), '#e2402f', [0,1.98,-.12], [.35,0,0]], [B(.7,.14,.46), acero, [0,1.2,0]], [B(.6,.95,.07), '#8f1f1a', [0,.78,-.3], [.18,0,0]], [B(.16,.5,.03), '#f7f4e6', [0,.92,.21]]], arma:espada(1.25,'#f2f7f5'), otra:[[B(.1,.62,.5), '#f7f4e6', [-.13,-.3,.08]], [B(.12,.16,.5), '#b52f27', [-.14,-.3,.08]]]}),
    guardia: persona({ropa:'#c23a30', manga:'#8f979a', extra:[[C(.27,.33,.24,8), '#9aa4a3', [0,1.62,0]], [K(.27,.22,8), '#9aa4a3', [0,1.84,0]]], arma:[[C(.035,.035,2.1,5), '#7a5430', [0,-.45,.35], [1.35,0,0]], [K(.09,.32,5), acero, [0,-.24,1.5], [1.4,0,0]]]}),
    caballero: persona({ropa:'#2f6296', manga:acero, pantalon:'#7d8785', piel:acero, ancho:1.12, extra:[...casco('#cdd6d3'), [B(.1,.3,.3), '#e6c04a', [0,2,0]], [B(.8,.16,.5), acero, [0,1.22,0]]], arma:espada(1.1), otra:[[B(.1,.75,.62), '#e6c04a', [-.14,-.3,.08]], [B(.12,.75,.12), '#2f6296', [-.15,-.3,.08]]]}),
    bandido: persona({ropa:'#7b5f35', manga:'#5a4527', extra:[[B(.48,.2,.46), '#a3261d', [0,1.36,.01]], [C(.2,.31,.2,7), '#34342b', [0,1.72,0]], [B(.66,.1,.03), cuero, [0,.95,.21], [0,0,.7]]], arma:espada(.7,'#b7bdb9')}),
    arquero: persona({ropa:'#4d6d3c', manga:'#38502d', extra:[[K(.37,.72,7), '#3f5c33', [0,1.68,-.04]], [B(.06,.06,.02), '#ffd84d', [-.1,1.47,.23]], [B(.06,.06,.02), '#ffd84d', [.1,1.47,.23]], [C(.1,.1,.6,6), cuero, [.12,1.05,-.28], [0,0,.4]]], otra:[[new T.TorusGeometry(.5,.035,4,9,Math.PI), '#9a6a35', [0,-.5,.1], [0,Math.PI/2,Math.PI/2]]]}),
    bruto: persona({ropa:'#c08a62', manga:'#c08a62', piel:'#c08a62', ancho:1.5, extra:[[B(.98,.3,.66), cuero, [0,.72,0]], [B(.14,.95,.68), '#3a281a', [0,.95,0], [0,0,.7]], [B(.46,.22,.46), '#2e2119', [0,1.34,.02]], [B(.5,.1,.46), '#2e2119', [0,1.68,0]]], arma:[[C(.06,.06,1.5,6), '#6b4a2b', [0,-.5,.5], [1.57,0,0]], [B(.42,.42,.6), '#7e8582', [0,-.5,1.25]]]}),
    jefe: persona({ropa:'#3b4143', manga:'#4b5254', piel:'#30363a', pantalon:'#26292b', cinto:'#d9a441', ancho:1.35, extra:[[C(.31,.35,.5,8), '#2c3235', [0,1.5,0]], [B(.1,.07,.05), '#ff4a22', [-.12,1.5,.33]], [B(.1,.07,.05), '#ff4a22', [.12,1.5,.33]], [K(.1,.6,6), '#e8dfc6', [-.4,1.88,0], [0,0,.6]], [K(.1,.6,6), '#e8dfc6', [.4,1.88,0], [0,0,-.6]], [B(1.15,.24,.66), '#23282a', [0,1.24,0]], [K(.12,.35,5), '#d9a441', [-.52,1.44,0]], [K(.12,.35,5), '#d9a441', [.52,1.44,0]], [B(.95,1.15,.08), '#7c1713', [0,.78,-.42], [.2,0,0]]], arma:[[C(.05,.05,1.7,6), '#4b3322', [0,-.5,.55], [1.57,0,0]], [C(.5,.5,.09,8), acero, [0,-.42,1.25], [0,0,1.57]]]})
  };
  const m4 = new T.Matrix4(), base = new T.Matrix4(), art = new T.Matrix4(), eu = new T.Euler(), qu = new T.Quaternion(), v1 = new T.Vector3(), v2 = new T.Vector3(1,1,1);
  const comp = (m,x,y,z,rx,ry,rz,s=1) => m.compose(v1.set(x,y,z), qu.setFromEuler(eu.set(rx,ry,rz,'YXZ')), v2.set(s,s,s));
  const tanda = (geo, n, ma = mat, sombra = true) => { const i = new T.InstancedMesh(geo, ma, n); i.instanceMatrix.setUsage(T.DynamicDrawUsage); i.frustumCulled = false; i.castShadow = sombra; i.count = 0; esc.add(i); return i; };

  function iniciar({suelo, palos, tipo, color}) {
    if (esc) esc.traverse(o => { if (o.isInstancedMesh) o.dispose(); if (o.userData.propio) { o.geometry.dispose(); o.material.map?.dispose(); o.material.dispose(); } });
    esc = new T.Scene(); const fondo = new T.Color(`rgb(${color.map(v => v*.6|0)})`).convertSRGBToLinear(); esc.background = fondo; esc.fog = new T.Fog(fondo, 38, 74);
    esc.add(new T.HemisphereLight('#e9efff', '#7a6a4a', .85)); sol = new T.DirectionalLight('#ffdca0', 1.2); sol.castShadow = calidad > 0; sol.shadow.mapSize.set(1024,1024); const sc = sol.shadow.camera; sc.left = sc.bottom = -17; sc.right = sc.top = 17; sc.near = 5; sc.far = 70; sol.shadow.bias = -.002; sol.shadow.normalBias = .04; esc.add(sol, sol.target);
    const propio = m => { m.userData.propio = 1; esc.add(m); return m; };
    const tx = new T.CanvasTexture(suelo); tx.encoding = T.sRGBEncoding; tx.anisotropy = 4;
    const piso = propio(new T.Mesh(new T.PlaneGeometry(M,M), new T.MeshLambertMaterial({map:tx}))); piso.rotation.x = -Math.PI/2; piso.position.set(M/2,0,M/2); piso.receiveShadow = true;
    const lejos = propio(new T.Mesh(new T.PlaneGeometry(220,220), new T.MeshLambertMaterial({color:new T.Color(`rgb(${color.join()})`).convertSRGBToLinear()}))); lejos.rotation.x = -Math.PI/2; lejos.position.set(M/2,-.03,M/2); lejos.receiveShadow = true;
    // Entorno: árboles o rocas, hierba o trigo, carpas y fogata
    const roca = tipo === 'cantera' || tipo === 'mina', az = (() => { let s = 7; return () => (s = (s*16807)%2147483647)/2147483647; })();
    const L = palos.map(p => { const x = p[0]*U-M/2, z = p[1]*U-M/2, k = Math.max(Math.abs(x),Math.abs(z)) > M*.42 ? 1.13 : 1; return [M/2+x*k, M/2+z*k, p[2]]; }); for (let i = 0; i < 150; i++) { const a = az()*6.283, r = M*.72+az()*20; L.push([M/2+Math.cos(a)*r, M/2+Math.sin(a)*r, 1+az()*.8]); }
    const g1 = roca ? unir([[E(.75), '#8b867a', [0,.45,0], [.3,.5,0]], [E(.45), '#a9a496', [.6,.25,.3], [1,0,.4]], ...(tipo==='mina' ? [[E(.16), '#ff9a4d', [.1,.95,.42]], [E(.13), '#ff9a4d', [-.45,.6,.4]]] : [])]) : unir([[C(.14,.22,1.2,6), '#6b4729', [0,.6,0]], [E(.95), '#3c6b38', [0,1.75,0]], [E(.7), '#548044', [.35,2.4,.1], [.4,1,0]], [E(.5), '#6d9a4e', [-.3,2.75,.15], [1,.4,0]]]);
    const g2 = roca ? unir([[K(.8,1.900,5), '#77736a', [0,.9,0], [0,.4,.08]], [K(.45,1.100,5), '#9b9688', [.65,.5,.2], [0,0,-.2]]]) : unir([[C(.13,.2,.9,6), '#5d3f25', [0,.45,0]], [K(1.05,1.5,7), '#2f5a35', [0,1.45,0]], [K(.8,1.3,7), '#3b6b3c', [0,2.2,0]], [K(.5,1,7), '#4d7f46', [0,2.95,0]]]);
    for (const [g, par] of [[g1,0],[g2,1]]) { const l = L.filter((_,i) => i%2 === par), t = tanda(g, l.length); l.forEach((p,i) => { comp(m4, p[0],0,p[1], 0,az()*6.28,0, p[2]*(.85+az()*.3)); t.setMatrixAt(i,m4); }); t.count = l.length; t.userData.fijo = 1; }
    const trigo = tipo === 'trigal', n = trigo ? 900 : 420, h = tanda(trigo ? unir([[K(.07,.85,4), '#d9ae45', [0,.42,0]], [K(.06,.7,4), '#edc965', [.13,.35,.05], [0,0,-.25]], [K(.06,.65,4), '#c4973a', [-.12,.32,0], [0,0,.25]]]) : unir([[K(.06,.42,4), roca ? '#8a8a5a' : '#5f8a3e', [0,.2,0]], [K(.05,.34,4), roca ? '#9a9668' : '#7aa64c', [.09,.16,0], [0,0,-.35]], [K(.05,.32,4), roca ? '#7d7a50' : '#4f7a36', [-.09,.15,0], [0,0,.35]]]), n, mat, false);
    for (let i = 0; i < n; i++) { let x, z; do { x = az()*M*1.3-M*.15; z = az()*M*1.3-M*.15; } while (Math.hypot(x-M/2,z-M/2) < 8.5); comp(m4, x,0,z, 0,az()*6.28,0, .8+az()*.7); h.setMatrixAt(i,m4); } h.count = n;
    const carpa = tanda(unir([[K(1.7,2.3,5), '#a88a5c', [0,1.15,0]], [K(.62,1.35,3), '#2b2018', [0,.62,1.05], [-.35,Math.PI,0]], [C(.05,.05,.7,5), cuero, [0,2.45,0]], [B(.5,.3,.03), '#a3261d', [.25,2.65,0]]]), 6);
    for (let i = 0; i < 6; i++) { const a = -2.6+i*.42, r = M*.42; comp(m4, M/2+Math.cos(a)*r,0,M/2+Math.sin(a)*r, 0,Math.atan2(-Math.cos(a),-Math.sin(a)),0, 1+i%2*.2); carpa.setMatrixAt(i,m4); } carpa.count = 6;
    const fx = M/2, fz = M*.15, lena = tanda(unir([0,1,2,3].map(i => [C(.09,.09,1.1,5), '#4b3322', [0,.14,0], [1.35,i*.8,0]])), 1); comp(m4,fx,0,fz,0,0,0); lena.setMatrixAt(0,m4); lena.count = 1;
    llama = propio(new T.Mesh(K(.36,1.1,6), new T.MeshBasicMaterial({color:'#ffae3b'}))); llama.position.set(fx,.65,fz); luzFuego = new T.PointLight('#ff9340', 1.3, 13); luzFuego.position.set(fx,1.6,fz); esc.add(luzFuego);
    // Personajes: una tanda por pieza, así 60 figuras son pocas llamadas de dibujo
    P = {}; for (const k in FORMAS) { const f = FORMAS[k], c = k === 'heroe' ? 1 : 46; P[k] = {f, n:0, c, esc:(k === 'heroe' ? 58 : TIPOS[k].alto)*U/2, cuerpo:tanda(f.cuerpo,c), pierna:tanda(f.pierna,c*2), brazoD:tanda(f.brazoD,c), brazoI:tanda(f.brazoI,c)}; for (const p of ['cuerpo','pierna','brazoD','brazoI']) { const i = P[k][p]; for (let j = 0; j < i.instanceMatrix.count; j++) i.setColorAt(j, col.setRGB(1,1,1)); i.instanceColor.setUsage(T.DynamicDrawUsage); } }
    const luz = (c,o,extra) => new T.MeshBasicMaterial({color:c, transparent:true, opacity:o, side:T.DoubleSide, depthWrite:false, ...extra}), plano = g => g.rotateX(-Math.PI/2);
    pools = {
      flecha: tanda(unir([[B(.06,.06,.9), '#7a5430'], [K(.09,.25,5), '#eef2f0', [0,0,.52], [1.57,0,0]], [B(.2,.02,.2), '#f7f4e6', [0,0,-.4]]]), 40), bot: tanda(new T.OctahedronGeometry(.27), 60, new T.MeshLambertMaterial({emissive:'#443a20'})), par: tanda(B(1,1,1), 170, new T.MeshBasicMaterial(), false),
      disco: [], borde: [], onda: [], arco: propio(new T.Mesh(plano(new T.RingGeometry(1.15,2.15,18,1,-.75,1.5)), luz('#ffffff',.85))), giro: propio(new T.Mesh(plano(new T.RingGeometry(1.9,3.25,30,1,0,2.1)), luz('#fff0b8',.8))), giro2: propio(new T.Mesh(plano(new T.RingGeometry(1.5,3.05,30,1,Math.PI,2.1)), luz('#ffd84d',.65))), estela: propio(new T.Mesh(plano(new T.PlaneGeometry(1.1,4.6)), luz('#ffffff',.45)))
    };
    for (let i = 0; i < 6; i++) { pools.disco.push(propio(new T.Mesh(plano(new T.CircleGeometry(1,28)), luz('#ff3a1e',.34)))); pools.borde.push(propio(new T.Mesh(plano(new T.RingGeometry(.93,1,32)), luz('#ff5a36',.95)))); pools.onda.push(propio(new T.Mesh(plano(new T.RingGeometry(.82,1,32)), luz('#ffffff',.9)))); }
    for (let i = 0; i < 60; i++) pools.bot.setColorAt(i, col.setRGB(1,1,1)); for (let i = 0; i < 170; i++) pools.par.setColorAt(i, col.setRGB(1,1,1));
    caidos = []; vistos = new Map();
  }

  /* ----- Animación de una figura ----- */
  function figura(k, o, dt, h, op = {}) {
    const p = P[k]; if (p.n >= p.c) return; const s = p.esc, a = p.f.ancho, i = p.n++;
    const vx = o.x-(o.ax??o.x), vy = o.y-(o.ay??o.y), v = dt > 0 ? Math.hypot(vx,vy)/dt : 0; o.ax = o.x; o.ay = o.y;
    if (op.mira !== undefined) o.quiere = op.mira; else if (v > 25 && !(o.luz > 0)) o.quiere = Math.atan2(vx,vy); else if (h && o !== h && op.enemigo) o.quiere = Math.atan2(h.x-o.x, h.y-o.y);
    o.yaw ??= o.quiere||0; let d = (o.quiere??0)-o.yaw; d = Math.atan2(Math.sin(d),Math.cos(d)); o.yaw += d*Math.min(1,dt*16); o.marcha = (o.marcha||0)*.8+Math.min(1,v/90)*.2; o.paso = (o.paso||0)+Math.min(v,260)*dt*.075;
    if ((o.atq||0) > (o.atqA??9)+.12) o.an = .3; o.atqA = o.atq||0; o.an = Math.max(0,(o.an||0)-dt);
    const w = Math.sin(o.paso)*.85*o.marcha, b = Math.abs(Math.cos(o.paso))*.09*o.marcha, g = o.an > 0 ? 1-o.an/.3 : -1, carga = o.carga > 0 ? 1-o.carga/.62 : -1;
    let der = -.5-w*.5, lado = 0, torso = 0; if (carga >= 0) { der = carga < .88 ? -2.9*Math.min(1,carga*2.2) : -.3; torso = carga < .88 ? -.16 : .4; } else if (g >= 0) { der = g < .3 ? -2.5 : -2.5+2.5*Math.min(1,(g-.3)/.35); lado = (o.lado||1)*Math.sin(g*3.14)*.55; torso = .14; }
    const extra = op.giro||0, cae = op.cae||0; comp(base, o.x*U, b*s-(op.hunde||0), o.y*U, torso*.6-cae, o.yaw+lado+extra, 0, s);
    const pon = (malla,j,x,y,rx,rz=0) => { art.compose(v1.set(x,y,0), qu.setFromEuler(eu.set(rx,0,rz)), v2.set(1,1,1)); m4.multiplyMatrices(base,art); malla.setMatrixAt(j,m4); malla.setColorAt(j,col); };
    const f = o.luz > 0 || op.luz ? 2.6 : 1; col.setRGB(f, op.luz ? 1.1 : f, op.luz ? 1.1 : f);
    pon(p.cuerpo,i,0,0,0); pon(p.pierna,i*2,-.17*a,.58,w); pon(p.pierna,i*2+1,.17*a,.58,-w);
    pon(p.brazoD,i,-.42*a,1.13,extra ? -1.5 : der, extra ? -.5 : 0); pon(p.brazoI,i,.42*a,1.13,k === 'arquero' ? -1.45 : extra ? -1.2 : carga >= 0 ? der : -.45+w*.5, 0);
  }
  const TINTE = {madera:'#b0763c',piedra:'#c9c5b8',hierro:'#ff9a4d',trigo:'#ffd95e',hierbas:'#62d466'};

  function dibujar(g, W, H, dpr, quieto, dtReal) {
    // Si el celular no da abasto, baja resolución y después sombras
    if (dtReal > 0 && dtReal < .2) { medio = medio*.96+dtReal*1000*.04; if (++cuenta > 70 && medio > 27 && calidad > 0) { calidad--; cuenta = 0; medio = 18; if (!calidad) { sol.castShadow = false; } W0 = 0; } }
    const q = calidad > 1 ? Math.min(2,dpr) : Math.min(1.15,dpr); if (W !== W0 || H !== H0 || q !== q0) { W0 = W; H0 = H; q0 = q; ren.setPixelRatio(q); ren.setSize(W,H,false); cam.aspect = W/H; cam.updateProjectionMatrix(); }
    const dt = Math.max(0,Math.min(.06,g.t-ultimo)); ultimo = g.t; const h = g.h, t = g.t;
    const tv = Math.tan(cam.fov*Math.PI/360), dis = Math.max(4.9/(tv*cam.aspect), 8/tv), tem = quieto ? 0 : g.temblor*.022, cx = Math.max(5,Math.min(M-5,h.x*U)), cz = Math.max(5,Math.min(M-4,h.y*U)), an = .93;
    esc.fog.near = dis+7; esc.fog.far = dis+34; cam.position.set(cx+(Math.random()-.5)*tem, Math.sin(an)*dis+(Math.random()-.5)*tem, cz+Math.cos(an)*dis+1.2); cam.lookAt(cx,.4,cz+1.2);
    sol.target.position.set(cx,0,cz); sol.position.set(cx-13,25,cz+9);
    for (const k in P) P[k].n = 0;
    // Los que cayeron en este cuadro siguen un momento en el suelo
    const ya = new Set([...g.en,...g.al]); for (const [o] of vistos) if (!ya.has(o)) { vistos.delete(o); if (o.muerto) caidos.push({o,t:0}); } for (const o of ya) vistos.set(o,1);
    for (const e of g.en) figura(e.tipo,e,dt,h,{enemigo:1, mira:e.carga > 0 ? Math.atan2(e.cx-e.x,e.cy-e.y) : undefined}); for (const a of g.al) figura(a.tipo,a,dt,h);
    caidos = caidos.filter(c => (c.t += dt) < 1.5); for (const {o,t:s} of caidos) { o.luz = o.carga = 0; o.x += (o.ex||0)*dt; o.y += (o.ey||0)*dt; o.ex = (o.ex||0)*.9; o.ey = (o.ey||0)*.9; figura(o.tipo,o,dt,null,{mira:o.yaw, cae:Math.min(1.5,s*5.5), hunde:Math.max(0,s-.8)*1.3-.12}); }
    h.luz = 0; figura('heroe',h,dt,null,{mira:h.giro > 0 || g.fin < 0 ? undefined : h.an > 0 ? Math.atan2(Math.cos(h.dir),Math.sin(h.dir)) : undefined, giro:h.giro > 0 ? t*24 : 0, luz:h.heridaT > .16, cae:g.fin < 0 ? Math.min(1.5,(1.1-g.finT)*4) : 0});
    for (const k in P) { const p = P[k]; for (const [m,n] of [[p.cuerpo,p.n],[p.pierna,p.n*2],[p.brazoD,p.n],[p.brazoI,p.n]]) { m.count = n; m.instanceMatrix.needsUpdate = true; m.instanceColor.needsUpdate = true; } }
    // Proyectiles, botín, chispas y efectos
    const llenar = (m,l,f) => { const n = Math.min(l.length,m.instanceMatrix.count); for (let i = 0; i < n; i++) { f(l[i],i); m.setMatrixAt(i,m4); if (m.instanceColor) m.setColorAt(i,col); } m.count = n; m.instanceMatrix.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true; };
    llenar(pools.flecha,g.fl,f => comp(m4,f.x*U,1,(f.y+16)*U,0,Math.atan2(f.vx,f.vy),0,1.15));
    llenar(pools.bot,g.bot,b => { const s = Math.sin(Math.min(1,b.t/.35)*Math.PI)*1.5; comp(m4,b.x*U,.45+s+Math.sin(t*5+b.x)*.08,b.y*U,0,t*4,0); col.set(TINTE[b.k]).convertSRGBToLinear(); });
    llenar(pools.par,g.par,p => { p.alt = (p.alt??.8)+((p.sube ??= 3+Math.random()*4))*dt; p.sube -= 17*dt; if (p.alt < .06) { p.alt = .06; p.sube = 0; } comp(m4,p.x*U,p.alt,p.y*U,p.x,p.y,0,p.r*U*2.1); col.set(p.c).convertSRGBToLinear(); });
    const cg = g.en.filter(e => e.carga > 0); pools.disco.forEach((d,i) => { const e = cg[i], b = pools.borde[i]; d.visible = b.visible = !!e; if (e) { const r = TIPOS[e.tipo].golpe*U, k = 1-e.carga/.62; d.position.set(e.cx*U,.05,e.cy*U); d.scale.set(r*k,1,r*k); b.position.set(e.cx*U,.07,e.cy*U); b.scale.set(r,1,r); } });
    pools.onda.forEach((m,i) => { const o = g.ondas[i]; m.visible = !!o; if (o) { const k = 1-o.v/.3, r = o.r*U*(.6+k*.8); m.position.set(o.x*U,.1+k*.3,o.y*U); m.scale.set(r,1,r); m.material.opacity = 1-k; } });
    const A = pools.arco; A.visible = h.golpeT > 0 && !(h.giro > 0) && !g.fin; if (A.visible) { const k = 1-h.golpeT/.16; A.position.set(h.x*U,.95,h.y*U); A.rotation.y = -h.dir+(h.lado||1)*(.9-1.8*k); A.material.opacity = .9*(1-k*.7); }
    for (const [m,v] of [[pools.giro,-24],[pools.giro2,-19]]) { m.visible = h.giro > 0; m.position.set(h.x*U,1,h.y*U); m.rotation.y = -v*t; }
    const es = pools.estela; es.visible = h.dash > 0; if (es.visible) { es.position.set((h.x-h.dx*70)*U,.6,(h.y-h.dy*70)*U); es.rotation.y = Math.atan2(h.dx,h.dy); }
    const fu = 1+Math.sin(performance.now()*.017)*.14+Math.sin(performance.now()*.031)*.1; llama.scale.set(fu,fu*1.1,fu); luzFuego.intensity = 1.3*fu;
    ren.render(esc,cam);
    return (x,y,alto) => { v1.set(x*U,alto*U,y*U).project(cam); return [(v1.x+1)*W/2,(1-v1.y)*H/2]; };
  }
  return {iniciar, dibujar, reiniciar:() => { ultimo = 0; cuenta = 0; medio = 16; }};
};
