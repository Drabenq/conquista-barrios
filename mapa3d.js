/* Mapa a pie en 3D. El suelo es el mapa real pintado en 2D (pintarSuelo); encima van árboles, rocas, castillo y campamentos. */
window.Mapa3D = function (lienzo, D) {
  const T = THREE, {unir, B, C, K, E, FORMAS, acero, cuero} = Piezas3D(), {azar, clima, partes, centroHex, HX} = D;
  const ren = new T.WebGLRenderer({canvas:lienzo, antialias:true, powerPreference:'high-performance'}); ren.outputEncoding = T.sRGBEncoding; ren.shadowMap.enabled = true; ren.shadowMap.type = T.PCFSoftShadowMap;
  const cam = new T.PerspectiveCamera(42,1,2,600), esc = new T.Scene(), mat = new T.MeshLambertMaterial({vertexColors:true}), lin = c => new T.Color(c).convertSRGBToLinear();
  const cielo = lin('#b9c79a'); esc.background = cielo; esc.fog = new T.Fog(cielo,90,170);
  esc.add(new T.HemisphereLight('#eef3ff','#8a7c58',.62)); const sol = new T.DirectionalLight('#ffdfae',.74); sol.castShadow = true; sol.shadow.mapSize.set(1536,1536); sol.shadow.bias = -.0015; sol.shadow.normalBias = .12; esc.add(sol,sol.target);
  const base = new T.Mesh(new T.PlaneGeometry(900,900).rotateX(-Math.PI/2), new T.MeshLambertMaterial({color:lin('#17382f')})); base.position.y = -.12; esc.add(base);
  const m4 = new T.Matrix4(), mb = new T.Matrix4(), ma = new T.Matrix4(), eu = new T.Euler(), qu = new T.Quaternion(), v1 = new T.Vector3(), v2 = new T.Vector3(), rayo = new T.Raycaster(), piso = new T.Plane(new T.Vector3(0,1,0),0);
  const comp = (m,x,y,z,rx,ry,rz,s=1) => m.compose(v1.set(x,y,z),qu.setFromEuler(eu.set(rx,ry,rz,'YXZ')),v2.set(s,s,s));
  const tanda = (geo,n,sombra=true) => { const i = new T.InstancedMesh(geo,mat,n); i.frustumCulled = false; i.castShadow = sombra; i.count = 0; esc.add(i); return i; };
  const poner = (t,...a) => { if (t.count >= t.instanceMatrix.count) return; comp(m4,...a); t.setMatrixAt(t.count++,m4); };

  /* ----- Modelos (medidas en metros) ----- */
  const tronco = '#6b4729', M = {
    roble: tanda(unir([[C(.38,.6,4,7),tronco,[0,2,0]],[C(.16,.2,2,5),tronco,[.9,3.8,0],[0,0,-.8]],[E(2.7),'#3b6a37',[0,6,0]],[E(2.1),'#4b7a40',[1.3,7.4,.5],[.5,1,0]],[E(1.7),'#5f8f49',[-1.1,8,.6],[1,.4,0]],[E(1.2),'#73a354',[.1,9.1,.4],[.2,.9,.3]]]),420),
    pino: tanda(unir([[C(.3,.5,3,6),'#5d3f25',[0,1.5,0]],[K(2.7,3.8,8),'#2c5733',[0,4.3,0]],[K(2.15,3.4,8),'#356539',[0,6.3,0],[0,.4,0]],[K(1.6,3,8),'#437541',[0,8.2,0],[0,.8,0]],[K(1,2.4,8),'#53874b',[0,10,0]]]),420),
    tocon: tanda(unir([[C(.55,.7,.8,8),tronco,[0,.4,0]],[C(.5,.5,.06,8),'#d8ae74',[0,.82,0]]]),200),
    roca: tanda(unir([[E(1.5),'#8d887c',[0,.8,0],[.3,.5,0]],[E(1),'#aaa597',[1.2,.5,.5],[1,0,.4]],[E(.7),'#79756a',[-1.1,.35,.6],[.6,1,0]]]),260),
    veta: tanda(unir([[E(1.6),'#665750',[0,.9,0],[.2,.8,0]],[E(1),'#7d6b62',[-1.1,.5,.5],[1,.3,0]],...[[.5,1.6,1],[-.4,1.2,1.2],[1.1,.8,.7],[-1.2,.9,1.1],[.1,2.2,.3]].map(p=>[E(.3),'#ff9a4d',p])]),160),
    resto: tanda(unir([[E(.5),'#8d887c',[0,.2,0]],[E(.35),'#a39e90',[.8,.12,.3]],[E(.3),'#79756a',[-.6,.1,.4]]]),200),
    gavilla: tanda(unir([[C(.75,.32,1.1,8),'#e8c358',[0,1.5,0]],[C(.32,.62,1,8),'#d2a53f',[0,.5,0]],[C(.38,.38,.2,8),'#a8552c',[0,1,0]]]),260),
    flores: tanda(unir([[E(.6),'#3f7440',[0,.35,0]],[E(.45),'#4f8a48',[.55,.25,.2]],[E(.42),'#4f8a48',[-.5,.25,.25]],...[[0,1,.1],[.5,.7,.35],[-.5,.68,.4],[.2,.75,.55],[-.2,.85,-.3]].map(p=>[E(.17),'#e9defc',p])]),260),
    pasto: tanda(unir([[K(.14,.95,4),'#64893f',[0,.45,0]],[K(.12,.8,4),'#7ea34c',[.22,.36,0],[0,0,-.35]],[K(.12,.75,4),'#55793a',[-.22,.34,.05],[0,0,.35]]]),1500,false),
    espiga: tanda(unir([-.55,0,.55].map((x,i)=>[K(.17,1.7,4),['#d3a63f','#e9c662','#c4963a'][i],[x,.8,(i%2)*.3],[0,0,x*-.12]])),2600,false),
    estandarte: tanda(unir([[C(.13,.16,8,6),'#4b3322',[0,4,0]],[B(3,1.9,.1),'#b52f27',[1.6,6.8,0]],[B(3,.35,.12),'#f7f4e6',[1.6,6.8,.02]],[E(.28),'#d9a441',[0,8.1,0]]]),30),
    carpa: tanda(unir([[K(3.1,4.2,6),'#a98b5d',[0,2.1,0]],[K(1.05,2.6,3),'#2b2018',[0,1.25,1.95],[-.42,Math.PI,0]],[C(.08,.08,1.2,5),cuero,[0,4.5,0]],[B(.9,.55,.05),'#241a13',[.45,4.85,0]]]),90),
    fogata: tanda(unir([...[0,1,2,3].map(i=>[C(.15,.15,1.8,5),'#4b3322',[0,.25,0],[1.35,i*.8,0]]),[K(.5,1.5,6),'#ff9a35',[0,.95,0]],[K(.28,.9,6),'#ffe07a',[0,.8,.12]]]),30,false)
  };
  const muro = '#d9d4c1', muro2 = '#c3bda8', torre = (x,z,h,r) => [[C(r,r*1.12,h,10),muro,[x,h/2,z]],[C(r*1.18,r*1.05,1,10),muro2,[x,h+.3,z]],[K(r*1.3,r*1.9,10),'#a5332a',[x,h+.8+r*.95,z]],[B(.5,1.1,.2),'#3b2a20',[x,h*.68,z+r]]], almena = (x0,x1,z,h) => { const l=[]; for(let x=x0;x<=x1;x+=1.5) l.push([B(.8,.8,1.3),muro2,[x,h+.4,z]]); return l; }, almenaZ = (x,z0,z1,h) => { const l=[]; for(let z=z0;z<=z1;z+=1.5) l.push([B(1.3,.8,.8),muro2,[x,h+.4,z]]); return l; };
  const castillo = new T.Mesh(unir([...torre(-11,-9,9,2.2),...torre(11,-9,9,2.2),...torre(-11,10,7,2),...torre(11,10,7,2),[B(20,5,1.2),muro,[0,2.5,-9]],...almena(-8.2,8.2,-9,5),[B(1.2,5,18),muro,[-11,2.5,.5]],[B(1.2,5,18),muro,[11,2.5,.5]],...almenaZ(-11,-6,7.6,5),...almenaZ(11,-6,7.6,5),[B(6.6,4,1.2),muro,[-6.2,2,10]],[B(6.6,4,1.2),muro,[6.2,2,10]],...almena(-8.4,-4,10,4),...almena(4,8.4,10,4),[B(1.6,6,2),muro2,[-3.2,3,10]],[B(1.6,6,2),muro2,[3.2,3,10]],[B(8,1.4,2),muro2,[0,6,10]],
    [B(10,8,6),muro,[0,4,-5]],...almena(-4.4,4.6,-2.2,8),[B(6,3.5,4),muro2,[0,9.5,-5.5]],[K(4.4,3.6,4),'#a5332a',[0,13,-5.5],[0,Math.PI/4,0]],[C(.12,.12,4,5),'#4b3322',[0,16,-5.5]],[B(2.8,1.6,.1),'#b52f27',[1.5,17,-5.5]],[B(2.2,3.4,.3),'#3b2a20',[0,1.7,-1.95]],[B(.9,1.6,.3),'#3b2a20',[-3,5.2,-1.95]],[B(.9,1.6,.3),'#3b2a20',[3,5.2,-1.95]],[B(21,.12,18),'#b59a6a',[0,.06,.5]]]),mat); castillo.castShadow = castillo.receiveShadow = true; castillo.visible = false; esc.add(castillo);

  /* ----- Figuras animadas ----- */
  const P = {}, gente = [['heroe',1,1.72],['guardia',40,1.5],['bandido',60,1.5]]; for (const [k,n] of gente) { const f = FORMAS[k]; P[k] = {n:0,c:n,a:f.ancho,cuerpo:tanda(f.cuerpo,n),pierna:tanda(f.pierna,n*2),brazoD:tanda(f.brazoD,n),brazoI:tanda(f.brazoI,n)}; }
  function figura(k,x,z,yaw,paso,marcha,brazo,s) {
    const p = P[k]; if (p.n >= p.c) return; const i = p.n++, w = Math.sin(paso)*.85*marcha; comp(mb,x,Math.abs(Math.cos(paso))*.1*marcha*s,z,0,yaw,0,s);
    const pon = (t,j,X,Y,rx) => { comp(ma,X,Y,0,rx,0,0); t.setMatrixAt(j,m4.multiplyMatrices(mb,ma)); };
    pon(p.cuerpo,i,0,0,0); pon(p.pierna,i*2,-.17*p.a,.58,w); pon(p.pierna,i*2+1,.17*p.a,.58,-w); pon(p.brazoD,i,-.42*p.a,1.13,brazo ?? -.35-w*.6); pon(p.brazoI,i,.42*p.a,1.13,-.35+w*.6);
  }

  /* ----- Suelo por teselas ----- */
  const teselas = new Map(), cola = []; let O = null, cerca = [], plantas = null, cambio = true, zoom = 1, W0 = 0, H0 = 0, q0 = 0, calidad = 2, medio = 16, cuenta = 0, bajo0 = 0, dMin = 0;
  const ax = x => x-O[0], az = y => O[1]-y;
  function suelo(x0,x1,z0,z1) {
    const a = D.tesela3(O[0]+x0,O[1]-z0), b = D.tesela3(O[0]+x1,O[1]-z1), usa = new Set(); cola.length = 0;
    for (let i = Math.floor(a[0]); i <= b[0]; i++) for (let j = Math.floor(a[1]); j <= b[1]; j++) { const k = i+','+j; usa.add(k); const t = teselas.get(k); if (!t || t.viejo) { const c = D.esquina3(i+.5,j+.5); cola.push([Math.hypot(ax(c[0])-cx,az(c[1])-cz)+(t ? 60 : 0),i,j,k]); } }
    for (const [k,t] of teselas) if (!usa.has(k) && teselas.size > 44) { esc.remove(t.m); t.m.geometry.dispose(); t.m.material.map.dispose(); t.m.material.dispose(); teselas.delete(k); }
    cola.sort((p,q) => p[0]-q[0]); const n = teselas.size < 6 ? 3 : 1; for (const [,i,j,k] of cola.slice(0,n)) {
      let t = teselas.get(k); if (!t) { const c = document.createElement('canvas'), p = D.esquina3(i,j), q = D.esquina3(i+1,j+1), w = q[0]-p[0], h = p[1]-q[1], tx = new T.CanvasTexture(c); tx.encoding = T.sRGBEncoding; tx.anisotropy = 4; const m = new T.Mesh(new T.PlaneGeometry(w+.03,h+.03).rotateX(-Math.PI/2),new T.MeshLambertMaterial({map:tx})); m.position.set(ax(p[0]+w/2),0,az(p[1]-h/2)); m.receiveShadow = true; m.userData = {i,j}; t = {m,c,tx}; D.pintarSuelo(c,i,j); esc.add(m); teselas.set(k,t); } else { D.pintarSuelo(t.c,i,j); }
      t.viejo = false; t.tx.needsUpdate = true;
    }
  }

  /* ----- Todo lo que está parado sobre el suelo, alrededor del personaje ----- */
  let cx = 0, cz = 0; const bordes = new T.Mesh(new T.BufferGeometry(),new T.MeshBasicMaterial({vertexColors:true,transparent:true,opacity:.85})); bordes.frustumCulled = false; esc.add(bordes); let campos = [], etiquetas = [];
  function poblar(X,Y,alcance) {
    const S = D.partida(), w = D.mundo(); for (const k in M) M[k].count = 0; campos = []; etiquetas = []; plantas = [X,Y,alcance];
    for (const o of w.planta.caja(X-alcance,Y-alcance,X+alcance,Y+alcance)) { if (!o.rec || Math.hypot(o.x-X,o.y-Y) > alcance || !D.libre(D.aLL(o.x,o.y))) continue;
      const x = ax(o.x), z = az(o.y), g = o.z*6.28, v = D.agotado(o), s = .8+o.z*.45; if (S.castillo) { const c = D.aM(S.castillo.p); if (Math.abs(o.x-c[0]) < 15 && Math.abs(o.y-c[1]) < 15) continue; }
      const hum = clima(o.x,o.y).hum; if (o.rec === 'madera') poner(v ? M.tocon : (o.z*7%1 < (hum > .6 ? .65 : .2) ? M.pino : M.roble),x,0,z,0,g,0,s); else if (o.rec === 'piedra') poner(v ? M.resto : M.roca,x,0,z,0,g,0,s); else if (o.rec === 'hierro') poner(v ? M.resto : M.veta,x,0,z,0,g,0,s); else if (!v) poner(o.rec === 'trigo' ? M.gavilla : M.flores,x,0,z,0,g,0,s*(o.rec === 'trigo' ? .95 : 1)); }
    const cc = S.castillo ? D.aM(S.castillo.p) : [0,0], castX = ax(cc[0]), castZ = az(cc[1]), g = 2.2, rp = Math.min(alcance,62), n = Math.ceil(rp/g), i0 = Math.round(X/g), j0 = Math.round(Y/g); // pasto y trigo
    for (let i = -n; i <= n; i++) for (let j = -n; j <= n; j++) { const a = i0+i, b = j0+j, h = azar(a,b,120); if (h > .72) continue; const x = (a+azar(a,b,121))*g, y = (b+azar(a,b,122))*g; if (Math.hypot(x-X,y-Y) > rp) continue;
      const c = clima(x,y), tr = c.hum < .36 && c.roca < .64; if (!tr && h > (c.roca > .67 ? .07 : .3)) continue; let ok = !(S.castillo && Math.hypot(ax(x)-castX,az(y)-castZ) < 19); if (ok) for (const s of w.seg.en(x,y)) { const dx = s.bx-s.ax, dy = s.by-s.ay, l = dx*dx+dy*dy, t = l ? Math.max(0,Math.min(1,((x-s.ax)*dx+(y-s.ay)*dy)/l)) : 0; if (Math.hypot(x-s.ax-t*dx,y-s.ay-t*dy) < s.w/2+1) { ok = false; break; } } if (!ok || w.enPlaza(x,y) && h > .1 || !D.libre(D.aLL(x,y))) continue;
      poner(tr ? M.espiga : M.pasto,ax(x),0,az(y),0,h*40,0,.75+azar(a,b,123)*.5); }
    // Zonas: bordes, estandartes y campamentos
    const pos = [], cl = [], rojo = lin('#d0342a'), negro = lin('#241a13'), claro = lin('#fff8dc'), cid = S.castillo && D.zonaDe(S.castillo.p);
    for (const id of D.conocidas()) { const [u,v] = centroHex(...partes(id)); if (Math.hypot(u-X,v-Y) > alcance+150) continue; const mia = D.mia(id), f = mia ? 0 : D.bandidos(id), co = mia ? rojo : f ? negro : claro, gr = mia ? .8 : f ? .5 : .22, e = [];
      for (let k = 0; k < 6; k++) { const t = Math.PI/3*k+Math.PI/6; e.push([ax(u)+Math.cos(t)*(HX-1.2),az(v)-Math.sin(t)*(HX-1.2),ax(u)+Math.cos(t)*(HX-1.2-gr*1.6),az(v)-Math.sin(t)*(HX-1.2-gr*1.6)]); }
      for (let k = 0; k < 6; k++) { const a = e[k], b = e[(k+1)%6]; for (const [p,q] of [[a[0],a[1]],[b[0],b[1]],[b[2],b[3]],[a[0],a[1]],[b[2],b[3]],[a[2],a[3]]]) { pos.push(p,.09,q); cl.push(co.r,co.g,co.b); } }
      if (Math.hypot(u-X,v-Y) > alcance+15 || id === cid) continue; const g0 = S.zonas?.[id]?.g||0;
      if (mia) { poner(M.estandarte,ax(u),0,az(v),0,0,0); etiquetas.push({x:ax(u),z:az(v),y:10,t:g0 ? g0+(g0 > 1 ? ' guardias' : ' guardia') : 'Sin guardias',c:''}); campos.push({x:ax(u),z:az(v),n:Math.min(4,g0),k:'guardia',r:8}); }
      else if (f) { for (let k = 0; k < Math.min(5,2+Math.floor(f/5)); k++) { const t = k*1.35-2.7; poner(M.carpa,ax(u)+Math.cos(t)*9,0,az(v)+Math.sin(t)*7.5,0,Math.atan2(-Math.cos(t),-Math.sin(t)),0,.9+k%2*.2); } poner(M.fogata,ax(u),0,az(v),0,0,0); etiquetas.push({x:ax(u),z:az(v),y:8,t:'Bandidos: fuerza '+f,c:'malo'}); campos.push({x:ax(u),z:az(v),n:Math.min(8,2+Math.floor(f/2)),k:'bandido',r:4.5}); } }
    const bg = new T.BufferGeometry(); bg.setAttribute('position',new T.Float32BufferAttribute(pos,3)); bg.setAttribute('color',new T.Float32BufferAttribute(cl,3)); bordes.geometry.dispose(); bordes.geometry = bg; bordes.material.side = T.DoubleSide;
    castillo.visible = !!S.castillo; if (S.castillo) { const c = D.aM(S.castillo.p); castillo.position.set(ax(c[0]),0,az(c[1])); if (Math.hypot(c[0]-X,c[1]-Y) < alcance+30) { etiquetas.push({x:ax(c[0]),z:az(c[1])-5,y:20,t:'Tu castillo',c:'hito'}); campos.push({x:ax(c[0]),z:az(c[1])+.5,n:Math.min(8,S.zonas?.[cid]?.g||0),k:'guardia',r:17}); } }
    for (const c of w.carteles) if (c.hito && Math.hypot(c.x-X,c.y-Y) < alcance && D.libre(D.aLL(c.x,c.y)) && !(castillo.visible && Math.hypot(ax(c.x)-castillo.position.x,az(c.y)-castillo.position.z) < 30)) etiquetas.push({x:ax(c.x),z:az(c.y),y:4,t:c.t,c:'hito'});
    for (const k in M) M[k].instanceMatrix.needsUpdate = true; D.rotulos.querySelectorAll('span:not(.sube)').forEach(e => e.remove()); for (const e of etiquetas) { e.el = document.createElement('span'); e.el.className = e.c; e.el.textContent = e.t; D.rotulos.append(e.el); } cambio = false;
  }
  const camino = new T.InstancedMesh(new T.CircleGeometry(.42,10).rotateX(-Math.PI/2),new T.MeshBasicMaterial({color:lin('#d0342a')}),90); camino.frustumCulled = false; esc.add(camino); const meta = new T.Mesh(new T.RingGeometry(1.1,1.6,24).rotateX(-Math.PI/2),new T.MeshBasicMaterial({color:lin('#d0342a'),side:T.DoubleSide})); esc.add(meta);
  const flotan = []; const h = {x:0,z:0,yaw:0,quiere:0,paso:0,marcha:0};
  const aPantalla = (x,y,z) => { v1.set(x,y,z).project(cam); return [(v1.x+1)*W0/2,(1-v1.y)*H0/2,v1.z]; };
  const enSuelo = (sx,sy) => { rayo.setFromCamera({x:sx/W0*2-1,y:1-sy/H0*2},cam); return rayo.ray.intersectPlane(piso,new T.Vector3()); };

  function cuadro({pos,ruta,junta,dt,t,W,H,bajo,dpr}) {
    if (dt < .09 && ++cuenta > 90 && calidad > 0) { medio = medio*.96+dt*40; if (medio > 40) { calidad--; cuenta = 0; medio = 16; if (!calidad) { sol.castShadow = false; } W0 = 0; } }
    const q = calidad > 1 ? Math.min(2,dpr) : Math.min(1.1,dpr); if (W !== W0 || H !== H0 || q !== q0 || bajo !== bajo0) { W0 = W; H0 = H; q0 = q; bajo0 = bajo; ren.setPixelRatio(q); ren.setSize(W,H,false); cam.aspect = W/H; cam.setViewOffset(W,H,0,bajo/2,W,H); cam.updateProjectionMatrix(); }
    const [X,Y] = D.aM(pos); if (!O || Math.hypot(X-O[0],Y-O[1]) > 2500) { for (const [,e] of teselas) { esc.remove(e.m); e.m.geometry.dispose(); e.m.material.map.dispose(); e.m.material.dispose(); } teselas.clear(); O = [Math.round(X),Math.round(Y)]; h.x = ax(X); h.z = az(Y); cambio = true; }
    const x = ax(X), z = az(Y), dx = x-h.x, dz = z-h.z, v = dt > 0 ? Math.hypot(dx,dz)/dt : 0; if (Math.hypot(dx,dz) > 60) cx = NaN; h.x = x; h.z = z;
    if (v > 1) h.quiere = Math.atan2(dx,dz); else if (junta) h.quiere = Math.atan2(ax(junta.x)-x,az(junta.y)-z); let d = h.quiere-h.yaw; d = Math.atan2(Math.sin(d),Math.cos(d)); h.yaw += d*Math.min(1,dt*13); h.marcha += (Math.min(1,v/6)-h.marcha)*Math.min(1,dt*12); h.paso += Math.min(v,26)*dt*.72;
    if (!(cx === cx)) { cx = x; cz = z; } cx += (x-cx)*Math.min(1,dt*9); cz += (z-cz)*Math.min(1,dt*9);
    const tv = Math.tan(cam.fov*Math.PI/360), dis = Math.max(14.5/(tv*cam.aspect),23/tv)*zoom, an = .9; cam.position.set(cx,Math.sin(an)*dis,cz+Math.cos(an)*dis); cam.lookAt(cx,1,cz); cam.updateMatrixWorld();
    esc.fog.near = dis*1.25; esc.fog.far = dis*2.5; const r = Math.min(62,dis*.62); const sc = sol.shadow.camera; if (sc.right !== r) { sc.left = sc.bottom = -r; sc.right = sc.top = r; sc.near = 10; sc.far = 260; sc.updateProjectionMatrix(); } const px = Math.round(cx/2)*2, pz = Math.round(cz/2)*2-r*.2; sol.target.position.set(px,0,pz); sol.position.set(px-58,105,pz+38);
    // Qué parte del suelo se ve
    let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; for (const [a,b] of [[0,0],[W,0],[0,H-bajo],[W,H-bajo]]) { const p = enSuelo(a,b) || {x:cx,z:cz-dis*2}; const pzz = Math.max(p.z,cz-dis*1.7); x0 = Math.min(x0,p.x); x1 = Math.max(x1,p.x); z0 = Math.min(z0,pzz); z1 = Math.max(z1,p.z); }
    suelo(x0-4,x1+4,z0-4,z1+4); const alc = Math.min(150,Math.hypot(Math.max(x1-cx,cx-x0),cz-z0)+12); if (cambio || !plantas || Math.hypot(X-plantas[0],Y-plantas[1]) > 9 || Math.abs(alc-plantas[2]) > 12) poblar(X,Y,alc);
    for (const k in P) P[k].n = 0; figura('heroe',x,z,h.yaw,h.paso,h.marcha,junta ? -1.5+Math.sin(t*14)*1 : undefined,1.72);
    for (const c of campos) for (let i = 0; i < c.n; i++) { const guardia = c.k === 'guardia', a = i/c.n*6.283+(guardia ? t*.16 : Math.sin(t*.3+i*2)*.12), rr = c.r*(guardia ? 1 : .8+azar(i,c.n,9)*.7), gx = c.x+Math.cos(a)*rr, gz = c.z+Math.sin(a)*rr; figura(c.k,gx,gz,guardia ? -a : Math.atan2(c.x-gx,c.z-gz),t*5+i*2,guardia ? .5 : .06,undefined,1.5); }
    for (const k in P) { const p = P[k]; for (const [m,n] of [[p.cuerpo,p.n],[p.pierna,p.n*2],[p.brazoD,p.n],[p.brazoI,p.n]]) { m.count = n; m.instanceMatrix.needsUpdate = true; } }
    let n = 0; if (ruta.length) { let a = [x,z], resto = 2.5; for (const p of ruta) { const m = D.aM(p), b = [ax(m[0]),az(m[1])], l = Math.hypot(b[0]-a[0],b[1]-a[1]); for (let s = resto; s < l && n < 90; s += 2.5) { comp(m4,a[0]+(b[0]-a[0])*s/l,.14,a[1]+(b[1]-a[1])*s/l,0,0,0); camino.setMatrixAt(n++,m4); resto = s+2.5-l; } if (l < resto) resto -= l; a = b; if (n >= 90) break; } const m = D.aM(ruta.at(-1)); meta.position.set(ax(m[0]),.15,az(m[1])); meta.scale.setScalar(1+Math.sin(t*6)*.12); } camino.count = n; camino.instanceMatrix.needsUpdate = true; meta.visible = ruta.length > 0;
    ren.render(esc,cam);
    for (const e of etiquetas) { const [a,b,c] = aPantalla(e.x,e.y,e.z), ve = c < 1 && a > -90 && a < W+90 && b > -30 && b < H-bajo; e.el.style.display = ve ? '' : 'none'; if (ve) e.el.style.transform = `translate(${a.toFixed(1)}px,${b.toFixed(1)}px) translate(-50%,-50%)`; }
    for (let i = flotan.length-1; i >= 0; i--) { const f = flotan[i]; f.t += dt; if (f.t > .95) { f.el.remove(); flotan.splice(i,1); continue; } const [a,b] = aPantalla(ax(f.x),4+f.t*5,az(f.y)); f.el.style.transform = `translate(${a}px,${b}px) translate(-50%,-50%)`; f.el.style.opacity = 1-f.t*.8; }
  }
  return { cuadro, sucio:() => { cambio = true; }, renovar:() => { cambio = true; for (const [,t] of teselas) t.viejo = true; }, acercar:k => { zoom = k ? Math.max(.5,Math.min(1.7,zoom*k)) : 1; },
    tocar:(sx,sy) => { const p = enSuelo(sx,sy); return p && O ? [p.x+O[0],O[1]-p.z] : null; }, flota:(t,x,y) => { const el = document.createElement('span'); el.className = 'sube'; el.textContent = t; D.rotulos.append(el); flotan.push({el,x,y,t:0}); } };
};
