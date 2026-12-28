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
      pierna: unir([[B(.23*a,.5,.27*a), o.pantalon||cuero, [0,-.25,0]], [B(.25*a,.14,.36*a), oscuro, [0,-.52,.04]]]),
      brazoD: unir([[B(.19*a,.5,.21*a), o.manga||o.ropa, [0,-.22,0]], [B(.17*a,.14,.19*a), o.piel||piel, [0,mano,0]], ...(o.arma||[])]),
      brazoV: unir([[B(.19*a,.5,.21*a), o.manga||o.ropa, [0,-.22,0]], [B(.17*a,.14,.19*a), o.piel||piel, [0,mano,0]]]),
      brazoI: unir([[B(.19*a,.5,.21*a), o.manga||o.ropa, [0,-.22,0]], [B(.17*a,.14,.19*a), o.piel||piel, [0,mano,0]], ...(o.otra||[])]), ancho: a
    };
  }
  const espada = (l,c=acero) => [[B(.09,.05,l), c, [0,-.5,.12+l/2]], [B(.32,.08,.08), '#d9a441', [0,-.5,.12]]];
  const casco = (c, visor='#14201d') => [[C(.29,.31,.46,8), c, [0,1.5,0]], [K(.29,.2,8), c, [0,1.82,0]], [B(.44,.09,.1), visor, [0,1.52,.27]]];
  const FORMAS = {
    heroe: persona({ropa:'#b52f27', manga:acero, pantalon:'#6f7a78', piel:acero, extra:[...casco('#dfe6e3'), [B(.1,.34,.5), '#e2402f', [0,1.98,-.12], [.35,0,0]], [B(.7,.14,.46), acero, [0,1.2,0]], [B(.6,.95,.07), '#8f1f1a', [0,.78,-.3], [.18,0,0]], [B(.16,.5,.03), '#f7f4e6', [0,.92,.21]]], arma:espada(1.25,'#f2f7f5'), otra:[[B(.1,.62,.5), '#f7f4e6', [-.13,-.3,.08]], [B(.12,.16,.5), '#b52f27', [-.14,-.3,.08]]]}),
    harapos: persona({ropa:'#a08a5f', manga:piel, pantalon:'#6b573c', cinto:'#6b4a2b', extra:[[B(.5,.2,.48), '#5a3a22', [0,1.68,0]], [B(.48,.26,.14), '#5a3a22', [0,1.52,-.22]], [B(.22,.2,.03), '#7d6a45', [.14,.84,.21], [0,0,.15]], [B(.18,.22,.03), '#c2ad7e', [-.15,1.06,.21], [0,0,-.1]], [B(.2,.16,.42), '#8f7a50', [-.2,.56,0]], [B(.2,.12,.42), '#8f7a50', [.18,.57,0]]], arma:[[C(.05,.075,1.15,5), '#7a5430', [0,-.5,.42], [1.57,0,0]]]}),
    curtido: persona({ropa:'#8a5a34', manga:'#6d4526', pantalon:'#4f3a26', extra:[[B(.5,.2,.48), '#5a3a22', [0,1.68,0]], [B(.7,.14,.46), '#5f3c20', [0,1.18,0]], [B(.1,.7,.42), '#5f3c20', [0,.9,.01], [0,0,.5]], [E(.2), '#3f5c33', [0,1.2,-.26]]], arma:espada(.95,'#cfd6d3')}),
    aldeano: persona({ropa:'#5f7f9a', manga:'#cfc3a2', pantalon:'#6b5236', extra:[[C(.46,.5,.06,9), '#d9b45a', [0,1.68,0]], [K(.27,.3,8), '#d9b45a', [0,1.83,0]], [E(.26), '#b58a52', [-.28,1.2,-.26]]]}),
    aldeana: persona({ropa:'#a5563f', manga:'#efe6cf', pantalon:'#7c3f2e', extra:[[C(.34,.52,.62,8), '#a5563f', [0,.42,0]], [B(.42,.6,.05), '#efe6cf', [0,.6,.36]], [B(.48,.3,.46), '#5a3a22', [0,1.6,-.03]], [E(.2), '#5a3a22', [0,1.62,-.28]]], otra:[[C(.24,.17,.26,7), '#b58a52', [0,-.66,.08]]]}),
    guardia: persona({ropa:'#c23a30', manga:'#8f979a', extra:[[C(.27,.33,.24,8), '#9aa4a3', [0,1.62,0]], [K(.27,.22,8), '#9aa4a3', [0,1.84,0]]], arma:[[C(.035,.035,2.1,5), '#7a5430', [0,-.45,.35], [1.35,0,0]], [K(.09,.32,5), acero, [0,-.24,1.5], [1.4,0,0]]]}),
    caballero: persona({ropa:'#2f6296', manga:acero, pantalon:'#7d8785', piel:acero, ancho:1.12, extra:[...casco('#cdd6d3'), [B(.1,.3,.3), '#e6c04a', [0,2,0]], [B(.8,.16,.5), acero, [0,1.22,0]]], arma:espada(1.1), otra:[[B(.1,.75,.62), '#e6c04a', [-.14,-.3,.08]], [B(.12,.75,.12), '#2f6296', [-.15,-.3,.08]]]}),
    bandido: persona({ropa:'#7b5f35', manga:'#5a4527', extra:[[B(.48,.2,.46), '#a3261d', [0,1.36,.01]], [C(.2,.31,.2,7), '#34342b', [0,1.72,0]], [B(.66,.1,.03), cuero, [0,.95,.21], [0,0,.7]]], arma:espada(.7,'#b7bdb9')}),
    arquero: persona({ropa:'#4d6d3c', manga:'#38502d', extra:[[K(.37,.72,7), '#3f5c33', [0,1.68,-.04]], [B(.06,.06,.02), '#ffd84d', [-.1,1.47,.23]], [B(.06,.06,.02), '#ffd84d', [.1,1.47,.23]], [C(.1,.1,.6,6), cuero, [.12,1.05,-.28], [0,0,.4]]], otra:[[new T.TorusGeometry(.5,.035,4,9,Math.PI), '#9a6a35', [0,-.5,.1], [0,Math.PI/2,Math.PI/2]]]}),
    bruto: persona({ropa:'#c08a62', manga:'#c08a62', piel:'#c08a62', ancho:1.5, extra:[[B(.98,.3,.66), cuero, [0,.72,0]], [B(.14,.95,.68), '#3a281a', [0,.95,0], [0,0,.7]], [B(.46,.22,.46), '#2e2119', [0,1.34,.02]], [B(.5,.1,.46), '#2e2119', [0,1.68,0]]], arma:[[C(.06,.06,1.5,6), '#6b4a2b', [0,-.5,.5], [1.57,0,0]], [B(.42,.42,.6), '#7e8582', [0,-.5,1.25]]]}),
    jefe: persona({ropa:'#3b4143', manga:'#4b5254', piel:'#30363a', pantalon:'#26292b', cinto:'#d9a441', ancho:1.35, extra:[[C(.31,.35,.5,8), '#2c3235', [0,1.5,0]], [B(.1,.07,.05), '#ff4a22', [-.12,1.5,.33]], [B(.1,.07,.05), '#ff4a22', [.12,1.5,.33]], [K(.1,.6,6), '#e8dfc6', [-.4,1.88,0], [0,0,.6]], [K(.1,.6,6), '#e8dfc6', [.4,1.88,0], [0,0,-.6]], [B(1.15,.24,.66), '#23282a', [0,1.24,0]], [K(.12,.35,5), '#d9a441', [-.52,1.44,0]], [K(.12,.35,5), '#d9a441', [.52,1.44,0]], [B(.95,1.15,.08), '#7c1713', [0,.78,-.42], [.2,0,0]]], arma:[[C(.05,.05,1.7,6), '#4b3322', [0,-.5,.55], [1.57,0,0]], [C(.5,.5,.09,8), acero, [0,-.42,1.25], [0,0,1.57]]]})
  };
  return {unir, B, C, K, E, FORMAS, acero, oscuro, cuero};
};
