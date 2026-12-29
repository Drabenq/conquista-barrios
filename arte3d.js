/* Dibujos del inventario: cada pieza y el retrato del héroe salen de las mismas formas 3D del juego */
window.Arte3D = function () {
  const T = THREE, {vestir} = Piezas3D(), ren = new T.WebGLRenderer({antialias:true, alpha:true, preserveDrawingBuffer:true});
  ren.outputEncoding = T.sRGBEncoding; ren.setPixelRatio(1);
  const mat = new T.MeshLambertMaterial({vertexColors:true}), cam = new T.OrthographicCamera(-1,1,1,-1,.1,50), hechas = new Map();
  const escena = () => { const e = new T.Scene(), s = new T.DirectionalLight('#ffe9c4', 1.15); e.add(new T.HemisphereLight('#f1f5ff','#80705a',.85)); s.position.set(-3,5,6); e.add(s); return e; };
  const una = escena(), dos = escena(), malla = new T.Mesh(new T.BufferGeometry(), mat), hombre = new T.Group(); una.add(malla); dos.add(hombre);
  const GIRO = {arma:[-1.571,0,0], cabeza:[.12,-.55,0], pecho:[.08,-.4,0], piernas:[.05,-.4,0], manos:[.2,-.5,0], pies:[.35,-.75,0]};
  /* Imagen de una pieza para un lugar de w × h casilleros */
  function pieza(o, w, h) {
    const k = [o.f,o.k,o.t,o.r].join(); if (hechas.has(k)) return hechas.get(k);
    const g = vestir({[o.k]:o}, o.k), m = new T.Matrix4(); if (o.k === 'arma') { g.applyMatrix4(m.makeRotationX(-1.571)); g.applyMatrix4(m.makeRotationY(-.5)); g.applyMatrix4(m.makeRotationZ(-.1)); } else g.applyMatrix4(m.makeRotationFromEuler(new T.Euler(...GIRO[o.k])));
    g.computeVertexNormals(); g.computeBoundingBox(); const c = g.boundingBox.getCenter(new T.Vector3()), s = g.boundingBox.getSize(new T.Vector3()); malla.geometry.dispose(); malla.geometry = g;
    const alto = Math.max(s.y, s.x*h/w)*.55, ancho = alto*w/h; Object.assign(cam,{left:-ancho,right:ancho,top:alto,bottom:-alto}); cam.updateProjectionMatrix(); cam.position.set(c.x,c.y,c.z+20); cam.rotation.set(0,0,0);
    ren.setSize(w*92,h*92,false); ren.setClearColor(0,0); ren.render(una,cam); const u = ren.domElement.toDataURL(); hechas.set(k,u); return u;
  }
  let puesto = null;
  function retrato(lienzo, t, giro) {
    if (t.k !== puesto) {
      puesto = t.k; for (const o of hombre.children) o.geometry.dispose(); hombre.clear(); const f = vestir(t.q), pon = (g,x,y,rx,rz=0) => { const m = new T.Mesh(g,mat); m.position.set(x,y,0); m.rotation.set(rx,0,rz); hombre.add(m); };
      pon(f.cuerpo,0,0,0); pon(f.pierna,-.17,.58,.06); pon(f.pierna.clone(),.17,.58,-.1); pon(f.brazoD,-.42,1.13,-.45,-.1); pon(f.brazoI,.42,1.13,-.25,.1);
    }
    hombre.rotation.y = giro; const w = lienzo.width, h = lienzo.height, alto = Math.max(1.32,1.05*h/w); Object.assign(cam,{left:-alto*w/h,right:alto*w/h,top:alto,bottom:-alto}); cam.updateProjectionMatrix(); cam.position.set(0,4.4,14); cam.lookAt(0,1.08,0);
    ren.setSize(w,h,false); ren.setClearColor(0,0); ren.render(dos,cam); const x = lienzo.getContext('2d'); x.clearRect(0,0,w,h); x.drawImage(ren.domElement,0,0);
  }
  return {pieza, retrato};
};
