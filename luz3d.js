/* Luz, materiales y vegetación que comparten el mapa, el combate y los dibujos.
   Todo se genera acá: no hay imágenes para bajar. El detalle se resuelve en la placa de video,
   con dos texturas chicas repetidas, para que el costo por cuadro casi no cambie. */
window.Luz3D = (() => {
  let hecho = null;
  return () => {
  if (hecho) return hecho;
  const T = THREE, N = 256;
  { // sombra suave con 5 lecturas en vez de 17: cada punto gira un poco el patrón y el ojo lo ve parejo
    const k = 'shadowmap_pars_fragment', c = T.ShaderChunk[k], a = c.indexOf('#if defined( SHADOWMAP_TYPE_PCF )'), b = c.indexOf('#elif defined( SHADOWMAP_TYPE_PCF_SOFT )',a); if (a > 0 && b > a) T.ShaderChunk[k] = c.slice(0,a)+`#if defined( SHADOWMAP_TYPE_PCF )
      vec2 tx = vec2(1.)/shadowMapSize*shadowRadius*1.9; float gi = fract(52.9829189*fract(dot(floor(gl_FragCoord.xy),vec2(.06711056,.00583715))))*6.2831853, cg = cos(gi), sg = sin(gi); mat2 rg = mat2(cg,sg,-sg,cg);
      shadow = (texture2DCompare(shadowMap,shadowCoord.xy,shadowCoord.z)+texture2DCompare(shadowMap,shadowCoord.xy+rg*vec2(.52,0.)*tx,shadowCoord.z)+texture2DCompare(shadowMap,shadowCoord.xy+rg*vec2(-.1,.78)*tx,shadowCoord.z)+texture2DCompare(shadowMap,shadowCoord.xy+rg*vec2(-.93,-.22)*tx,shadowCoord.z)+texture2DCompare(shadowMap,shadowCoord.xy+rg*vec2(.25,-1.)*tx,shadowCoord.z))*.2;
    `+c.slice(b); }
  let s0 = 7; const al = () => (s0 = (s0*16807)%2147483647)/2147483647;

  /* ----- Texturas repetibles ----- */
  const ruido = (f,n) => { const g = new Float32Array(f*f).map(al); return (x,y) => { x *= f; y *= f; const i = Math.floor(x), j = Math.floor(y), u = x-i, v = y-j, a = u*u*(3-2*u), b = v*v*(3-2*v), q = (p,r) => g[((r%f+f)%f)*f+(p%f+f)%f]; return (q(i,j)*(1-a)+q(i+1,j)*a)*(1-b)+(q(i,j+1)*(1-a)+q(i+1,j+1)*a)*b; }; };
  const capas = (...l) => { const r = l.map(([f,p]) => [ruido(f),p]), t = l.reduce((a,b) => a+b[1],0); return (x,y) => r.reduce((a,[q,p]) => a+q(x,y)*p,0)/t; };
  const lienzo = (w,h = w) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c,c.getContext('2d',{willReadFrequently:true})]; };
  const repite = (x,y,m,f) => { for (const a of x < m ? [0,N] : x > N-m ? [0,-N] : [0]) for (const b of y < m ? [0,N] : y > N-m ? [0,-N] : [0]) f(x+a,y+b); };
  const gris = f => { const [c,x] = lienzo(N); f(x); const d = x.getImageData(0,0,N,N).data, o = new Float32Array(N*N); for (let i = 0; i < o.length; i++) o[i] = d[i*4]/255; return o; };
  // Pasto visto desde arriba: miles de hojitas, las más claras encima
  const pastoH = gris(x => { x.fillStyle = '#3a3a3a'; x.fillRect(0,0,N,N); x.lineCap = 'round'; for (let i = 0; i < 4200; i++) { const a = al()*N, b = al()*N, g = al()*6.283, l = 4+al()*8, v = 50+(i/4200)*130+al()*60|0; x.strokeStyle = `rgb(${v},${v},${v})`; x.lineWidth = .8+al()*1.1; repite(a,b,14,(p,q) => { x.beginPath(); x.moveTo(p,q); x.quadraticCurveTo(p+Math.cos(g)*l*.6,q+Math.sin(g)*l*.6,p+Math.cos(g+.5)*l,q+Math.sin(g+.5)*l); x.stroke(); }); } });
  // Tierra: grumos, grietas suaves y piedritas
  const gr = capas([6,1],[14,.8],[38,.7],[90,.6]), tierraH = gris(x => { const im = x.createImageData(N,N); for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const v = 60+gr(i/N,j/N)*130, k = (j*N+i)*4; im.data[k] = im.data[k+1] = im.data[k+2] = v; im.data[k+3] = 255; } x.putImageData(im,0,0); for (let i = 0; i < 150; i++) { const a = al()*N, b = al()*N, r = 1+al()*al()*4.5, v = 150+al()*80|0; repite(a,b,8,(p,q) => { x.fillStyle = '#0005'; x.beginPath(); x.ellipse(p+r*.35,q+r*.45,r,r*.8,0,0,7); x.fill(); x.fillStyle = `rgb(${v},${v},${v})`; x.beginPath(); x.ellipse(p,q,r,r*.78,i,0,7); x.fill(); }); } });
  const macro = capas([3,1],[7,.7],[15,.35]), agua = capas([5,1],[11,.6],[23,.35]), dA = new Uint8Array(N*N*4), dB = new Uint8Array(N*N*4);
  { const c8 = v => Math.max(0,Math.min(255,Math.round(v))), q = (h,i,j) => h[((j+N)%N)*N+(i+N)%N]; for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const k = (j*N+i)*4; dA[k] = c8(pastoH[j*N+i]*255); dA[k+1] = c8(tierraH[j*N+i]*255); dA[k+2] = c8((macro(i/N,j/N)-.5)*340+128); dA[k+3] = c8(agua(i/N,j/N)*255); [[pastoH,1.1],[tierraH,1.5]].forEach(([h,f],m) => { dB[k+m*2] = c8(128-(q(h,i+1,j)-q(h,i-1,j))*127*f); dB[k+m*2+1] = c8(128-(q(h,i,j+1)-q(h,i,j-1))*127*f); }); } }
  const datos = (d,w,h,rep) => { const t = new T.DataTexture(d,w,h,T.RGBAFormat); t.magFilter = T.LinearFilter; t.minFilter = T.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 4; if (rep) t.wrapS = t.wrapT = T.RepeatWrapping; t.needsUpdate = true; return t; };
  const tA = datos(dA,N,N,1), tB = datos(dB,N,N,1);

  /* ----- Hojas: 4 × 2 casilleros de 256. En gris claro, el color lo pone cada planta ----- */
  const [hc,h] = lienzo(1024,512), celda = (i,f) => { h.save(); h.beginPath(); h.rect(i%4*256+2,(i>>2)*256+2,252,252); h.clip(); h.translate(i%4*256+128,(i>>2)*256+128); f(); h.restore(); }, g_ = (v,r = 1,g = 1,b = 1) => `rgb(${v*r|0},${v*g|0},${v*b|0})`;
  const hojita = (x,y,l,a,c) => { h.save(); h.translate(x,y); h.rotate(a); h.fillStyle = c; h.beginPath(); h.moveTo(-l,0); h.quadraticCurveTo(0,-l*.62,l,0); h.quadraticCurveTo(0,l*.62,-l,0); h.fill(); h.restore(); };
  const brizna = (x,y,l,a,w,c,cu = .3) => { h.fillStyle = c; h.beginPath(); const ex = x+Math.sin(a)*l, ey = y-Math.cos(a)*l, mx = x+Math.sin(a-cu)*l*.55, my = y-Math.cos(a-cu)*l*.55; h.moveTo(x-w,y); h.quadraticCurveTo(mx-w*.7,my,ex,ey); h.quadraticCurveTo(mx+w*.7,my,x+w,y); h.fill(); };
  celda(0,() => { for (let i = 0; i < 210; i++) { const a = al()*6.283, r = Math.sqrt(al())*104*(.82+.18*Math.sin(a*5)); hojita(Math.cos(a)*r,Math.sin(a)*r,9+al()*8,al()*6.283,g_(165+i/210*62+al()*22)); } });
  celda(1,() => { h.strokeStyle = g_(110,1,.85,.7); h.lineWidth = 5; h.beginPath(); h.moveTo(-122,0); h.lineTo(112,0); h.stroke(); for (let i = 0; i < 330; i++) { const t = al(), x = -120+t*236, l = (62-Math.abs(t-.35)*52)*(.6+al()*.5), s = i%2 ? 1 : -1; h.strokeStyle = g_(140+i/330*80+al()*30); h.lineWidth = 2.6; h.beginPath(); h.moveTo(x,0); h.quadraticCurveTo(x+l*.35,s*l*.7,x+l*.75,s*l*1.35); h.stroke(); } });
  celda(2,() => { for (let i = 0; i < 46; i++) { const x = (al()-.5)*190; brizna(x,126,90+al()*130*(1-Math.abs(x)/170),x/260+(al()-.5)*.5,4+al()*3,g_(115+i/46*110+al()*25),(al()-.5)*.8); } });
  celda(3,() => { for (let i = 0; i < 26; i++) { const x = (al()-.5)*200, l = 175+al()*55, a = x/900+(al()-.5)*.16; brizna(x,126,l,a,2.4,g_(150+al()*40),.05); const ex = x+Math.sin(a)*l, ey = 126-Math.cos(a)*l; for (let k = 0; k < 7; k++) for (const s of [-1,1]) hojita(ex-Math.sin(a)*k*7+s*4,ey+k*7,7.5,-1.57+s*.5+a,g_(200+al()*55)); h.strokeStyle = g_(215); h.lineWidth = 1.2; for (let k = -2; k < 3; k++) { h.beginPath(); h.moveTo(ex,ey+6); h.lineTo(ex+k*6,ey-20); h.stroke(); } } });
  celda(4,() => { for (let i = 0; i < 30; i++) { const x = (al()-.5)*180; brizna(x,126,80+al()*90,x/300+(al()-.5)*.5,4,g_(110+al()*80),(al()-.5)*.6); } for (let i = 0; i < 9; i++) { const x = (al()-.5)*190, y = -60+al()*110, c = [[1,.95,.9],[1,.82,.25],[1,.45,.4]][i%3]; for (let k = 0; k < 6; k++) hojita(x+Math.cos(k*1.05)*9,y+Math.sin(k*1.05)*9,9,k*1.05,g_(255,...c)); h.fillStyle = '#f2c53a'; h.beginPath(); h.arc(x,y,5,0,7); h.fill(); } });
  h.fillStyle = '#fff'; h.fillRect(768,256,256,256);
  const hd = h.getImageData(0,0,1024,512).data, hs = new Uint8Array(hd.length); for (let i = 0; i < hd.length; i += 4) { const a = hd[i+3], v = a > 8 ? 1 : 0; hs[i] = v ? hd[i] : 165; hs[i+1] = v ? hd[i+1] : 165; hs[i+2] = v ? hd[i+2] : 165; hs[i+3] = a; }
  const hojas = datos(hs,1024,512); hojas.encoding = T.sRGBEncoding; hc.width = 1; const uvDe = i => [i%4/4+.003,(i>>2)/2+.006,(i%4+1)/4-.003,((i>>2)+1)/2-.006], BL = [.87,.75];

  /* ----- Geometría: cantos redondeados, normales suaves y sombra propia ya calculada ----- */
  const LADRILLO = new Set(['#d9d4c1','#c3bda8','#a39f95','#8d897f','#7f7b72','#bdb8ab','#9a9284','#77736b','#8a867c','#6d6961']), TEJA = new Set(['#a5332a','#8f4c31','#8a4a30']), PAJA = new Set(['#b98b56','#d3a94e','#e6c26a']), MADERA = new Set(['#6b4729','#6b4a2b','#7a5430','#8a6238','#a87a48','#6b4a2f','#8a5a2f','#8a5c30','#a8743c','#9a6a35','#9a6a38','#8a683f','#7a5a3a','#8a5a30','#7a4f2a','#5d3f25','#a98c5c','#8f5a2c','#7a4a24']);
  const PIEDRA = new Set(['#8d887c','#aaa597','#79756a','#665750','#7d6b62','#a39e90','#75675a','#83735f','#6a5c4e','#8f7f6b','#6c7166','#5b6056','#7a8073','#838a7b','#6a5848','#7d6a57','#57483b','#6d7266','#494e46','#8b867a','#a9a496']);
  const tipoDe = c => { c = String(c).toLowerCase(); if (LADRILLO.has(c)) return 1; if (TEJA.has(c)) return 2; if (PAJA.has(c)) return 3; if (MADERA.has(c)) return 4; if (PIEDRA.has(c)) return 5; const r = parseInt(c.slice(1,3),16), g = parseInt(c.slice(3,5),16), b = parseInt(c.slice(5,7),16), m = Math.max(r,g,b); return c.length === 7 && m > 95 && m-Math.min(r,g,b) < 34 && g >= r && b >= r-4 && c !== '#ffffff' || c === '#d9a441' || c === '#e6b83a' || c === '#b58a34' ? 6 : 0; }; // 6 = metal
  const caja = (w,h,d) => { const m = Math.min(w,h,d), r = Math.min(.13,m*.28); if (m < .09 || Math.max(w,h,d) > 7) return new T.BoxGeometry(w,h,d); // caja con cantos biselados
    const X = w/2, Y = h/2, Z = d/2, p = [], q = (...v) => { const [a,b,c,e] = v; const n = [(b[1]-a[1])*(c[2]-a[2])-(b[2]-a[2])*(c[1]-a[1]),(b[2]-a[2])*(c[0]-a[0])-(b[0]-a[0])*(c[2]-a[2]),(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])], f = n[0]*a[0]+n[1]*a[1]+n[2]*a[2] < 0; const t = e ? [[a,b,c],[a,c,e]] : [[a,b,c]]; for (const [i,j,k] of t) p.push(...i,...(f ? k : j),...(f ? j : k)); };
    for (const s of [-1,1]) { q([s*X,-Y+r,-Z+r],[s*X,Y-r,-Z+r],[s*X,Y-r,Z-r],[s*X,-Y+r,Z-r]); q([-X+r,s*Y,-Z+r],[X-r,s*Y,-Z+r],[X-r,s*Y,Z-r],[-X+r,s*Y,Z-r]); q([-X+r,-Y+r,s*Z],[X-r,-Y+r,s*Z],[X-r,Y-r,s*Z],[-X+r,Y-r,s*Z]); for (const u of [-1,1]) { q([s*X,u*(Y-r),-Z+r],[s*(X-r),u*Y,-Z+r],[s*(X-r),u*Y,Z-r],[s*X,u*(Y-r),Z-r]); q([s*X,-Y+r,u*(Z-r)],[s*(X-r),-Y+r,u*Z],[s*(X-r),Y-r,u*Z],[s*X,Y-r,u*(Z-r)]); q([-X+r,s*Y,u*(Z-r)],[-X+r,s*(Y-r),u*Z],[X-r,s*(Y-r),u*Z],[X-r,s*Y,u*(Z-r)]); for (const o of [-1,1]) q([s*X,u*(Y-r),o*(Z-r)],[s*(X-r),u*Y,o*(Z-r)],[s*(X-r),u*(Y-r),o*Z]); } }
    const g = new T.BufferGeometry(); g.setAttribute('position',new T.Float32BufferAttribute(p,3)); return g; };
  const roca = (R,p) => { const g = new T.IcosahedronGeometry(R,R > .9 ? 3 : 1), a = g.attributes.position, v = new T.Vector3(), k = p[0]*3.1+p[1]*1.7+p[2]*2.3, c = [0,1,2,3,4,5,6,7,8].map(i => new T.Vector3(Math.sin(k+i*2.4),Math.cos(k*1.3+i*1.9)*.8+.15,Math.sin(k*.7+i*3.7)).normalize()); // se le cortan caras, como a una piedra partida
    for (let i = 0; i < a.count; i++) { v.fromBufferAttribute(a,i).normalize(); let m = 1.12; for (const [j,q] of c.entries()) { const d = v.dot(q); if (d > .05) m = Math.min(m,(.78+(j%3)*.1)/d); } v.multiplyScalar(R*m*(1+.05*Math.sin(v.x*9+k)*Math.cos(v.z*8-k))); a.setXYZ(i,v.x,v.y,v.z); } return g; };
  const va = new T.Vector3(), vb = new T.Vector3(), vn = new T.Vector3();
  function normales(pos,cosA) { // suaviza solo entre caras con poco ángulo: el cilindro queda redondo y la caja conserva el canto
    const n = pos.length/9, fn = [], pq = new Map(), o = new Float32Array(pos.length); for (let i = 0; i < n; i++) { const k = i*9; va.set(pos[k+3]-pos[k],pos[k+4]-pos[k+1],pos[k+5]-pos[k+2]); vb.set(pos[k+6]-pos[k],pos[k+7]-pos[k+1],pos[k+8]-pos[k+2]); vn.crossVectors(va,vb); const l = vn.length()||1; fn.push([vn.x/l,vn.y/l,vn.z/l,l]); for (let j = 0; j < 3; j++) { const q = Math.round(pos[k+j*3]*400)+','+Math.round(pos[k+j*3+1]*400)+','+Math.round(pos[k+j*3+2]*400); (pq.get(q) || pq.set(q,[]).get(q)).push(i*3+j); } }
    for (const l of pq.values()) for (const a of l) { const f = fn[a/3|0]; let x = 0, y = 0, z = 0; for (const b of l) { const g = fn[b/3|0]; if (f[0]*g[0]+f[1]*g[1]+f[2]*g[2] > cosA) { x += g[0]*g[3]; y += g[1]*g[3]; z += g[2]*g[3]; } } const d = Math.hypot(x,y,z)||1; o[a*3] = x/d; o[a*3+1] = y/d; o[a*3+2] = z/d; } return o; }
  const col = new T.Color(), mm = new T.Matrix4();
  function unir(partes) {
    const P = [], V = [], Cc = [], M = [];
    for (let [g,c,p = [0,0,0],r = [0,0,0]] of partes) { const mt = tipoDe(c); if (mt === 5 && g.type === 'IcosahedronGeometry' && g.parameters.radius > .3) g = roca(g.parameters.radius,p); const h = g.index ? g.toNonIndexed() : g.clone(); h.applyMatrix4(mm.compose(new T.Vector3(...p),new T.Quaternion().setFromEuler(new T.Euler(...r)),new T.Vector3(1,1,1)));
      const a = h.attributes.position.array, n = normales(a,mt === 5 ? .93 : .55); col.set(c).convertSRGBToLinear(); for (let i = 0; i < a.length; i += 3) { P.push(a[i],a[i+1],a[i+2]); V.push(n[i],n[i+1],n[i+2]); Cc.push(col.r,col.g,col.b); M.push(mt); } h.dispose(); }
    const o = new T.BufferGeometry(); o.setAttribute('position',new T.Float32BufferAttribute(P,3)); o.setAttribute('normal',new T.Float32BufferAttribute(V,3)); o.setAttribute('color',new T.Float32BufferAttribute(Cc,3)); o.setAttribute('mt',new T.Float32BufferAttribute(M,1)); return o;
  }
  /* Planta: partes macizas + tarjetas de hojas [casillero, centro, derecha, arriba, normal, color, sombra abajo] */
  function planta(macizo,tarjetas) {
    const g = macizo.length ? unir(macizo) : null, P = g ? [...g.attributes.position.array] : [], V = g ? [...g.attributes.normal.array] : [], Cc = g ? [...g.attributes.color.array] : [], M = g ? [...g.attributes.mt.array] : [], U = []; for (let i = 0; i < P.length/3; i++) U.push(...BL); g?.dispose();
    for (const [k,c,d,u,n,co,ba = 1] of tarjetas) { const [u0,v0,u1,v1] = uvDe(k); col.set(co).convertSRGBToLinear(); for (const [a,b] of [[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]]) { P.push(c[0]+d[0]*a+u[0]*b,c[1]+d[1]*a+u[1]*b,c[2]+d[2]*a+u[2]*b); V.push(...n); const s = b < 0 ? ba : 1; Cc.push(col.r*s,col.g*s,col.b*s); U.push(a < 0 ? u0 : u1,b < 0 ? v1 : v0); M.push(-1); } }
    const o = new T.BufferGeometry(); o.setAttribute('position',new T.Float32BufferAttribute(P,3)); o.setAttribute('normal',new T.Float32BufferAttribute(V,3)); o.setAttribute('color',new T.Float32BufferAttribute(Cc,3)); o.setAttribute('uv',new T.Float32BufferAttribute(U,2)); o.setAttribute('mt',new T.Float32BufferAttribute(M,1)); return o;
  }
  // Copa: manojos de hojas repartidos sobre varias bolas; la normal sale del centro y por eso la luz la modela como un volumen
  function copa(bolas,n,t,cs,centro) { const l = [], tot = bolas.reduce((a,b) => a+b[3]*b[3],0); for (const [x,y,z,r] of bolas) { const m = Math.round(n*r*r/tot); for (let i = 0; i < m; i++) { const w = 1-2*(i+.5)/m*.86, a = i*2.39996+x, q = Math.sqrt(1-w*w), nx = Math.cos(a)*q, ny = w, nz = Math.sin(a)*q, e = r*(.72+al()*.3), px = x+nx*e, py = y+ny*e, pz = z+nz*e; if (bolas.some(b => b[0] !== x && Math.hypot(px-b[0],py-b[1],pz-b[2]) < b[3]*.6)) continue;
      const g = al()*6.283, tx = Math.abs(ny) > .8 ? [1,0,0] : [-nz,0,nx], L = Math.hypot(...tx), d = tx.map(v => v/L), u = [ny*d[2]-nz*d[1],nz*d[0]-nx*d[2],nx*d[1]-ny*d[0]], k = t*(.8+al()*.45), ca = Math.cos(g)*k, sa = Math.sin(g)*k, sx = px-centro[0], sy = py-centro[1], sz = pz-centro[2], sl = Math.hypot(sx,sy,sz)||1, hh = Math.max(0,Math.min(1,(py-centro[2+1])/centro[4])); const nn = [(sx/sl)*.75+nx*.35,(sy/sl)*.75+ny*.35+.25,(sz/sl)*.75+nz*.35], nl = Math.hypot(...nn);
      const c0 = new T.Color(cs[0]).lerp(new T.Color(cs[1]),Math.min(1,hh*.9+al()*.25)).multiplyScalar(.8+hh*.34); l.push([0,[px,py,pz],[0,1,2].map(j => d[j]*ca+u[j]*sa),[0,1,2].map(j => -d[j]*sa+u[j]*ca),nn.map(v => v/nl),'#'+c0.getHexString()]); } } return l; }
  const roble = (cs = ['#35591f','#7fa83f'],e = 1) => { const b = [[0,6*e,0,2.5*e],[1.7*e,6.3*e,.7*e,1.9*e],[-1.6*e,6.5*e,.5*e,1.9*e],[.2*e,7.9*e,-.2*e,1.9*e],[-.3*e,5.9*e,-1.5*e,1.8*e]]; return planta([[new T.CylinderGeometry(.3*e,.55*e,4.4*e,8),'#6b4729',[0,2.2*e,0]],[new T.CylinderGeometry(.13*e,.2*e,2.4*e,5),'#6b4729',[.8*e,4.5*e,.2*e],[0,0,-.7]],[new T.CylinderGeometry(.13*e,.2*e,2.4*e,5),'#6b4729',[-.8*e,4.6*e,.2*e],[0,0,.7]],...[0,1,2].map(i => [new T.ConeGeometry(.3*e,1*e,4),'#5d3f25',[Math.sin(i*2.1)*.45*e,.25*e,Math.cos(i*2.1)*.45*e],[Math.cos(i*2.1)*-.6,0,Math.sin(i*2.1)*.6]]),[new T.IcosahedronGeometry(2.1*e,2),cs[2]||'#3a5c24',[0,6.4*e,0]]],copa(b,74,1.2*e,cs,[0,5.6*e,0,4.2*e,5.2*e])); };
  const pino = (e = 1) => { const l = [], pisos = [[2.6,2.9,9],[4,2.5,8],[5.4,2.05,7],[6.8,1.6,6],[8.1,1.15,5],[9.3,.7,4]]; for (const [i,[y,r,n]] of pisos.entries()) for (let k = 0; k < n; k++) { const a = k/n*6.283+i*.5, c = Math.cos(a), s = Math.sin(a), ca = .3+al()*.12, L = r*(.9+al()*.2)*e; l.push([1,[c*L*.52,y*e-L*ca*.5+.3*e,s*L*.52],[c*L*.55,-L*ca*.55,s*L*.55],[-s*r*.34*e,.1*e*(k%2-.5),c*r*.34*e],[c*.5,.8,s*.5],['#284d2c','#315c31','#3b6a37','#467a3e','#558c48','#66a054'][i]]); } return planta([[new T.CylinderGeometry(.16*e,.42*e,9.4*e,7),'#5d3f25',[0,4.7*e,0]],[new T.ConeGeometry(1.5*e,7.4*e,7),'#1d3a22',[0,6*e,0]],[new T.ConeGeometry(.26*e,1.7*e,5),'#5f974c',[0,10.2*e,0]]],l); };
  const mata = (k,an,alt,n,co,ba = .5) => planta([],Array.from({length:n},(_,i) => [k,[i*.3,alt*.44,-.2-i*.3],[an/2,0,0],[0,alt*.46,-alt*.3],[0,1,0],co,ba])); // la cámara no gira: alcanza con una tarjeta apenas recostada
  const arbusto = (cs,e = 1) => copa([[0,.55*e,0,.62*e],[.5*e,.42*e,.25*e,.45*e],[-.45*e,.42*e,.2*e,.45*e]],22,.36*e,cs,[0,.2*e,0,.1*e,1.1*e]);

  /* ----- Materiales ----- */
  const u = {uT:{value:0}, tA:{value:tA}, tB:{value:tB}, uSol:{value:new T.Vector3(.4,.8,.4)}, uSolC:{value:new T.Color(1,.9,.7)}, uCielo:{value:new T.Color(.6,.75,.9)}, uNoche:{value:0}};
  const nuevas = () => ({...u, uSol:{value:u.uSol.value.clone()}, uSolC:{value:u.uSolC.value.clone()}, uCielo:{value:u.uCielo.value.clone()}, uNoche:{value:0}});
  const NIEBLA = '#ifdef USE_FOG\n float fF = smoothstep(fogNear,fogFar,vFogDepth); vec3 fD = normalize(vM-cameraPosition); gl_FragColor.rgb = mix(gl_FragColor.rgb, mix(fogColor, uSolC*.9, pow(max(dot(fD,uSol),0.),6.)*.5), fF);\n#endif';
  const PARS = 'uniform sampler2D tA; uniform sampler2D tB; uniform vec3 uSol; uniform vec3 uSolC; uniform vec3 uCielo; uniform float uT; uniform float uNoche; varying vec3 vM;\n';
  function objeto(U = u, {viento = 0, hoja = false, ...op} = {}) { // sirve para todo lo que no es suelo
    const m = new T.MeshLambertMaterial({vertexColors:true, ...(hoja ? {map:hojas, alphaTest:.36, side:T.DoubleSide} : {}), ...op}); m.defines = {...(hoja ? {HOJA:1} : {}),...(viento ? {VIENTO:viento.toFixed(3)} : {})};
    m.onBeforeCompile = s => { Object.assign(s.uniforms,U);
      s.vertexShader = 'uniform float uT; attribute float mt; varying vec3 vM; varying vec3 vL; varying vec3 vLN; varying float vMt; varying float vTi;\n'+s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
        vL = position; vLN = normal; vMt = mt; vTi = .5; vec4 wP = vec4(transformed,1.);
        #ifdef USE_INSTANCING
          vec3 iP = instanceMatrix[3].xyz; vTi = fract(sin(dot(floor(iP.xz*4.),vec2(12.9898,78.233)))*43758.5453);
          #ifdef VIENTO
            float vf = iP.x*.13+iP.z*.09, vk = max(0.,transformed.y)*VIENTO; transformed.x += (sin(uT*1.5+vf)+.4*sin(uT*3.7+vf*2.+transformed.z))*vk; transformed.z += cos(uT*1.2+vf+transformed.x*.4)*vk*.6;
          #endif
          wP = instanceMatrix*vec4(transformed,1.);
        #endif
        vM = (modelMatrix*wP).xyz;`);
      s.fragmentShader = PARS+`varying vec3 vL; varying vec3 vLN; varying float vMt; varying float vTi; float azr(vec2 p){ return fract(sin(dot(p,vec2(41.3,289.1)))*4375.85); }\n`+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
        float mT = floor(vMt+.5), oc = mix(.58,1.,smoothstep(0.,1.5,vM.y)); vec3 an = abs(vLN);
        #ifdef HOJA
          if (mT < -.5) { float t = vTi-.5; diffuseColor.rgb *= vec3(1.+t*.34,1.+t*.16,1.-t*.2); oc = mix(oc,1.,.5); }
        #endif
        vec2 q = an.y > .7 ? vL.xz : an.x > an.z ? vL.zy : vL.xy;
        if (mT > -.5) { vec4 dt = texture2D(tA,q*.31+vTi); float g = mix(dt.g,dt.b,.35); diffuseColor.rgb *= .78+g*.46;
          if (mT > .5) {
            if (mT < 1.5) { float f = floor(q.y/.56); vec2 b = vec2(q.x/1.15+mod(f,2.)*.5,q.y/.56), c = fract(b); float j = smoothstep(0.,.07,c.x)*smoothstep(1.,.93,c.x)*smoothstep(0.,.13,c.y)*smoothstep(1.,.87,c.y); diffuseColor.rgb *= mix(.55,.86+.3*azr(floor(b)),j); }
            else if (mT < 2.5) { float al = an.y > .96 ? vL.z : vL.y; float f = floor(al/.34); vec2 b = vec2((an.x > an.z ? vL.z : vL.x)/.42+mod(f,2.)*.5,al/.34), c = fract(b); diffuseColor.rgb *= (.5+.62*smoothstep(0.,.55,c.y))*(.8+.36*azr(floor(b)))*(.82+.18*smoothstep(0.,.12,c.x)); }
            else if (mT < 3.5) { float a = atan(vL.x,vL.z)*9.; float k = texture2D(tA,vec2(a*.12,vL.y*.05)).r, f = fract(vL.y/.62); diffuseColor.rgb *= (.62+k*.8)*(.74+.3*f); }
            else if (mT < 4.5) { vec2 w = an.y > .7 ? vL.xz : vec2(vL.y,an.x > an.z ? vL.z : vL.x); float k = texture2D(tA,vec2(w.x*.05,w.y*.9)).g, c = fract(w.y/.42); diffuseColor.rgb *= (.66+k*.7)*(.72+.28*smoothstep(0.,.08,c)); }
            else if (mT < 5.5) { vec4 r = texture2D(tA,q*.13+vTi); diffuseColor.rgb *= .72+r.b*.5; float mu = smoothstep(.62,.95,vLN.y)*smoothstep(.45,.7,r.b); diffuseColor.rgb = mix(diffuseColor.rgb,vec3(.13,.2,.06),mu*.38); }
          } }
        diffuseColor.rgb *= oc;`).replace('#include <normal_fragment_begin>',`#include <normal_fragment_begin>
        #ifdef HOJA
          if (vMt < -.5) normal = normalize(vNormal);
        #endif`).replace('#include <output_fragment>',`
        #if NUM_DIR_LIGHTS > 0
          vec3 oV = normalize(vViewPosition), oL = directionalLights[0].direction; float nv = max(dot(normal,oV),0.);
          #ifdef HOJA
            if (vMt < -.5) outgoingLight += diffuseColor.rgb*directionalLights[0].color*(max(dot(-normal,oL),0.)*.3+pow(max(dot(-oV,oL),0.),3.)*.5);
          #endif
          if (mT > -.5) outgoingLight += uCielo*pow(1.-nv,3.)*(mT > 5.5 ? .5 : .16)*oc;
          if (mT > 5.5) outgoingLight += directionalLights[0].color*pow(max(dot(normal,normalize(oV+oL)),0.),42.)*1.3+uCielo*diffuseColor.rgb*(.25+.5*max(0.,normal.y));
        #endif
        #include <output_fragment>`).replace('#include <fog_fragment>',NIEBLA); };
    m.customProgramCacheKey = () => 'obj'+(hoja ? 'h' : '')+viento; return m;
  }
  function suelo(U = u,{liviano,firme,...op} = {}) { // 'firme' deja los dibujos derechos: rieles, baldosas // pone relieve, brillo y grano al suelo pintado según el color que tenga
    const m = new T.MeshLambertMaterial(op); m.defines = {...(liviano ? {LIVIANO:1} : {}),...(firme ? {FIRME:1} : {})}; m.onBeforeCompile = s => { Object.assign(s.uniforms,U);
      s.vertexShader = 'varying vec3 vM;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n vM = (modelMatrix*vec4(transformed,1.)).xyz;');
      s.fragmentShader = PARS+s.fragmentShader.replace('#include <map_fragment>',`
        #if defined(FIRME) && defined(USE_MAP)
          diffuseColor *= texture2D(map,vUv);
        #elif defined(USE_MAP)
          vec2 bo = smoothstep(vec2(0.),vec2(.04),vUv)*smoothstep(vec2(1.),vec2(.96),vUv); vec4 on = texture2D(tA,vM.xz/7.3); diffuseColor *= texture2D(map,vUv+(vec2(on.a,on.g)-.5)*.036*bo.x*bo.y);
        #endif`).replace('#include <color_fragment>',`#include <color_fragment>
        vec3 c0 = diffuseColor.rgb; vec2 p1 = vM.xz/4.6, p2 = vec2(vM.x*.8+vM.z*.6,vM.z*.8-vM.x*.6)/11.7; vec4 a1 = texture2D(tA,p1);
#ifdef LIVIANO
 vec4 a2 = a1.gbra*.4+.3;
#else
 vec4 a2 = texture2D(tA,p2);
#endif
 vec4 a3 = texture2D(tA,vM.xz/63.);
        float ag = smoothstep(.04,.12,c0.b-c0.r), ve = smoothstep(-.03,.06,c0.g-c0.r), pa = smoothstep(4.2,7.,c0.r/max(c0.b,.01))*(1.-ve), vg = max(ve,pa)*(1.-ag);
        float al = mix(mix(a1.g,a2.g,.4),mix(a1.r,a2.r,.45),vg); diffuseColor.rgb *= mix(.55,1.5,al)*mix(.74,1.24,a3.b); diffuseColor.rgb *= mix(vec3(.86,.85,.82),mix(vec3(.84,.86,.64),vec3(.95,.9,.8),pa),vg);
        diffuseColor.rgb = mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.16,1.04,.72),vg*smoothstep(.5,.8,a2.b)*.8);
        diffuseColor.rgb = mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.72,.7,.66),(1.-vg)*(1.-ag)*smoothstep(.55,.85,a2.b)*.6);
        vec2 nF; vec4 w1, w2; if (ag > .5) { w1 = texture2D(tA,vM.xz/9.+vec2(uT*.02,uT*.011)); w2 = texture2D(tA,vM.zx/5.3-vec2(uT*.017,-uT*.023)); float d = w1.a+w2.a-1.; nF = vec2(w1.a-texture2D(tA,vM.xz/9.+vec2(uT*.02+.012,uT*.011)).a,w2.a-texture2D(tA,vM.zx/5.3-vec2(uT*.017-.012,-uT*.023)).a)*3.4; diffuseColor.rgb = mix(vec3(.016,.07,.085),vec3(.04,.15,.16),clamp(.5+d*.9,0.,1.)); }
        else { vec4 b1 = texture2D(tB,p1), bb;
#ifdef LIVIANO
 bb = b1*2.-1.;
#else
 bb = b1+texture2D(tB,p2)-1.;
#endif
  nF = mix(bb.zw,bb.xy,vg)*mix(.9,.75,vg); }`).replace('#include <normal_fragment_begin>',`#include <normal_fragment_begin>
        normal = normalize((viewMatrix*vec4(normalize(vec3(nF.x,1.,nF.y)),0.)).xyz);`).replace('#include <output_fragment>',`
        #if NUM_DIR_LIGHTS > 0
          if (ag > .5) { vec3 oV = normalize(vViewPosition), oL = directionalLights[0].direction; float fr = .06+.94*pow(1.-max(dot(normal,oV),0.),4.); outgoingLight = mix(outgoingLight,uCielo*.85,clamp(fr,0.,.75)); outgoingLight += directionalLights[0].color*(pow(max(dot(normal,normalize(oV+oL)),0.),90.)*1.6+pow(clamp(1.-abs(w1.a-w2.a)*7.,0.,1.),3.)*.03*smoothstep(.4,.7,a3.b)); }
        #endif
        #include <output_fragment>`).replace('#include <fog_fragment>',NIEBLA); }; m.customProgramCacheKey = () => 'suelo'; return m;
  }
  // Halo de luz para fuegos y ventanas
  const [lc,l2] = lienzo(64); { const g = l2.createRadialGradient(32,32,0,32,32,32); g.addColorStop(0,'rgba(255,214,140,1)'); g.addColorStop(.25,'rgba(255,160,70,.5)'); g.addColorStop(1,'rgba(255,120,40,0)'); l2.fillStyle = g; l2.fillRect(0,0,64,64); } const tH = new T.CanvasTexture(lc);
  const halo = () => new T.MeshBasicMaterial({map:tH,transparent:true,blending:T.AdditiveBlending,depthWrite:false,fog:false});
  return hecho = {u,nuevas,objeto,suelo,halo,hojas,unir,caja,planta,copa,roble,pino,mata,arbusto};
  };
})();
