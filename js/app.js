/* Glass Cubes homepage: page behaviour. Edit the text in index.html (inside <template id="tpl">). */
{
class DCLogic{props={};setState(o){Object.assign(this.state,o);this._r()}}

const IMG = { shower: 'assets/img/shower.jpg', fluted: 'assets/img/fluted.jpg', entrance: 'assets/img/entrance.jpg', doors: 'assets/img/doors.jpg', balcony: 'assets/img/balcony.jpg', terrazzo: 'assets/img/terrazzo.jpg', shopfront: 'assets/img/shopfront.jpg', oval: 'assets/img/oval.jpg', sliding: 'assets/img/sliding.jpg', cabin: '/_blob/46483397af8739eb4e4b720cbee3a01e', mirror: 'assets/img/mirror.jpg' };
/* the photo's working address, read from the picture already placed in the page */
const photo = async (root, k) => { const el = root.querySelector(`img[data-k="${k}"]`); for (let i = 0; i < 200 && el && !(el.complete && el.naturalWidth); i++) await new Promise(r => setTimeout(r, 100)); return (el && el.currentSrc) || IMG[k]; };
const addPhoto = async (g, root, k) => { if (window.GC_TEX && GC_TEX[k]) return g.load(k, GC_TEX[k]); try { await g.load(k, await photo(root, k)); } catch (e) { await g.load(k, IMG[k]); } };
/* photo, name, text, vertical focus, finish of the doors that open on it: 0 fluted, 1 frosted, 2 grey, 3 bronze fluted, 4 blue frosted */
const SERVICES = [
  ['fluted', 'Glass doors', 'Frameless, sliding, swing and automatic doors, sized to your opening.', 0.55, 0],
  ['doors', 'Glass partitions', 'Frameless, slimline, curved and framed walls that divide a room and keep its light.', 0.4, 1],
  ['shower', 'Shower enclosures', 'Fixed, sliding and hinged screens with black, steel or frameless fittings.', 0.45, 3],
  ['shopfront', 'Façade glazing', 'Structural, spider and curtain wall glazing for bright building fronts.', 0.5, 4],
  ['balcony', 'Façade cladding', 'ACP, HPL and metal panels that protect walls and change how a building looks.', 0.5, 2],
  ['entrance', 'Glass railings', 'Stair and balcony balustrades with clamped glass and a timber or metal handrail.', 0.4, 0],
  ['oval', 'Windows', 'Aluminium, UPVC and shaped windows that cut down noise, heat and weather.', 0.5, 1]];
const RIBS = 'repeating-linear-gradient(90deg, #ffffff73 0 1px, #ffffff1f 3px 8px, #02133659 14px 15px)';
const TILES = [['Clear', 'background: #dffaff26; backdrop-filter: brightness(1.12) contrast(1.06)', 6, 47, -7], ['Frosted', 'background: #f2f9fc59; backdrop-filter: blur(13px)', 24, 56, 4], ['Fluted', 'background: ' + RIBS + '; backdrop-filter: blur(6px) brightness(1.1)', 42, 45, -3], ['Blue tint', 'background: #0f7ed666; backdrop-filter: brightness(1.1) saturate(1.3)', 60, 57, 6], ['Bronze fluted', 'background: ' + RIBS + ', #a8561a8c; backdrop-filter: blur(6px)', 77, 46, -5]];
const WINDOWS = [['shower', 'Black-framed walk-in shower', 2, 2, '50% 40%'], ['shopfront', 'Sliding glass shopfront', 2, 1, '50% 50%'], ['fluted', 'Bronze fluted living room doors', 2, 2, '50% 60%'], ['oval', 'Oval window in a textured wall', 1, 1, '50% 40%'], ['mirror', 'Full-height framed mirror', 1, 1, '50% 40%'], ['sliding', 'Top-hung sliding door in dark glass', 2, 1, '50% 60%'], ['balcony', 'Glass balcony on a private house', 2, 1, '50% 50%'], ['terrazzo', 'Frameless screen over a bathtub', 1, 1, '50% 60%'], ['entrance', 'Office entrance and stair railing', 1, 1, '40% 40%']];
const STEPS = [['Talk and sketch', 'Tell us about the space. We draw a first idea.'], ['Measure', 'We take exact sizes and check the fixing points.'], ['Make the frames', 'You approve the drawing and price. We cut to size.'], ['Fit the glass', 'Our team installs every panel on site.'], ['Hand over', 'We test every moving part and go through it with you.']];
const byName = (p, xs, f) => Object.fromEntries(xs.map((x, i) => [p + i, f(x, i)]));
const WHATSAPP = '919566128810';
const wa = text => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;
const clamp = (v, a, b) => Math.min(Math.max(v, a), b), ease = t => t * t * (3 - 2 * t), N = SERVICES.length, SPAN = 620;

class Component extends DCLogic {
  state = { stage: 0, step: 4, zoom: -1, ready: false, error: '', message: '', copied: false };
  ref = {}; setRef = {}; tile = []; tileRefs = TILES.map((_, i) => el => { this.tile[i] = el; });
  r(n) { return this.setRef[n] || (this.setRef[n] = el => { this.ref[n] = el; }); }
  componentDidMount() {
    this.calm = matchMedia('(prefers-reduced-motion: reduce)').matches; this.alive = true; this.mx = this.my = this.tx = this.ty = 0; this.sp = 0; this.op = 0; this.t0 = 0; this.bp = 0; this.drag = null;
    this.tp = TILES.map(t => ({ x: 0, y: 0, r: t[4], vx: 0, vy: 0 }));
    let px = null, py = 0; const c = this.ref.fog;
    this.onMove = e => {
      this.tx = e.clientX / innerWidth * 2 - 1; this.ty = clamp(e.clientY / Math.min(innerHeight, 1000) * 2 - 1, -1, 1);
      if (this.fog) { const b = c.getBoundingClientRect(), x = (e.clientX - b.left) / b.width, y = (e.clientY - b.top) / b.height; if (y > 0 && y < 1) { if (px !== null && this.hand) this.fog.wipe(px, py, x, y, innerWidth > 900 ? 74 : 46); px = x; py = y; this.hand = true; } else px = null; }
      const d = this.drag; if (d) { const p = this.tp[d.i]; p.vx = e.clientX - d.x; p.vy = e.clientY - d.y; p.x += p.vx; p.y += p.vy; d.x = e.clientX; d.y = e.clientY; }
    };
    this.onUp = () => { this.drag = null; };
    addEventListener('pointermove', this.onMove, { passive: true }); addEventListener('pointerup', this.onUp); addEventListener('pointercancel', this.onUp);
    this.io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('on'); this.io.unobserve(e.target); } }), { threshold: 0.3 });
    [...this.ref.wall.children].forEach(w => this.io.observe(w));
    this.startGL(); this.loop = this.loop.bind(this); requestAnimationFrame(this.loop);
  }
  componentWillUnmount() { this.alive = false; this.io.disconnect(); removeEventListener('pointermove', this.onMove); removeEventListener('pointerup', this.onUp); removeEventListener('pointercancel', this.onUp); }
  async startGL() {
    for (let i = 0; i < 60 && !window.GlassGL2; i++) await new Promise(r => setTimeout(r, 100)); if (!window.GlassGL2) return;
    try {
      const f = window.GlassGL2(this.ref.fog, 'fog'); if (f) { await addPhoto(f, this.ref.root, 'shower'); this.fog = f; this.ref.fog.style.opacity = 1; this.ref.heroVeil.style.display = 'none'; }
      const d = window.GlassGL2(this.ref.doors, 'doors'); if (d) { await addPhoto(d, this.ref.root, 'fluted'); this.dgl = d; this.ref.doors.style.opacity = 1; for (const s of SERVICES.slice(1)) await addPhoto(d, this.ref.root, s[0]); }
    } catch (e) { console.warn('Glass view unavailable', e); }
  }
  /* the glass is first wiped in the shape of the three panes in the logo */
  intro(now) {
    if (!this.t0) this.t0 = now; const wide = innerWidth > 900, t = (now - this.t0) / (this.calm ? 1 : 1000) - 0.5, W = this.ref.fog.clientWidth, H = this.ref.fog.clientHeight; if (t < 0 || t > 3.4) return;
    const R = wide ? Math.min(H * 0.33, W * 0.17) : W * 0.3, cx = wide ? 0.75 : 0.5, cy = wide ? 0.53 : 0.27, at = u => { const k = clamp(u, 0, 1), rows = 9, r = Math.min(Math.floor(k * rows), rows - 1), f = k * rows - r, y = -1 + (r + 0.5) * 2 / rows, half = 1 - Math.abs(y), x = (r % 2 ? 1 - 2 * f : 2 * f - 1) * half; return [cx + (x - y * 0) * R / W, cy + y * R / H]; };
    const u0 = this.iu || 0, u1 = clamp(t / 3.1, 0, 1); const m = Math.max(2, Math.ceil((u1 - u0) * 90)); for (let i = 0; i < m; i++) { const a = at(u0 + (u1 - u0) * i / m), b = at(u0 + (u1 - u0) * (i + 1) / m); this.fog.wipe(a[0], a[1], b[0], b[1], R * 0.17); } this.iu = u1;
  }
  loop(now) {
    if (!this.alive) return; requestAnimationFrame(this.loop); const R = this.ref, vh = innerHeight; if (!R.root) return;
    const flat = vh > 1700 || this.calm; if (flat !== this.flat) { this.flat = flat; R.root.style.setProperty('--pin', flat ? '0px' : N * SPAN + 'px'); R.root.style.setProperty('--pin2', flat ? '0px' : '1500px'); }
    const vis = b => b.bottom > 0 && b.top < vh; this.mx += (this.tx - this.mx) * 0.06; this.my += (this.ty - this.my) * 0.06;
    if (this.fog && vis(R.hero.getBoundingClientRect()) && (!flat || now - (this.fd || 0) > 80)) { this.fd = now; this.intro(now); this.fog.draw('shower', 'shower', { prot: 1, wide: innerWidth > 900 ? 1 : 0 }, [this.mx, this.my]); }
    const jb = R.jour.getBoundingClientRect();
    if (vis(jb)) {
      const raw = flat ? 0.4 : clamp(-jb.top / SPAN, 0, N - 0.01); this.sp += (raw - this.sp) * (Math.abs(raw - this.sp) > 1.5 ? 0.2 : 0.1); if (flat) this.sp = raw;
      const i = Math.floor(this.sp), f = this.sp - i, last = i === N - 1, enter = flat ? 0.72 : clamp((vh * 0.45 - jb.top) / (vh * 0.75), 0, 1);
      const shut = last ? 1 : 1 - ease(clamp((f - 0.56) / 0.2, 0, 1)), open = last ? 0 : ease(clamp((f - 0.8) / 0.2, 0, 1)); let op = f < 0.78 || last ? shut : open; if (i === 0 && f < 0.5) op = Math.min(op, ease(enter));
      const X = last ? 0 : clamp((f - 0.74) / 0.08, 0, 1), k = X > 0.5 ? i + 1 : i, next = Math.min(i + 1, N - 1), st = f > 0.78 && !last ? i + 1 : i; if (st !== this.state.stage) this.setState({ stage: st });
      if (this.dgl) { const A = SERVICES[i], Bb = SERVICES[next], ok = s => this.dgl.has(s[0]) ? s[0] : 'fluted'; this.dgl.draw(ok(A), ok(Bb), { X, op, fin: SERVICES[k][4], zm: 0.98 - 0.12 * (f < 0.78 ? f : 0) - 0.1 * (1 - op), foc: SERVICES[k][3] }, [this.mx, this.my]); }
      else { R.dl.style.transform = `translateX(${-op * 92}%)`; R.dr.style.transform = `translateX(${op * 92}%)`; }
    }
    const tb = R.tray.getBoundingClientRect();
    if (vis(tb)) this.tile.forEach((el, i) => { if (!el) return; const p = this.tp[i], held = this.drag && this.drag.i === i; if (!held) { p.vx *= 0.92; p.vy *= 0.92; if (Math.abs(p.vx) + Math.abs(p.vy) > 0.1) { p.x += p.vx; p.y += p.vy; } } const bx = el.offsetLeft, by = el.offsetTop; p.x = clamp(p.x, -bx, tb.width - bx - el.offsetWidth); p.y = clamp(p.y, -by, tb.height - by - el.offsetHeight); const lean = clamp(p.vx * 0.5, -14, 14); p.l = (p.l || 0) + (lean - (p.l || 0)) * 0.15; const rise = flat ? 0 : (1 - ease(clamp((vh - tb.top) / (vh * 0.9) - i * 0.06, 0, 1))) * 420; el.style.transform = `translate(${p.x}px, ${p.y + rise}px) rotate(${p.r + p.l}deg) scale(${held ? 1.06 : 1})`; });
    const bb = R.build.getBoundingClientRect();
    if (vis(bb)) { const raw = flat ? 5 : clamp((vh * 0.3 - bb.top) / (1500 + vh * 0.2) * 5.2, 0, 5); this.bp += (raw - this.bp) * 0.1; if (flat) this.bp = 5; 'abcde'.split('').forEach((n, i) => R.root.style.setProperty('--' + n, ease(clamp(this.bp - i, 0, 1)).toFixed(3))); const s = clamp(Math.floor(this.bp), 0, 4); if (s !== this.state.step) this.setState({ step: s }); }
  }
  renderVals() {
    const s = this.state, z = WINDOWS[s.zoom];
    return {
      rootRef: this.r('root'), heroRef: this.r('hero'), heroVeilRef: this.r('heroVeil'), fogRef: this.r('fog'), jourRef: this.r('jour'), doorsRef: this.r('doors'), dlRef: this.r('dl'), drRef: this.r('dr'), trayRef: this.r('tray'), wallRef: this.r('wall'), buildRef: this.r('build'),
      ...byName('stg', SERVICES, (x, i) => ({ show: s.stage === i ? 1 : 0 })), mist: () => { this.t0 = 0; this.iu = 0; if (this.fog) this.fog.clear(); },
      services: SERVICES.map(([, name, text], i) => ({ name, text, on: s.stage === i, pick: () => { if (this.flat) return this.setState({ stage: i }); const b = this.ref.jour.getBoundingClientRect(), top = b.top + (document.scrollingElement || document.documentElement).scrollTop; window.scrollTo({ top: top + (i + 0.22) * SPAN, behavior: 'smooth' }); } })),
      tiles: TILES.map(([name, glass, x, y], i) => ({ name, glass, x: x + '%', y: y + '%', label: `${name} glass sample. Drag it, or move it with the arrow keys`, ref: this.tileRefs[i], down: e => { this.drag = { i, x: e.clientX, y: e.clientY }; this.top = (this.top || 1) + 1; this.tile[i].style.zIndex = this.top; }, key: e => { const d = { ArrowLeft: [-24, 0], ArrowRight: [24, 0], ArrowUp: [0, -24], ArrowDown: [0, 24] }[e.key]; if (d) { e.preventDefault(); this.tp[i].x += d[0]; this.tp[i].y += d[1]; } } })),
      ...byName('wn', WINDOWS, (x, i) => ({ zoom: s.zoom === i ? 'block' : 'none', open: () => this.setState({ zoom: i }), move: e => { const b = e.currentTarget.getBoundingClientRect(), x = (e.clientX - b.left) / b.width, y = (e.clientY - b.top) / b.height, t = e.currentTarget.style; t.setProperty('--ry', (x - 0.5) * 13 + 'deg'); t.setProperty('--rx', (0.5 - y) * 11 + 'deg'); t.setProperty('--gx', x * 100 + '%'); t.setProperty('--gy', y * 100 + '%'); }, leave: e => { const t = e.currentTarget.style; t.setProperty('--rx', '0deg'); t.setProperty('--ry', '0deg'); } })),
      steps: STEPS.map(([name, text], i) => ({ name, text, cls: 'st' + (i <= s.step ? ' on' : '') })),
      zoom: s.zoom >= 0, zoomName: z ? z[1] : '', closeZoom: () => this.setState({ zoom: -1 }),
      error: s.error, ready: s.ready, message: s.message, copyLabel: s.copied ? 'Copied' : 'Copy message', waChat: wa('Hello Glass Cubes, I would like to know more about your glass work.'), waLink: wa(s.message),
      submit: e => { e.preventDefault(); const f = new FormData(e.target), g = n => String(f.get(n) || '').trim(); if (!g('person')) return this.setState({ error: 'Add your name at the start of the sentence.', ready: false }); if (g('phone').replace(/\D/g, '').length < 10) return this.setState({ error: 'Add a phone number with at least 10 digits.', ready: false }); const message = `Enquiry for Glass Cubes: My name is ${g('person')} and I need ${g('need')} for my ${g('place')}${g('town') ? ' in ' + g('town') : ''}.${g('w') && g('h') ? ` It is about ${g('w')} ft wide and ${g('h')} ft high.` : ''} Call me on ${g('phone')}.`; this.setState({ error: '', ready: true, copied: false, message }); window.open(wa(message), '_blank', 'noopener'); },
      copy: () => { navigator.clipboard.writeText(s.message).then(() => this.setState({ copied: true })).catch(() => {}); }
    };
  }
}


