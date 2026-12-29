/* Personajes y piezas low poly que comparten el mapa y el combate */
window.Piezas3D = function () {
  const T = THREE;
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
      pierna: unir([[B(.23*a,.5,.27*a), o.pantalon||cuero, [0,-.25,0]], [B(.25*a,.14,.36*a), o.bota||oscuro, [0,-.52,.04]], ...(o.cana ? [[B(.27*a,.24,.31*a), o.cana, [0,-.38,0]]] : [])]),
      brazoD: unir([[B(.19*a,.5,.21*a), o.manga||o.ropa, [0,-.22,0]], [B((o.guante ? .21 : .17)*a,o.guante ? .24 : .14,(o.guante ? .23 : .19)*a), o.guante||o.piel||piel, [0,mano+(o.guante ? .04 : 0),0]], ...(o.arma||[])]),
      brazoV: unir([[B(.19*a,.5,.21*a), o.manga||o.ropa, [0,-.22,0]], [B((o.guante ? .21 : .17)*a,o.guante ? .24 : .14,(o.guante ? .23 : .19)*a), o.guante||o.piel||piel, [0,mano+(o.guante ? .04 : 0),0]]]),
      brazoI: unir([[B(.19*a,.5,.21*a), o.manga||o.ropa, [0,-.22,0]], [B((o.guante ? .21 : .17)*a,o.guante ? .24 : .14,(o.guante ? .23 : .19)*a), o.guante||o.piel||piel, [0,mano+(o.guante ? .04 : 0),0]], ...(o.otra||[])]), ancho: a
    };
  }
  const espada = (l,c=acero) => [[B(.09,.05,l), c, [0,-.5,.12+l/2]], [B(.32,.08,.08), '#d9a441', [0,-.5,.12]]];
  const casco = (c, visor='#14201d') => [[C(.29,.31,.46,8), c, [0,1.5,0]], [K(.29,.2,8), c, [0,1.82,0]], [B(.44,.09,.1), visor, [0,1.52,.27]]];
  const FORMAS = {
    heroe: persona({ropa:'#b52f27', manga:acero, pantalon:'#6f7a78', piel:acero, extra:[...casco('#dfe6e3'), [B(.1,.34,.5), '#e2402f', [0,1.98,-.12], [.35,0,0]], [B(.7,.14,.46), acero, [0,1.2,0]], [B(.6,.95,.07), '#8f1f1a', [0,.78,-.3], [.18,0,0]], [B(.16,.5,.03), '#f7f4e6', [0,.92,.21]]], arma:espada(1.25,'#f2f7f5'), otra:[[B(.1,.62,.5), '#f7f4e6', [-.13,-.3,.08]], [B(.12,.16,.5), '#b52f27', [-.14,-.3,.08]]]}),
    // Comerciantes: se reconocen de lejos por la carga que llevan en la espalda
    buhonero: persona({ropa:'#4e7a4a', manga:'#d8c48f', pantalon:'#6b4a2b', extra:[[C(.5,.56,.07,9),'#7a4a24',[0,1.68,0]],[C(.27,.3,.24,8),'#7a4a24',[0,1.82,0]],[B(.05,.5,.12),'#e2402f',[.27,2,-.05],[-.3,0,-.3]],[B(.86,1,.5),'#8a5a2f',[0,1.2,-.5]],[C(.17,.17,1.1,8),'#b5473a',[0,1.82,-.5],[0,0,1.571]],[C(.14,.14,1,8),'#3f74a8',[0,1.58,-.8],[0,0,1.571]],[B(.16,.24,.16),'#ffd35c',[.52,1.05,-.5]],[E(.16),'#aeb8b6',[-.5,.95,-.55]]], otra:[[C(.04,.05,2,5),'#6b4a2b',[0,-.35,.2]]]}),
    armero: persona({ropa:'#57504a', manga:'#a8543a', pantalon:'#3a332c', ancho:1.15, extra:[[B(.5,.75,.06),'#6b4326',[0,.78,.25]],[B(.46,.2,.46),'#8b2f22',[0,1.62,0]],[B(.3,.24,.1),'#4a2c18',[0,1.32,.2]],[B(.74,.9,.3),'#4b3322',[0,1.12,-.42]],[B(.08,1.5,.05),acero,[-.25,1.5,-.6],[0,0,.25]],[B(.3,.07,.08),'#d9a441',[-.42,2.05,-.6],[0,0,.25]],[B(.08,1.5,.05),acero,[.25,1.5,-.6],[0,0,-.25]],[B(.3,.07,.08),'#d9a441',[.42,2.05,-.6],[0,0,-.25]],[C(.34,.34,.08,8),'#b52f27',[0,1.1,-.62],[1.571,0,0]]]}),
    boticaria: persona({ropa:'#6d4a8c', manga:'#e6dcc0', pantalon:'#4a3260', extra:[[C(.36,.56,.62,8),'#6d4a8c',[0,.42,0]],[K(.38,.6,7),'#54337a',[0,1.72,-.05]],[B(.75,.8,.36),'#9a6a35',[0,1.05,-.45]],[C(.1,.1,.24,7),'#6fdc77',[-.24,1.56,-.45]],[C(.1,.1,.24,7),'#6fc3e8',[0,1.56,-.45]],[C(.1,.1,.24,7),'#ff7a9a',[.24,1.56,-.45]],[E(.2),'#5fa04e',[.45,1.2,-.4]]], otra:[[C(.24,.17,.26,7),'#b58a52',[0,-.66,.08]],[E(.17),'#7ac06a',[0,-.5,.08]]]}),
    contrabandista: persona({ropa:'#2b2a33', manga:'#3a3844', pantalon:'#1d1c22', extra:[[K(.4,.8,7),'#23222a',[0,1.7,-.05]],[B(.44,.16,.06),'#8c1f1a',[0,1.36,.22]],[B(.7,1.15,.08),'#1a191f',[0,.8,-.28],[.14,0,0]],[E(.42),'#5a4630',[.1,1.2,-.62]],[C(.1,.1,.2,6),'#d9a441',[.35,.72,.2]]], arma:[[K(.07,.5,4),acero,[0,-.5,.4],[1.57,0,0]]]}),
    aldeano: persona({ropa:'#5f7f9a', manga:'#cfc3a2', pantalon:'#6b5236', extra:[[C(.46,.5,.06,9), '#d9b45a', [0,1.68,0]], [K(.27,.3,8), '#d9b45a', [0,1.83,0]], [E(.26), '#b58a52', [-.28,1.2,-.26]]]}),
    aldeana: persona({ropa:'#a5563f', manga:'#efe6cf', pantalon:'#7c3f2e', extra:[[C(.34,.52,.62,8), '#a5563f', [0,.42,0]], [B(.42,.6,.05), '#efe6cf', [0,.6,.36]], [B(.48,.3,.46), '#5a3a22', [0,1.6,-.03]], [E(.2), '#5a3a22', [0,1.62,-.28]]], otra:[[C(.24,.17,.26,7), '#b58a52', [0,-.66,.08]]]}),
    guardia: persona({ropa:'#c23a30', manga:'#8f979a', extra:[[C(.27,.33,.24,8), '#9aa4a3', [0,1.62,0]], [K(.27,.22,8), '#9aa4a3', [0,1.84,0]]], arma:[[C(.035,.035,2.1,5), '#7a5430', [0,-.45,.35], [1.35,0,0]], [K(.09,.32,5), acero, [0,-.24,1.5], [1.4,0,0]]]}),
    caballero: persona({ropa:'#2f6296', manga:acero, pantalon:'#7d8785', piel:acero, ancho:1.12, extra:[...casco('#cdd6d3'), [B(.1,.3,.3), '#e6c04a', [0,2,0]], [B(.8,.16,.5), acero, [0,1.22,0]]], arma:espada(1.1), otra:[[B(.1,.75,.62), '#e6c04a', [-.14,-.3,.08]], [B(.12,.75,.12), '#2f6296', [-.15,-.3,.08]]]}),
    bandido: persona({ropa:'#7b5f35', manga:'#5a4527', extra:[[B(.48,.2,.46), '#a3261d', [0,1.36,.01]], [C(.2,.31,.2,7), '#34342b', [0,1.72,0]], [B(.66,.1,.03), cuero, [0,.95,.21], [0,0,.7]]], arma:espada(.7,'#b7bdb9')}),
    arquero: persona({ropa:'#4d6d3c', manga:'#38502d', extra:[[K(.37,.72,7), '#3f5c33', [0,1.68,-.04]], [B(.06,.06,.02), '#ffd84d', [-.1,1.47,.23]], [B(.06,.06,.02), '#ffd84d', [.1,1.47,.23]], [C(.1,.1,.6,6), cuero, [.12,1.05,-.28], [0,0,.4]]], otra:[[new T.TorusGeometry(.5,.035,4,9,Math.PI), '#9a6a35', [0,-.5,.1], [0,Math.PI/2,Math.PI/2]]]}),
    bruto: persona({ropa:'#c08a62', manga:'#c08a62', piel:'#c08a62', ancho:1.5, extra:[[B(.98,.3,.66), cuero, [0,.72,0]], [B(.14,.95,.68), '#3a281a', [0,.95,0], [0,0,.7]], [B(.46,.22,.46), '#2e2119', [0,1.34,.02]], [B(.5,.1,.46), '#2e2119', [0,1.68,0]]], arma:[[C(.06,.06,1.5,6), '#6b4a2b', [0,-.5,.5], [1.57,0,0]], [B(.42,.42,.6), '#7e8582', [0,-.5,1.25]]]}),
    jefe: persona({ropa:'#3b4143', manga:'#4b5254', piel:'#30363a', pantalon:'#26292b', cinto:'#d9a441', ancho:1.35, extra:[[C(.31,.35,.5,8), '#2c3235', [0,1.5,0]], [B(.1,.07,.05), '#ff4a22', [-.12,1.5,.33]], [B(.1,.07,.05), '#ff4a22', [.12,1.5,.33]], [K(.1,.6,6), '#e8dfc6', [-.4,1.88,0], [0,0,.6]], [K(.1,.6,6), '#e8dfc6', [.4,1.88,0], [0,0,-.6]], [B(1.15,.24,.66), '#23282a', [0,1.24,0]], [K(.12,.35,5), '#d9a441', [-.52,1.44,0]], [K(.12,.35,5), '#d9a441', [.52,1.44,0]], [B(.95,1.15,.08), '#7c1713', [0,.78,-.42], [.2,0,0]]], arma:[[C(.05,.05,1.7,6), '#4b3322', [0,-.5,.55], [1.57,0,0]], [C(.5,.5,.09,8), acero, [0,-.42,1.25], [0,0,1.57]]]})
  };
  /* Arma la figura del héroe según lo que lleva puesto: q = {ranura:{f:taller, t:material 0-3, r:calidad 0-3}} */
  const TELA = {herreria:['#8c7258','#8b959a','#c3ced0','#eef1f2'], peleteria:['#a87b4e','#80502c','#553a28','#2f5342'], sastreria:['#bfab80','#6d95bd','#7c4fa8','#a82a48']}, OSC = {herreria:['#5f4a36','#5d666b','#7f8b8f','#b58a34'], peleteria:['#7a5432','#57341b','#33231a','#1d3429'], sastreria:['#96825a','#486f95','#54337a','#741a30']}, BRI = [null,'#4aa3ff','#b56cff','#ffb52e'];
  function vestir(q, sola) { // con 'sola' devuelve nada más que esa pieza, para el inventario
    const c = k => q[k] && TELA[q[k].f][q[k].t], d = k => q[k] && OSC[q[k].f][q[k].t], b = k => q[k] && BRI[q[k].r], x = [], pe = q.pecho, ca = q.cabeza, ar = q.arma;
    if (!pe) x.push([B(.22,.2,.03),'#7d6a45',[.14,.84,.21],[0,0,.15]],[B(.18,.22,.03),'#c2ad7e',[-.15,1.06,.21],[0,0,-.1]]);
    else if (pe.f === 'herreria') { x.push([B(.5,.4,.08),c('pecho'),[0,1,.21]],[B(.28,.2,.34),d('pecho'),[-.42,1.2,0],[0,0,.25]],[B(.28,.2,.34),d('pecho'),[.42,1.2,0],[0,0,-.25]]); if (pe.t > 1) x.push([B(.62,1,.07),pe.t === 3 ? '#8f1f1a' : '#3d5a78',[0,.76,-.3],[.18,0,0]]); }
    else if (pe.f === 'peleteria') { x.push([B(.1,.72,.43),d('pecho'),[0,.92,.01],[0,0,.5]],[B(.7,.13,.46),d('pecho'),[0,1.18,0]]); if (pe.t > 1) x.push([E(.2),'#8f8576',[-.3,1.24,-.1]],[E(.2),'#8f8576',[.3,1.24,-.1]],[B(.5,.6,.08),d('pecho'),[0,.95,-.28],[.12,0,0]]); }
    else { x.push([C(.36,.56,.66,8),c('pecho'),[0,.42,0]],[B(.16,.86,.05),d('pecho'),[0,.72,.32],[-.2,0,0]],[B(.68,.1,.45),d('pecho'),[0,1.2,0]]); if (pe.t > 1) x.push([C(.3,.42,.16,8),d('pecho'),[0,1.24,0]]); }
    if (b('pecho')) x.push([E(.1),b('pecho'),[0,1.08,.28]],[B(.67,.05,.46),b('pecho'),[0,.75,0]]);
    const np = x.length;
    if (!ca) x.push([B(.5,.2,.48),'#5a3a22',[0,1.68,0]],[B(.48,.26,.14),'#5a3a22',[0,1.52,-.22]]);
    else if (ca.f === 'herreria') { if (ca.t) x.push(...casco(c('cabeza'))); else x.push([C(.28,.33,.22,8),c('cabeza'),[0,1.66,0]],[B(.09,.24,.05),d('cabeza'),[0,1.52,.24]]); if (ca.t === 3) x.push([C(.33,.33,.09,8),'#e6b83a',[0,1.72,0]],[B(.1,.36,.5),'#e2402f',[0,2,-.1],[.35,0,0]]); }
    else if (ca.f === 'peleteria') x.push([K(.38,.72,7),c('cabeza'),[0,1.7,-.05]],[B(.46,.18,.45),d('cabeza'),[0,1.32,.01]]);
    else x.push([C(.52,.56,.06,10),c('cabeza'),[0,1.68,0]],[K(.31,.3+ca.t*.2,8),c('cabeza'),[0,1.83+ca.t*.1,-.03],[-.12,0,0]],[C(.32,.32,.08,8),d('cabeza'),[0,1.73,0]]);
    if (b('cabeza')) x.push([E(.09),b('cabeza'),[0,1.76,.31]]);
    const br = b('arma'), hoja = br && [B(.045,.075,.6),br,[0,-.5,.62]]; let arma = [[C(.05,.075,1.15,5),'#7a5430',[0,-.5,.42],[1.57,0,0]]], otra = [];
    if (ar?.f === 'herreria') { arma = [...espada(.9+ar.t*.14,['#a8906f','#b9c2c3','#eaf1f0','#ffffff'][ar.t]),...(hoja ? [hoja] : [])]; otra = [[B(.1,.5+ar.t*.07,.46),d('arma'),[-.13,-.3,.08]],[B(.12,.16,.16),ar.t === 3 ? '#e6b83a' : c('arma'),[-.14,-.3,.08]]]; }
    else if (ar?.f === 'peleteria') { const g = [[K(.08,.5+ar.t*.08,4),['#e8dfc6','#b9c2c3','#eaf1f0','#ffffff'][ar.t],[0,-.5,.42],[1.57,0,0]],[B(.2,.07,.07),d('arma'),[0,-.5,.14]],...(br ? [[E(.07),br,[0,-.5,.06]]] : [])]; arma = g; otra = g; }
    else if (ar) arma = [[C(.045,.055,1.9,6),'#7a5430',[0,-.42,.3],[1.3,0,0]],[E(.17+ar.t*.02),br||['#9fd08a','#6fc3e8','#b98bff','#ff7a4d'][ar.t],[0,-.17,1.24]],[C(.09,.06,.16,6),d('arma'),[0,-.22,1.08],[1.3,0,0]]];
    if (sola) {
      const par = f => [-1,1].flatMap(f);
      return unir(sola === 'cabeza' ? x.slice(np) : sola === 'arma' ? (ar.f === 'peleteria' ? par(l => arma.map(([g,co,p,r]) => [g,co,[p[0]+l*.12,p[1],p[2]-l*.07],r])) : arma)
        : sola === 'pecho' ? [[B(.62,.64,.4),c('pecho'),[0,.9,0]],[B(.66,.12,.44),d('pecho'),[0,.66,0]],...par(l => [[B(.19,.34,.21),pe.f === 'herreria' ? d('pecho') : c('pecho'),[l*.42,.98,0]]]),...x.slice(0,np)]
        : sola === 'piernas' ? [[B(.56,.16,.32),d('piernas'),[0,.02,0]],...par(l => [[B(.24,.62,.28),c('piernas'),[l*.16,-.32,0]],[B(.2,.14,.06),d('piernas'),[l*.16,-.34,.15]]]),...(b('piernas') ? [[B(.12,.1,.06),b('piernas'),[0,.02,.17]]] : [])]
        : sola === 'manos' ? par(l => [[B(.2,.2,.24),c('manos'),[l*.2,0,0]],[B(.06,.12,.1),c('manos'),[l*.08,.02,.08]],[B(.25,.16,.28),d('manos'),[l*.2,-.17,0]],...(b('manos') ? [[B(.1,.07,.05),b('manos'),[l*.2,-.17,.15]]] : [])])
        : par(l => [[B(.22,.34,.24),c('pies'),[l*.17,.16,-.05]],[B(.24,.16,.42),d('pies'),[l*.17,-.05,.04]],...(b('pies') ? [[B(.24,.06,.26),b('pies'),[l*.17,.3,-.05]]] : [])]));
    }
    return persona({ropa:pe ? c('pecho') : '#a08a5f', manga:pe ? (pe.f === 'herreria' ? d('pecho') : c('pecho')) : piel, pantalon:c('piernas')||'#6b573c', cinto:pe ? d('pecho') : '#6b4a2b', bota:q.pies ? d('pies') : '#c9966e', cana:q.pies && c('pies'), guante:c('manos'), extra:x, arma, otra});
  }
  return {vestir, unir, B, C, K, E, FORMAS, acero, oscuro, cuero};
};
