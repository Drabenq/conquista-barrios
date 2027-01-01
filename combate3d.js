/* Dibujo 3D del combate con Three.js. Las reglas están en index.html (pasoPelea); acá solo se muestra el estado. */
window.Combate3D = function (lienzo, {TIPOS, LADO, calidad:nivel, fija, bajo}) {
  const T = THREE, U = 1/30, M = LADO*U;                     // 30 px del motor = 1 unidad
  const PZ = Piezas3D(), LU = PZ.L.nuevas();
  const ren = new T.WebGLRenderer({canvas:lienzo, antialias:true, powerPreference:'high-performance'});
  ren.outputEncoding = T.sRGBEncoding; ren.shadowMap.enabled = true; ren.shadowMap.type = T.PCFShadowMap; ren.toneMapping = T.ACESFilmicToneMapping; ren.toneMappingExposure = 1.05;
  const cam = new T.PerspectiveCamera(42, 1, 1, 160), mat = PZ.L.objeto(LU), matHoja = PZ.L.objeto(LU,{hoja:true,viento:.03}), matYuyo = PZ.L.objeto(LU,{hoja:true,viento:.2});
  let esc, sol, P = {}, luzFuego, llama, pools, caidos, vistos, W0 = 0, H0 = 0, q0 = 0, calidad = Math.min(2,nivel?.() ?? 2), medio = 14, cuenta = 0, ultimo = 0;

  const {L:LZ, vestir, unir, B, C, K, E, FORMAS, acero, cuero} = PZ, col = new T.Color();
  const m4 = new T.Matrix4(), base = new T.Matrix4(), art = new T.Matrix4(), eu = new T.Euler(), qu = new T.Quaternion(), v1 = new T.Vector3(), v2 = new T.Vector3(1,1,1);
  const comp = (m,x,y,z,rx,ry,rz,s=1) => m.compose(v1.set(x,y,z), qu.setFromEuler(eu.set(rx,ry,rz,'YXZ')), v2.set(s,s,s));
  const tanda = (geo, n, ma = mat, sombra = true) => { const i = new T.InstancedMesh(geo, ma, n); i.instanceMatrix.setUsage(T.DynamicDrawUsage); i.frustumCulled = false; i.castShadow = sombra; i.receiveShadow = sombra && calidad > 1; i.count = 0; if (ma === matYuyo) i.instanceColor = new T.InstancedBufferAttribute(new Float32Array(n*3).fill(1),3); esc.add(i); return i; };

  let sala = null, movil = null, luces = [];
  /* ----- Interior de una guarida: paredes, columnas y lo que se mueve ----- */
  function interior(Z, propio) {
    const {tema, lim:L, pil, cosas} = Z, x0 = L.x0*U, x1 = L.x1*U, z0 = L.y0*U, z1 = L.y1*U, cx = M/2, R = (() => { let s = 11+Z.v*37+Math.round(L.x0); return () => (s = (s*16807)%2147483647)/2147483647; })();
    const t1 = (g,l,ma,so) => { const i = tanda(g,Math.max(1,l.length),ma,so); l.forEach((p,j) => { comp(m4,p[0],p[1],p[2],p[4]||0,p[3]||0,p[5]||0,p[6]||1); i.setMatrixAt(j,m4); }); i.count = l.length; return i; };
    const borde = []; for (let x = x0-1; x <= x1+1.01; x += 1.9) borde.push([x,z0-.75,0]); for (let z = z0+.6; z <= z1+.6; z += 1.9) borde.push([x0-.95,z,1],[x1+.95,z,1]); const frente = []; for (let x = x0-1; x <= x1+1.01; x += 1.9) frente.push([x,z1+1,0]);
    if (tema === 'cripta') {
      const muro = unir([[B(1.88,2.9,1), '#77736b', [0,1.45,0]], [B(1.8,.9,1.06), '#8a867c', [0,.55,0]], [B(1.8,.06,1.08), '#4c4944', [0,1.05,0]], [B(1.8,.06,1.08), '#4c4944', [0,2,0]], [B(2,.3,1.25), '#9a958a', [0,2.98,0]]]);
      t1(muro,borde.map(([x,z,l]) => [x,0,z,l ? Math.PI/2 : 0])); t1(unir([[B(1.88,.45,.9), '#6d6961', [0,.2,0]]]),frente.map(([x,z]) => [x,0,z]));
      t1(unir([[C(.62,.7,.35,8), '#9a958a', [0,.17,0]], [C(.46,.52,2.7,8), '#8a867c', [0,1.6,0]], [B(1.3,.3,1.3), '#9a958a', [0,3,0]]]),pil.map(p => [p.x*U,0,p.y*U]));
      const S_ = []; for (let i = 0; i < 4; i++) S_.push([i%2 ? x1-1 : x0+1,0,z0+2.4+i*1.9+R(),Math.PI/2]); t1(unir([[B(1.9,.7,.95), '#8f8a80', [0,.35,0]], [B(2.05,.18,1.1), '#a7a297', [0,.78,0]], [B(1.2,.06,.3), '#6d6961', [0,.9,0]]]),S_);
    } else {
      const mina = tema === 'mina', a = mina ? ['#6a5848','#7d6a57','#57483b'] : ['#5b6056','#6d7266','#494e46'], roca = unir([[E(1.35), a[0], [0,.7,0], [.3,.4,0]], [E(1.05), a[1], [.55,1.7,-.1], [1,.2,.5]], [E(.85), a[2], [-.6,2,-.2], [.5,1,0]], [E(.6), a[1], [-.75,.35,.45], [1,1,0]]]);
      t1(roca,borde.map(([x,z]) => [x,-.1,z-.15,R()*6.28,0,0,.95+R()*.3])); t1(unir([[E(.6), a[0], [0,.1,0], [.3,.6,0]], [E(.42), a[1], [.6,.1,.1]]]),frente.map(([x,z]) => [x,0,z,R()*6]));
      if (mina) { const post = []; for (let x = x0+2; x < x1-1; x += 4.4) post.push([x,0,z0+.35]); t1(unir([[B(.36,3.1,.36), '#8a5c30', [-1.5,1.55,0]], [B(.36,3.1,.36), '#8a5c30', [1.5,1.55,0]], [B(3.7,.38,.42), '#9a6a38', [0,3.05,0]]]),post); t1(unir([[B(.5,2.9,.5), '#8a5c30', [0,1.45,0]], [B(1.7,.35,.5), '#9a6a38', [0,2.9,0]], [B(1.15,.75,1.15), '#7a4f2a', [.2,.37,.25]], [B(1.2,.09,1.2), '#5a3a1e', [.2,.7,.25]]]),pil.map(p => [p.x*U,0,p.y*U,R()*1.5]));
        const v = []; for (let i = 0; i < 9; i++) v.push([i%2 ? x1-.1 : x0+.1,.5+R(),z0+1+R()*(z1-z0-2),R()*6]); t1(unir([[K(.16,.6,5), '#ffb14d', [0,.3,0]], [K(.12,.45,5), '#ff8a2b', [.18,.2,.05], [0,0,-.6]], [K(.11,.4,5), '#ffd08a', [-.16,.2,0], [0,0,.6]]]),v,new T.MeshBasicMaterial({vertexColors:true})); }
      else { t1(unir([[K(.95,3.3,7), '#646a5e', [0,1.65,0]], [K(.5,1.7,6), '#777d70', [.65,.85,.2]], [K(.4,1.2,6), '#565b51', [-.6,.6,.3]]]),pil.map(p => [p.x*U,0,p.y*U,R()*6]));
        const h = []; for (let i = 0; i < 16; i++) h.push([i%2 ? x1-.4-R() : x0+.4+R(),0,z0+.8+R()*(z1-z0-1.5),R()*6,0,0,.7+R()*.8]); t1(unir([[C(.07,.1,.42,6), '#d7e8d8', [0,.2,0]], [E(.26,1), '#58e0b8', [0,.46,0]], [C(.05,.07,.26,6), '#d7e8d8', [.3,.13,.1]], [E(.17,1), '#58e0b8', [.3,.3,.1]]]),h,new T.MeshBasicMaterial({vertexColors:true})); }
    }
    // Antorchas contra la pared del fondo
    const an = [x0+1.6,x1-1.6]; t1(unir([[C(.07,.05,.9,5), '#5a3a1e', [0,1.55,.3], [.35,0,0]]]),an.map(x => [x,0,z0+.1])); const fu = t1(unir([[K(.2,.62,6), '#ffae3b', [0,2.25,.48]], [K(.11,.36,6), '#ffe9a0', [0,2.16,.56]]]),an.map(x => [x,0,z0+.1]),new T.MeshBasicMaterial({vertexColors:true}),false);
    luces = an.map(x => { const l = new T.PointLight('#ff9a48',1.5,15); l.position.set(x,2.5,z0+1.3); esc.add(l); return l; }); const mia = new T.PointLight('#ffd9a0',1.05,13); mia.position.set(cx,3.4,z1); esc.add(mia); luces.push(mia);
    // Trampas, puertas, cofre, fuente y prisionero
    const placa = C(1,1,.05,20), luz = (c,o) => new T.MeshBasicMaterial({color:c, transparent:true, opacity:o, depthWrite:false});
    movil = { fu, placa:tanda(unir([[C(1.52,1.56,.06,18), '#3b3530', [0,.03,0]], ...[0,1,2,3,4,5,6].map(i => { const r = i ? .86 : 0, k = i*1.047; return [C(.13,.13,.04,8), '#0c0a09', [Math.cos(k)*r,.07,Math.sin(k)*r]]; })]),16,mat,false), pua:tanda(unir([0,1,2,3,4,5,6].map(i => { const r = i ? .86 : 0, k = i*1.047; return [K(.13,1,5), '#d3d9d6', [Math.cos(k)*r,.5,Math.sin(k)*r]]; })),16), aviso:tanda(new T.CircleGeometry(1,28).rotateX(-Math.PI/2),16,luz('#ff3a1e',.45),false), roca:tanda(unir([[E(.75), '#8a7a68', [0,0,0]], [E(.45), '#a08d78', [.5,.2,.2]]]),8),
      puerta:tanda(unir([[B(2.5,3,.5), '#0a0807', [0,1.5,0]], [B(.42,3.3,.8), tema === 'cripta' ? '#a7a297' : '#9a6a38', [-1.4,1.65,.1]], [B(.42,3.3,.8), tema === 'cripta' ? '#a7a297' : '#9a6a38', [1.4,1.65,.1]], [B(3.4,.5,.9), tema === 'cripta' ? '#b5b0a4' : '#a8743c', [0,3.4,.1]]]),2), brillo:tanda(new T.PlaneGeometry(2.3,3.2).rotateX(-Math.PI/2),2,luz('#ffb14d',.4),false), flecha:tanda(unir([[K(.5,.9,4), '#ffd35c', [0,0,0], [Math.PI,.78,0]]]),2,new T.MeshBasicMaterial({vertexColors:true}),false),
      cofre:tanda(unir([[B(1.5,.75,1), '#7a4a24', [0,.4,0]], [C(.52,.52,1.5,8), '#8f5a2c', [0,.78,0], [0,0,Math.PI/2]], [B(.14,1.25,1.08), '#d9a441', [-.55,.62,0]], [B(.14,1.25,1.08), '#d9a441', [.55,.62,0]], [B(.3,.36,.12), '#ffe08a', [0,.75,.54]]]),1), cofreA:tanda(unir([[B(1.5,.75,1), '#7a4a24', [0,.4,0]], [B(1.3,.1,.8), '#ffd35c', [0,.78,0]], [E(.16), '#58c7d8', [-.25,.88,0]], [B(1.5,.9,.16), '#8f5a2c', [0,1.18,-.6], [-.35,0,0]]]),1),
      fuente:tanda(unir([[C(1.55,1.75,.6,12), '#9a958a', [0,.3,0]], [C(1.32,1.32,.1,12), '#4fb0c8', [0,.6,0]], [C(.22,.34,1.2,8), '#a7a297', [0,.9,0]], [E(.3,1), '#8fe0f0', [0,1.6,0]]]),1), jaula:tanda(unir([...[-.8,-.4,0,.4,.8].flatMap(x => [[C(.05,.05,2.3,5), '#2c2a28', [x,1.15,.8]], [C(.05,.05,2.3,5), '#2c2a28', [x,1.15,-.8]]]), [B(1.8,.12,1.8), '#3a3734', [0,2.3,0]], [B(1.8,.08,1.8), '#3a3734', [0,.04,0]]]),1) };
  }
  function moverSala(g, t, dt) {
    const Z = g.maz, m = movil, h = g.h, f = 1+Math.sin(performance.now()*.017)*.12; luces.forEach((l,i) => l.intensity = i < 2 ? 1.5*f : 1.05); luces[2].position.set(h.x*U,3.4,h.y*U+.8);
    const ll = (q,l,fn) => { const n = Math.min(l.length,q.instanceMatrix.count); for (let i = 0; i < n; i++) { fn(l[i],i); q.setMatrixAt(i,m4); } q.count = n; q.instanceMatrix.needsUpdate = true; }, fij = Z.tr.filter(q => !q.una), una = Z.tr.filter(q => q.una);
    ll(m.placa,fij,q => comp(m4,q.x*U,0,q.y*U,0,0,0)); ll(m.pua,fij,q => { const k = q.t >= 2.9 ? Math.min(1,(q.t-2.9)*12) : q.t < .25 ? 1-q.t*4 : 0; m4.makeScale(1,Math.max(.01,k),1).setPosition(q.x*U,k > 0 ? 0 : -3,q.y*U); });
    ll(m.aviso,Z.tr.filter(q => q.una ? q.t > 0 && q.t < .9 : q.t >= 2.2 && q.t < 2.9),q => { const k = q.una ? q.t/.9 : (q.t-2.2)/.7, R = q.r*U*(.35+.65*k); comp(m4,q.x*U,.1,q.y*U,0,0,0,R); });
    ll(m.roca,una.filter(q => q.t > .35),q => { const k = Math.min(1,(q.t-.35)/.55); comp(m4,q.x*U,.5+9*(1-k*k),q.y*U,k*3,k*2,0,q.t > .9 ? Math.max(.01,1-(q.t-.9)*6) : 1); });
    ll(m.puerta,Z.pu,p => comp(m4,p.x*U,0,p.y*U-.2,0,0,0)); ll(m.brillo,Z.pu,p => comp(m4,p.x*U,.06,p.y*U+1.4,0,0,0,1+Math.sin(t*4)*.05)); ll(m.flecha,Z.pu,p => comp(m4,p.x*U,1.7+Math.sin(t*5)*.2,p.y*U+1.2,0,t*2,0));
    const c = k => Z.cosas.filter(q => q.k === k); ll(m.cofre,c('cofre').filter(q => !q.ab),q => comp(m4,q.x*U,0,q.y*U,0,0,0)); ll(m.cofreA,c('cofre').filter(q => q.ab),q => comp(m4,q.x*U,0,q.y*U,0,0,0)); ll(m.fuente,c('fuente'),q => comp(m4,q.x*U,0,q.y*U,0,0,0)); ll(m.jaula,c('preso').filter(q => !q.ab),q => comp(m4,q.x*U,0,q.y*U,0,0,0));
    for (const q of c('preso')) if (!q.ab) figura('guardia',q.f ??= {tipo:'guardia',x:q.x,y:q.y},dt,h,{enemigo:1});
  }

  /* ----- El refugio: paredes, muebles y quienes están adentro ----- */
  let hogar = null, muebles = null; const MU = window.Refugio3D ? window.Refugio3D({B,C,K,E}) : {};
  function casa(Z, propio) {
    const {n, lim:L, muros} = Z, x0 = L.x0*U, x1 = L.x1*U, z0 = L.y0*U, z1 = L.y1*U, alto = [0,0,2.9,3.1,3.6,4.6][n], cx = M/2, gap = 1.5;
    const pared = [[['#b98b56','#6b4a2b','#a87a48']],[['#b98b56','#6b4a2b','#a87a48']],[['#b98b56','#6b4a2b','#a87a48']],[['#e6dcc0','#6b4a2f','#cfc3a2']],[['#8a6238','#5d4024','#7a5430']],[['#a7a297','#77736b','#8f8a80']]][n][0], tramo = 2;
    const pieza = h => unir(n === 4 ? [-.75,-.25,.25,.75].flatMap((x,i) => [[C(.27,.27,h,7), i%2 ? pared[0] : pared[2], [x,h/2,0]]]).concat([[B(2,.2,.6), pared[1], [0,h*.35,0]]]) : n === 5 ? [[B(1.98,h,.7), pared[0], [0,h/2,0]], [B(2,.08,.74), pared[1], [0,h*.33,0]], [B(2,.08,.74), pared[1], [0,h*.66,0]], [B(2.04,.3,.9), pared[2], [0,h,0]]] : [[B(1.98,h,.36), pared[0], [0,h/2,0]], [B(.24,h+.1,.46), pared[1], [-.95,h/2,0]], [B(2.04,.24,.46), pared[1], [0,h-.1,0]], [B(2.04,.3,.44), pared[1], [0,.15,0]], ...(n === 3 ? [[B(.16,h*.9,.42), pared[1], [.05,h/2,0], [0,0,.6]]] : [])]);
    const poner_ = (g,l) => { const i = tanda(g,Math.max(1,l.length)); l.forEach((p,j) => { comp(m4,p[0],0,p[1],0,p[2]||0,0); i.setMatrixAt(j,m4); }); i.count = l.length; }, altos = [], bajos = [];
    const fila = (a,b,f) => { const k = Math.ceil((b-a)/tramo-.02), p = k > 1 ? (b-a-tramo)/(k-1) : 0; for (let i = 0; i < k; i++) f(a+tramo/2+i*p); }; fila(x0-.4,x1+.4,x => altos.push([x,z0-.25,0])); fila(x0-.4,cx-gap,x => bajos.push([x,z1+.3,0])); fila(cx+gap,x1+.4,x => bajos.push([x,z1+.3,0])); fila(z0-.3,z1+.3,z => altos.push([x0-.25,z,X90],[x1+.25,z,X90]));
    for (const m of muros) fila(m.y0*U-.2,m.y1*U+(m.y1 >= L.y1 ? .3 : 0),z => altos.push([m.x*U,z,X90])); poner_(pieza(alto),altos); poner_(pieza(.55),bajos);
    const pu = tanda(unir([[B(.3,2.5,.5), pared[1], [-gap+.1,1.25,0]], [B(.3,2.5,.5), pared[1], [gap-.1,1.25,0]], [B(gap*2,.05,2), '#e0c27a', [0,.05,.4]]]),1); comp(m4,cx,0,z1+.3,0,0,0); pu.setMatrixAt(0,m4); pu.count = 1;
    muebles = {}; for (const k in MU) { muebles[k] = {t:tanda(unir(MU[k].p),12), l:MU[k].l ? tanda(unir(MU[k].l),12,new T.MeshBasicMaterial({vertexColors:true}),false) : null}; }
    muebles.sel = propio(new T.Mesh(new T.PlaneGeometry(1,1).rotateX(-Math.PI/2),new T.MeshBasicMaterial({color:'#6fdc77',transparent:true,opacity:.4,depthWrite:false})));
    luces = [0,1,2,3].map(() => { const l = new T.PointLight('#ffb066',0,17); esc.add(l); return l; });
  }
  function moverCasa(g, t, dt) {
    for (const k in muebles) if (muebles[k].t) { muebles[k].t.count = 0; if (muebles[k].l) muebles[k].l.count = 0; } const f = 1+Math.sin(performance.now()*.017)*.1, h = g.h, foco = [];
    for (const m of g.casa.lista) { const q = muebles[m.k]; if (!q || q.t.count >= 12) continue; const s = m === g.casa.sel ? 1.05 : 1; comp(m4,m.x*U,m === g.casa.sel ? .12 : 0,m.y*U,0,-(m.r||0)*Math.PI/2,0,s); q.t.setMatrixAt(q.t.count++,m4); if (q.l) { if (m.k === 'fogon' || m.k === 'chimenea' || m.k === 'herreria') m4.scale(v1.set(1,f,1)); q.l.setMatrixAt(q.l.count++,m4); foco.push([Math.hypot(m.x-h.x,m.y-h.y),m]); } }
    for (const k in muebles) if (muebles[k].t) { muebles[k].t.instanceMatrix.needsUpdate = true; if (muebles[k].l) muebles[k].l.instanceMatrix.needsUpdate = true; }
    foco.sort((a,b) => a[0]-b[0]); luces.forEach((l,i) => { const q = foco[i]?.[1]; l.intensity = q ? (q.k === 'candelabro' || q.k === 'planos' ? .8 : 1.35*f) : 0; if (q) l.position.set(q.x*U,2.6,q.y*U+.7); });
    const S = muebles.sel, m = g.casa.sel; S.visible = !!m; if (m) { const [w,d] = m.r%2 ? [m.d,m.w] : [m.w,m.d]; S.position.set(m.x*U,.09,m.y*U); S.scale.set(w*U,1,d*U); S.material.color.set(m.mal ? '#ff4a2e' : '#6fdc77'); }
    for (const q of g.casa.gente) figura('guardia',q,dt,null,{mira:q.mira});
  }
  const X90 = Math.PI/2;

  function iniciar({suelo, palos, tipo, color, traje, sala:Z = null, casa:Q = null}) {
    sala = Z; hogar = Q; muebles = null; movil = null; luces = [];
    if (esc) esc.traverse(o => { if (o.isInstancedMesh) { o.dispose(); o.geometry.dispose(); } if (o.userData.propio) { o.geometry.dispose(); o.material.map?.dispose(); o.material.dispose(); } });
    esc = new T.Scene(); const fondo = new T.Color(`rgb(${color.map(v => v*.6|0)})`).convertSRGBToLinear(); esc.background = fondo; esc.fog = new T.Fog(fondo, 38, 74);
    esc.add(new T.HemisphereLight(Q ? '#ffeedd' : Z ? '#aab4d8' : '#e9efff', Z ? '#4a3c30' : '#7a6a4a', Q ? .6 : Z ? .7 : .55)); sol = new T.DirectionalLight(Z ? '#c8d0ff' : '#ffdca0', Q ? .7 : Z ? .8 : 1.6); sol.castShadow = calidad > 0; sol.shadow.mapSize.set(1024,1024); const sc = sol.shadow.camera; sc.left = sc.bottom = -17; sc.right = sc.top = 17; sc.near = 5; sc.far = 70; sol.shadow.bias = -.002; sol.shadow.normalBias = .04; esc.add(sol, sol.target); LU.uCielo.value.set(Q ? '#8a6a48' : Z ? '#4a5470' : '#b9cdea'); LU.uSolC.value.copy(sol.color);
    const propio = m => { m.userData.propio = 1; esc.add(m); return m; };
    const tx = new T.CanvasTexture(suelo); tx.encoding = T.sRGBEncoding; tx.anisotropy = 4;
    const piso = propio(new T.Mesh(new T.PlaneGeometry(M,M), LZ.suelo(LU,{map:tx,firme:true,liviano:calidad < 2}))); piso.rotation.x = -Math.PI/2; piso.position.set(M/2,0,M/2); piso.receiveShadow = true; piso.renderOrder = 8;
    const lejos = propio(new T.Mesh(new T.PlaneGeometry(220,220), LZ.suelo(LU,{liviano:true,color:new T.Color(`rgb(${color.join()})`).convertSRGBToLinear()}))); lejos.rotation.x = -Math.PI/2; lejos.position.set(M/2,-.03,M/2); lejos.receiveShadow = true; lejos.renderOrder = 9;
    if (Q) { lejos.position.y = -.4; casa(Q,propio); } else if (Z) { lejos.position.y = -.4; interior(Z,propio); } else {
    // Entorno: árboles o rocas, hierba o trigo, carpas y fogata
    const roca = tipo === 'cantera' || tipo === 'mina', az = (() => { let s = 7; return () => (s = (s*16807)%2147483647)/2147483647; })();
    const L = palos.map(p => { const x = p[0]*U-M/2, z = p[1]*U-M/2, k = Math.max(Math.abs(x),Math.abs(z)) > M*.42 ? 1.13 : 1; return [M/2+x*k, M/2+z*k, p[2]]; }); for (let i = 0; i < 150; i++) { const a = az()*6.283, r = M*.72+az()*20; L.push([M/2+Math.cos(a)*r, M/2+Math.sin(a)*r, 1+az()*.8]); }
    const g1 = roca ? unir([[E(.75), '#8b867a', [0,.45,0], [.3,.5,0]], [E(.45), '#a9a496', [.6,.25,.3], [1,0,.4]], ...(tipo==='mina' ? [[E(.16), '#ff9a4d', [.1,.95,.42]], [E(.13), '#ff9a4d', [-.45,.6,.4]]] : [])]) : LZ.roble(undefined,.42);
    const g2 = roca ? unir([[K(.8,1.900,5), '#77736a', [0,.9,0], [0,.4,.08]], [K(.45,1.100,5), '#9b9688', [.65,.5,.2], [0,0,-.2]]]) : LZ.pino(.38);
    for (const [g, par] of [[g1,0],[g2,1]]) { const l = L.filter((_,i) => i%2 === par), t = tanda(g, l.length, roca ? mat : matHoja); l.forEach((p,i) => { comp(m4, p[0],0,p[1], 0,az()*6.28,0, p[2]*(.85+az()*.3)); t.setMatrixAt(i,m4); }); t.count = l.length; t.userData.fijo = 1; }
    const trigo = tipo === 'trigal', n = trigo ? 1300 : roca ? 300 : 900, tn = new T.Color(`rgb(${color.join()})`).convertSRGBToLinear().multiplyScalar(1.75), h = tanda(trigo ? LZ.mata(3,1.25,1,1,'#f0cd76') : LZ.mata(2,1.05,.62,1,'#ffffff'), n, matYuyo, false);
    for (let i = 0; i < n; i++) { let x, z; do { x = az()*M*1.3-M*.15; z = az()*M*1.3-M*.15; } while (Math.hypot(x-M/2,z-M/2) < 8.5); comp(m4, x,0,z, 0,(az()-.5)*.9,0, .8+az()*.7); h.setMatrixAt(i,m4); h.setColorAt(i,col.copy(tn).multiplyScalar(.8+az()*.35)); } h.count = n;
    const carpa = tanda(unir([[K(1.7,2.3,5), '#a88a5c', [0,1.15,0]], [K(.62,1.35,3), '#2b2018', [0,.62,1.05], [-.35,Math.PI,0]], [C(.05,.05,.7,5), cuero, [0,2.45,0]], [B(.5,.3,.03), '#a3261d', [.25,2.65,0]]]), 6);
    for (let i = 0; i < 6; i++) { const a = -2.6+i*.42, r = M*.42; comp(m4, M/2+Math.cos(a)*r,0,M/2+Math.sin(a)*r, 0,Math.atan2(-Math.cos(a),-Math.sin(a)),0, 1+i%2*.2); carpa.setMatrixAt(i,m4); } carpa.count = 6;
    const fx = M/2, fz = M*.15, lena = tanda(unir([0,1,2,3].map(i => [C(.09,.09,1.1,5), '#4b3322', [0,.14,0], [1.35,i*.8,0]])), 1); comp(m4,fx,0,fz,0,0,0); lena.setMatrixAt(0,m4); lena.count = 1;
    llama = propio(new T.Mesh(K(.36,1.1,6), new T.MeshBasicMaterial({color:'#ffae3b'}))); llama.position.set(fx,.65,fz); luzFuego = new T.PointLight('#ff9340', 1.3, 13); luzFuego.position.set(fx,1.6,fz); esc.add(luzFuego);
    }
    // Personajes: una tanda por pieza, así 60 figuras son pocas llamadas de dibujo
    P = {}; for (const k in FORMAS) { if (k !== 'heroe' && !TIPOS[k]) continue; const f = k === 'heroe' ? (traje ? vestir(traje.q) : FORMAS.heroe) : FORMAS[k], c = k === 'heroe' ? 1 : 46; P[k] = {f, n:0, c, esc:(k === 'heroe' ? 58 : TIPOS[k].alto)*U/2, cuerpo:tanda(f.cuerpo,c), pierna:tanda(f.pierna,c*2), brazoD:tanda(f.brazoD,c), brazoI:tanda(f.brazoI,c)}; for (const p of ['cuerpo','pierna','brazoD','brazoI']) { const i = P[k][p]; for (let j = 0; j < i.instanceMatrix.count; j++) i.setColorAt(j, col.setRGB(1,1,1)); i.instanceColor.setUsage(T.DynamicDrawUsage); } }
    const luz = (c,o,extra) => new T.MeshBasicMaterial({color:c, transparent:true, opacity:o, side:T.DoubleSide, depthWrite:false, toneMapped:false, ...extra}), plano = g => g.rotateX(-Math.PI/2);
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
    const extra = op.giro||0, cae = op.cae||0; comp(base, o.x*U, b*s-(op.hunde||0)+(op.alto||0), o.y*U, torso*.6-cae, o.yaw+lado+extra, 0, s);
    const pon = (malla,j,x,y,rx,rz=0) => { art.compose(v1.set(x,y,0), qu.setFromEuler(eu.set(rx,0,rz)), v2.set(1,1,1)); m4.multiplyMatrices(base,art); malla.setMatrixAt(j,m4); malla.setColorAt(j,col); };
    const f = o.luz > 0 || op.luz ? 2.6 : 1; col.setRGB(f, op.luz ? 1.1 : f, op.luz ? 1.1 : f);
    pon(p.cuerpo,i,0,0,0); pon(p.pierna,i*2,-.17*a,.58,w); pon(p.pierna,i*2+1,.17*a,.58,-w);
    pon(p.brazoD,i,-.42*a,1.13,extra ? -1.5 : der, extra ? -.5 : 0); pon(p.brazoI,i,.42*a,1.13,k === 'arquero' ? -1.45 : extra ? -1.2 : carga >= 0 ? der : -.45+w*.5, 0);
  }
  const TINTE = {madera:'#b0763c',piedra:'#c9c5b8',hierro:'#ff9a4d',trigo:'#ffd95e',hierbas:'#62d466'};

  function dibujar(g, W, H, dpr, quieto, dtReal) {
    // Si el celular no da abasto, baja resolución y después sombras
    if (dtReal > 0 && dtReal < .2) { medio = medio*.96+dtReal*1000*.04; if (!fija?.() && ++cuenta > 70 && medio > 25 && calidad > 0) { calidad--; cuenta = 0; medio = 18; if (!calidad) { sol.castShadow = false; } W0 = 0; } }
    const q = Math.min([1,1.25,1.8][calidad],dpr); if (W !== W0 || H !== H0 || q !== q0) { W0 = W; H0 = H; q0 = q; ren.setPixelRatio(q); ren.setSize(W,H,false); cam.aspect = W/H; cam.updateProjectionMatrix(); }
    const dt = Math.max(0,Math.min(.06,g.t-ultimo)); ultimo = g.t; const h = g.h, t = g.t;
    const tv = Math.tan(cam.fov*Math.PI/360), dis = Math.max(4.9/(tv*cam.aspect), 8/tv)*(hogar ? 1.38 : 1), tem = quieto ? 0 : g.temblor*.022, cx = hogar ? Math.max(Math.min(M/2,hogar.lim.x0*U+6),Math.min(Math.max(M/2,hogar.lim.x1*U-6),h.x*U)) : Math.max(5,Math.min(M-5,h.x*U)), cz = hogar ? Math.max(Math.min((hogar.lim.y0+hogar.lim.y1)/2*U,hogar.lim.y0*U+5.5),Math.min(Math.max((hogar.lim.y0+hogar.lim.y1)/2*U,hogar.lim.y1*U-6),h.y*U))-.6+(g.casa.deco ? 2.6 : 0) : sala ? h.y*U-1.2 : Math.max(5,Math.min(M-4,h.y*U)), an = .93;
    esc.fog.near = dis+7; esc.fog.far = dis+34; cam.position.set(cx+(Math.random()-.5)*tem, Math.sin(an)*dis+(Math.random()-.5)*tem, cz+Math.cos(an)*dis+1.2); cam.lookAt(cx,.4,cz+1.2);
    sol.target.position.set(cx,0,cz); sol.position.set(cx-13,25,cz+9);
    for (const k in P) P[k].n = 0; if (sala && g.maz) moverSala(g,t,dt); if (hogar) moverCasa(g,t,dt);
    // Los que cayeron en este cuadro siguen un momento en el suelo
    const ya = new Set([...g.en,...g.al]); for (const [o] of vistos) if (!ya.has(o)) { vistos.delete(o); if (o.muerto) caidos.push({o,t:0}); } for (const o of ya) vistos.set(o,1);
    for (const e of g.en) figura(e.tipo,e,dt,h,{enemigo:1, mira:e.carga > 0 ? Math.atan2(e.cx-e.x,e.cy-e.y) : undefined}); for (const a of g.al) figura(a.tipo,a,dt,h);
    caidos = caidos.filter(c => (c.t += dt) < 1.5); for (const {o,t:s} of caidos) { o.luz = o.carga = 0; o.x += (o.ex||0)*dt; o.y += (o.ey||0)*dt; o.ex = (o.ex||0)*.9; o.ey = (o.ey||0)*.9; figura(o.tipo,o,dt,null,{mira:o.yaw, cae:Math.min(1.5,s*5.5), hunde:Math.max(0,s-.8)*1.3-.12}); }
    h.luz = 0; figura('heroe',h,dt,null,{mira:h.giro > 0 || g.fin < 0 ? undefined : h.an > 0 ? Math.atan2(Math.cos(h.dir),Math.sin(h.dir)) : undefined, giro:h.giro > 0 ? t*24 : 0, alto:h.salto > 0 ? Math.sin(h.salto/.42*Math.PI)*3.6 : 0, luz:h.heridaT > .16, cae:g.fin < 0 ? Math.min(1.5,(1.1-g.finT)*4) : 0});
    for (const k in P) { const p = P[k]; for (const [m,n] of [[p.cuerpo,p.n],[p.pierna,p.n*2],[p.brazoD,p.n],[p.brazoI,p.n]]) { m.count = n; m.instanceMatrix.needsUpdate = true; m.instanceColor.needsUpdate = true; } }
    // Proyectiles, botín, chispas y efectos
    const llenar = (m,l,f) => { const n = Math.min(l.length,m.instanceMatrix.count); for (let i = 0; i < n; i++) { f(l[i],i); m.setMatrixAt(i,m4); if (m.instanceColor) m.setColorAt(i,col); } m.count = n; m.instanceMatrix.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true; };
    llenar(pools.flecha,g.fl,f => comp(m4,f.x*U,1,(f.y+16)*U,0,Math.atan2(f.vx,f.vy),0,1.15));
    llenar(pools.bot,g.bot,b => { const s = Math.sin(Math.min(1,b.t/.35)*Math.PI)*1.5; comp(m4,b.x*U,.45+s+Math.sin(t*5+b.x)*.08,b.y*U,0,t*4,0); col.set(TINTE[b.k]).convertSRGBToLinear(); });
    llenar(pools.par,g.par,p => { p.alt = (p.alt??.8)+((p.sube ??= 3+Math.random()*4))*dt; p.sube -= 17*dt; if (p.alt < .06) { p.alt = .06; p.sube = 0; } comp(m4,p.x*U,p.alt,p.y*U,p.x,p.y,0,p.r*U*2.1); col.set(p.c).convertSRGBToLinear(); });
    const cg = g.en.filter(e => e.carga > 0); pools.disco.forEach((d,i) => { const e = cg[i], b = pools.borde[i]; d.visible = b.visible = !!e; if (e) { const r = TIPOS[e.tipo].golpe*U, k = 1-e.carga/.62; d.position.set(e.cx*U,.05,e.cy*U); d.scale.set(r*k,1,r*k); b.position.set(e.cx*U,.07,e.cy*U); b.scale.set(r,1,r); } });
    pools.onda.forEach((m,i) => { const o = g.ondas[i]; m.visible = !!o; if (o) { const k = 1-o.v/.3, r = o.r*U*(.6+k*.8); m.position.set(o.x*U,.1+k*.3,o.y*U); m.scale.set(r,1,r); m.material.opacity = 1-k; } });
    const A = pools.arco; A.visible = h.golpeT > 0 && !(h.giro > 0) && !g.fin; if (A.visible) { const k = 1-h.golpeT/.16; A.position.set(h.x*U,.95,h.y*U); A.rotation.y = -h.dir+(h.lado||1)*(.9-1.8*k); A.material.opacity = .9*(1-k*.7); }
    for (const [m,v] of [[pools.giro,-24],[pools.giro2,-19]]) { m.visible = h.giro > 0; m.position.set(h.x*U,1,h.y*U); m.rotation.y = -v*t; m.scale.setScalar(g.mGiro||1); }
    const es = pools.estela; es.visible = h.dash > 0; if (es.visible) { es.position.set((h.x-h.dx*70)*U,.6,(h.y-h.dy*70)*U); es.rotation.y = Math.atan2(h.dx,h.dy); }
    const fu = 1+Math.sin(performance.now()*.017)*.14+Math.sin(performance.now()*.031)*.1; if (!sala && !hogar) { llama.scale.set(fu,fu*1.1,fu); luzFuego.intensity = 1.3*fu; }
    LU.uT.value = t; if (sol) LU.uSol.value.copy(sol.position).sub(sol.target.position).normalize(); ren.render(esc,cam);
    return (x,y,alto) => { v1.set(x*U,alto*U,y*U).project(cam); return [(v1.x+1)*W/2,(1-v1.y)*H/2]; };
  }
  // Punto del piso bajo el dedo, en puntos del motor
  const rayo = new T.Raycaster(), llano = new T.Plane(new T.Vector3(0,1,0),0), punto = new T.Vector3();
  const tocar = (x,y) => { rayo.setFromCamera({x:x/W0*2-1, y:1-y/H0*2},cam); return rayo.ray.intersectPlane(llano,punto) ? [punto.x/U,punto.z/U] : null; };
  // Retrato de un mueble para el catálogo
  function foto(k) {
    if (!MU[k]) return ''; const e = new T.Scene(), c = new T.PerspectiveCamera(30,1,.1,60), g = unir(MU[k].p), m = new T.Mesh(g,mat); e.add(m,new T.HemisphereLight('#ffffff','#8a7a60',.95)); const s = new T.DirectionalLight('#fff1d8',.9); s.position.set(3,6,5); e.add(s); if (MU[k].l) e.add(new T.Mesh(unir(MU[k].l),new T.MeshBasicMaterial({vertexColors:true}))); g.computeBoundingSphere(); const b = g.boundingSphere, d = b.radius/Math.sin(.262)*1.02; c.position.set(b.center.x+d*.42,b.center.y+d*.5,b.center.z+d*.76); c.lookAt(b.center); c.updateMatrixWorld();
    ren.setPixelRatio(1); ren.setSize(132,132,false); const f = ren.getClearAlpha(), so = ren.shadowMap.enabled; ren.shadowMap.enabled = false; ren.setClearColor('#f7f4e6',1); ren.render(e,c); const u = lienzo.toDataURL(); ren.setClearColor(0,f); ren.shadowMap.enabled = so; g.dispose(); W0 = 0; return u;
  }
  return {iniciar, dibujar, tocar, foto, reiniciar:() => { ultimo = 0; cuenta = 0; medio = 16; }};
};