/* Small renderer: builds the page from the template above and keeps it in step with the component's state. */
const C=new Component;const root=document.getElementById('app');const tpl=document.getElementById('tpl').content;
const get=(p,s)=>{p=p.trim();if(p==='true')return true;if(p==='false')return false;return p.split('.').reduce((o,k)=>o==null?o:o[k],s)};
function build(n,s){if(n.nodeType===3){return [document.createTextNode(n.data.replace(/\{\{(.*?)\}\}/g,(_,p)=>get(p,s)??''))]}if(n.nodeType!==1)return[];const g=n.localName;
if(g==='sc-for')return get(n.getAttribute('list').slice(2,-2),s).flatMap(x=>[...n.childNodes].flatMap(c=>build(c,{...s,[n.getAttribute('as')]:x})));
if(g==='sc-if')return get(n.getAttribute('value').slice(2,-2),s)?[...n.childNodes].flatMap(c=>build(c,s)):[];
const e=document.createElementNS(n.namespaceURI,g);for(const a of n.attributes){const w=a.value.match(/^\{\{([^}]*)\}\}$/),v=w?get(w[1],s):a.value.replace(/\{\{(.*?)\}\}/g,(_,p)=>get(p,s)??'');
if(a.name==='ref'){e._ref=v;continue}const ev={onclick:'click',onmouseenter:'mouseenter',onfocus:'focus',oninput:'input',onchange:'input',onsubmit:'submit',onpointerdown:'pointerdown',onpointermove:'pointermove',onpointerleave:'pointerleave',onkeydown:'keydown'}[a.name];if(ev){e['on'+ev]=v;e._ev=(e._ev||[]).concat('on'+ev);continue}if(a.name==='defaultvalue'){e.setAttribute('value',v);continue}e.setAttribute(a.name,v)}
for(const c of n.childNodes)e.append(...build(c,s));return[e]}
function patch(o,n){if(o.nodeType===3){if(o.data!==n.data)o.data=n.data;return}for(const a of n.attributes)if(o._a?.[a.name]!==a.value){(o._a??={})[a.name]=a.value;if(a.name==='value')o.value=a.value;else o.setAttribute(a.name,a.value)}for(const k of n._ev||[])o[k]=n[k];
const A=[...o.childNodes],B=[...n.childNodes];B.forEach((b,i)=>{if(!A[i]){mem(b);o.append(b)}else if(A[i].nodeName!==b.nodeName){mem(b);A[i].replaceWith(b)}else patch(A[i],b)});A.slice(B.length).forEach(x=>x.remove())}
function mem(e){if(e.nodeType===1){e._a={};for(const a of e.attributes)e._a[a.name]=a.value;e._ref&&e._ref(e);e.childNodes.forEach(mem)}}
C._r=()=>{const n=document.createElement('div');for(const c of tpl.childNodes)n.append(...build(c,C.renderVals()));if(!root.childNodes.length){root.append(...n.childNodes);root.childNodes.forEach(mem)}else{n.id='app';patch(root,n)}};
C._r();C.componentDidMount();window.GlassCubesPage=C;
}
