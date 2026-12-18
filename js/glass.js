/* Glass Cubes version 2: misted pane that can be wiped clear, and telescoping glass doors. WebGL2, no libraries. */
(function () {
  const HEAD = `#version 300 es
precision highp float; out vec4 o; uniform vec2 R,sA,sB; uniform float T,D; uniform sampler2D A,B,K;
float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
vec2 cov(vec2 q,vec2 s,float z,float fy){float a=R.x/R.y,b=s.x/s.y;vec2 k=a>b?vec2(1.,b/a):vec2(a/b,1.);return (q-.5)*k*z+vec2(.5,mix(.5*k.y*z,1.-.5*k.y*z,fy));}`;
  const FOG = HEAD + `
uniform float prot,wide; uniform vec2 P;
vec3 ph(vec2 q,float l){return 1.08*textureLod(A,cov(q,sA,.84,.42)+vec2(-.078,0.)+P*.003,l).rgb;}
vec3 beads(vec2 p,float s,float seed,float dens){ // xy offset, z cover
  vec2 g=p/s,c=floor(g),f=fract(g)-.5;vec3 r=vec3(0.);
  float a=h1(c+seed),b=h1(c+seed+7.1),e=h1(c+seed+3.7);if(a>dens)return r;
  vec2 o2=(vec2(b,e)-.5)*.5;float life=fract(T*.03*(.5+b)+e);float rad=(.10+.2*e)*smoothstep(0.,.15,life)*smoothstep(1.,.9,life);
  vec2 v=(f-o2)*vec2(1.,.86);float d=length(v);if(d<rad){r.xy=v/rad;r.z=smoothstep(rad,rad*.82,d);}return r;}
vec3 runs(vec2 p,float s,float seed){ // sliding drops, z cover; trail in length of xy when z<0
  vec2 g=vec2(p.x/s,p.y/(s*9.));float col=floor(g.x),n=h1(vec2(col,seed));if(n>.42)return vec3(0.);
  float t=T*(.05+.06*n)+n*9.,cy=floor(g.y-t),k=h1(vec2(col,cy+seed));
  float fy=fract(g.y-t),x=fract(g.x)-.5-(k-.5)*.4-sin(p.y*.02/D+k*6.)*.06;
  vec2 v=vec2(x,(fy-.8)*9.);float d=length(v*vec2(1.,.8)),rad=.17+.08*k;
  if(d<rad)return vec3(v/rad,smoothstep(rad,rad*.8,d));
  if(fy<.8&&abs(x)<.085)return vec3(0.,0.,-smoothstep(.085,.05,abs(x))*smoothstep(.25,.8,fy));
  return vec3(0.);}
void main(){
  vec2 p=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y),q=p/R;
  vec2 e=vec2(1.5/384.,0.);float m=texture(K,q).r;
  vec2 gr=vec2(texture(K,q+e).r-texture(K,q-e).r,texture(K,q+e.yx*1.6).r-texture(K,q-e.yx*1.6).r);
  float keep=wide>.5?smoothstep(.56,.40,q.x)*smoothstep(.10,.2,q.y):smoothstep(.30,.42,q.y);m*=1.-keep*prot;
  float clr=smoothstep(.25,.62,m);
  vec3 b1=beads(p,26.*D,1.,.55),b2=beads(p+9.*D,13.*D,5.,.6),r1=runs(p,34.*D,2.);
  vec2 off=b1.xy*b1.z+b2.xy*b2.z*.7+r1.xy*max(r1.z,0.);float cov2=max(max(b1.z,b2.z),max(r1.z,0.));
  cov2*=1.-clr*.55;clr=max(clr,max(-r1.z,0.)*(1.-keep*.8));
  vec3 s=ph(q+off*cov2*vec2(.05,.07)-gr*.05,0.);
  vec3 f=vec3(0.);float a=h1(p)*6.28;for(int i=0;i<8;i++){float rr=sqrt((float(i)+.5)/8.)*46.*D;a+=2.4;f+=ph(q+vec2(cos(a),sin(a))*rr/R,4.6);}f/=8.;
  f=mix(f,vec3(.93,.975,1.),mix(.46,.88,keep))+(h1(p+3.)-.5)*.025;
  vec3 c=mix(f,s*1.03,max(clr,cov2*(1.-keep*.85)));
  c+=cov2*(1.-keep*.85)*(smoothstep(.75,.1,length(off-vec2(-.35,-.45)))*.35-smoothstep(.5,1.,length(off))*.10);
  c+=clamp(dot(gr,vec2(-.5,-.8)),-.35,.6)*.28*(1.-keep);
  o=vec4(c,1.);}`;
  const DOORS = HEAD + `
uniform float X,op,fin,zm,foc;uniform vec2 P;
vec3 bg(vec2 p,float l){vec2 q=p/R;return mix(textureLod(A,cov(q,sA,zm,foc)+P*.01,l).rgb,textureLod(B,cov(q,sB,zm,foc)+P*.01,l).rgb,X);}
vec3 pane(vec2 p,float x0){
  float w=17.*D,x=p.x-x0,k=floor(x/w)+.5,u=fract(x/w)-.5;
  if(fin<.5||(fin>2.5&&fin<3.5)){vec3 c=bg(vec2(x0+(k-u*4.4)*w,p.y+sin(u*6.)*3.*D),1.3);c*=.86+.26*cos(u*6.28);c+=smoothstep(.08,0.,abs(u+.28))*.2;
    return fin>2.5?c*vec3(.92,.62,.36)+vec3(.07,.035,.01):c*vec3(.94,1.,1.02)+.04;}
  if(fin<1.5||fin>3.5){vec3 c=vec3(0.);float a=h1(p)*6.28;for(int i=0;i<12;i++){float r=sqrt((float(i)+.5)/12.)*32.*D;a+=2.4;c+=bg(p+vec2(cos(a),sin(a))*r,3.6);}return mix(c/12.,fin>3.5?vec3(.60,.88,1.):vec3(.95,.985,1.),.34);}
  return bg(p+vec2(5.,3.)*D,1.)*vec3(.40,.46,.53)+.03;}
void main(){vec2 p=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y);vec3 c=bg(p,0.);float q=R.x*.25;
  // four leaves: outer pair on the back track, inner pair on the front track
  for(int t=0;t<2;t++){for(int s=0;s<2;s++){
    float dir=s==0?-1.:1.,base=s==0?(t==0?0.:q):(t==0?3.*q:2.*q);
    float x0=base+dir*op*(t==0?1.02*q:2.02*q);
    float d=max(x0-p.x,p.x-(x0+q));
    if(d>0.)c*=1.-.28*smoothstep(26.*D,0.,d)*step(op,.999);
    else{c=pane(p,x0);float v=(p.x-x0)/q-p.y/R.y*.7+op*1.2;c+=(smoothstep(.16,.12,abs(v+.1))+smoothstep(.05,.02,abs(v-.22)))*.10;
      float e=min(-d,min(p.y,R.y-p.y));c=mix(c,vec3(.035,.045,.07)+.25*smoothstep(1.8*D,0.,abs(e-4.*D)),smoothstep(11.*D,10.*D,e));
      float hx=s==0?x0+q-28.*D:x0+28.*D;if(t==1){vec2 h=abs(p-vec2(hx,R.y*.52))-vec2(4.,66.)*D;c=mix(c,vec3(.78,.5,.34)+.3*smoothstep(3.*D,0.,abs(p.x-hx+1.5*D)),smoothstep(1.,-1.,max(h.x,h.y)));}}
  }}
  o=vec4(c,1.);}`;

  window.GlassGL2 = function (cv, kind) {
    const gl = cv.getContext("webgl2", { alpha: false, antialias: false, powerPreference: "high-performance" }); if (!gl) return null;
    const sh = (t, s) => { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(x)); return x; };
    const pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, "#version 300 es\nvoid main(){gl_Position=vec4(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.,0.,1.);}"));
    gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, kind === "fog" ? FOG : DOORS)); gl.linkProgram(pr); if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return null;
    gl.useProgram(pr); gl.bindVertexArray(gl.createVertexArray());
    const loc = {}, u = n => n in loc ? loc[n] : (loc[n] = gl.getUniformLocation(pr, n)), tx = {}; ["A", "B", "K"].forEach((n, i) => gl.uniform1i(u(n), i));
    let q = Math.min(window.devicePixelRatio || 1, 1.5), slow = 0, last = 0, mask = null, mt = null;
    if (kind === "fog") {
      mask = document.createElement("canvas"); mask.width = 384; mask.height = 216; mt = gl.createTexture(); gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, mt);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    }
    const k = mask && mask.getContext("2d"); if (k) { k.fillStyle = "#000"; k.fillRect(0, 0, 384, 216); } let fadeAt = 0;
    return {
      has: n => !!tx[n],
      clear() { if (k) { k.fillStyle = "#000"; k.fillRect(0, 0, 384, 216); } },
      async load(n, url) {
        if (tx[n]) return; const im = await createImageBitmap(await (await fetch(url)).blob()), t = gl.createTexture(); gl.activeTexture(gl.TEXTURE3); gl.bindTexture(gl.TEXTURE_2D, t);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB8, gl.RGB, gl.UNSIGNED_BYTE, im); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.MIRRORED_REPEAT); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.MIRRORED_REPEAT); tx[n] = { t, s: [im.width, im.height] };
      },
      /* wipe from one point to another; coordinates 0..1, size in CSS px */
      wipe(x0, y0, x1, y1, size) {
        const sx = 384 / cv.clientWidth, sy = 216 / cv.clientHeight, W = cv.clientWidth, H = cv.clientHeight, n = Math.max(1, Math.ceil(Math.hypot((x1 - x0) * W, (y1 - y0) * H) / (size * .22)));
        k.save(); k.scale(sx, sy); for (let i = 0; i <= n; i++) { const x = (x0 + (x1 - x0) * i / n) * W, y = (y0 + (y1 - y0) * i / n) * H, g = k.createRadialGradient(x, y, 0, x, y, size); g.addColorStop(0, "#ffffffb0"); g.addColorStop(.6, "#ffffff70"); g.addColorStop(1, "#ffffff00"); k.fillStyle = g; k.fillRect(x - size, y - size, size * 2, size * 2); } k.restore();
      },
      draw(a, b, f, v2) {
        const now = performance.now(), dt = now - last; last = now; if (dt > 28 && dt < 400) slow++; else slow = Math.max(0, slow - 1); if (slow > 24 && q > .6) { q = Math.max(.6, q * .8); slow = 0; }
        const w = Math.max(2, Math.round(cv.clientWidth * q)), h = Math.max(2, Math.round(cv.clientHeight * q)); if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; } gl.viewport(0, 0, w, h);
        if (k) { if (now - fadeAt > 90) { fadeAt = now; k.fillStyle = "rgba(0,0,0,.010)"; k.fillRect(0, 0, 384, 216); } gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, mt); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, mask); }
        [[a, 0, "sA"], [b, 1, "sB"]].forEach(([n, i, s]) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, tx[n].t); gl.uniform2fv(u(s), tx[n].s); });
        gl.uniform2f(u("R"), w, h); gl.uniform1f(u("T"), now / 1000 % 10000); gl.uniform1f(u("D"), q); for (const n in f) gl.uniform1f(u(n), f[n]); gl.uniform2f(u("P"), v2[0], v2[1]); gl.drawArrays(gl.TRIANGLES, 0, 3);
      }
    };
  };
})();
