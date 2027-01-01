(() => {
const tops = {"labrador": 130.5, "golden": 135.5, "poodle": 143.7, "wolfhound": 132.4, "chihuahua": 158.2}, halfs = {"labrador": 90.1, "golden": 93.7, "poodle": 76.8, "wolfhound": 83.6, "chihuahua": 81.5};
const data = [
 { id:'labrador', name:'Labrador Retriever', short:'Labrador', cm:57, heightText:'54–57 cm', size:'Males 56–57 cm, females 54–56 cm at the shoulder.', sizeTag:'FCI breed standard', coatBig:'Short, double', coat:'Dense and fairly hard, with a weather-resistant undercoat. Black, yellow or chocolate.', natureBig:'Keen to please', nature:'Good-tempered and kindly, with no aggression or undue shyness.', origin:'Great Britain', group:'Retrievers · FCI No. 122' },
 { id:'golden', name:'Golden Retriever', short:'Golden', cm:58, heightText:'51–61 cm', size:'Males 56–61 cm, females 51–56 cm at the shoulder.', sizeTag:'FCI breed standard', coatBig:'Feathered, double', coat:'Flat or wavy with a dense, water-resisting undercoat. Any shade of gold or cream.', natureBig:'Friendly, self-assured', nature:'Kind and clever, easy to train, a natural retriever.', origin:'Great Britain', group:'Retrievers · FCI No. 111' },
 { id:'poodle', name:'Standard Poodle', short:'Poodle', cm:55, heightText:'45–60 cm', size:'The Standard size runs from over 45 cm to 60 cm. Three smaller sizes exist.', sizeTag:'FCI breed standard', coatBig:'Curly or corded', coat:'Dense, fine and woolly. Many solid and patterned colours are accepted.', natureBig:'Loyal, trainable', nature:'Described as an especially good companion.', origin:'France', group:'Companion and Toy Dogs · FCI No. 172' },
 { id:'wolfhound', name:'Irish Wolfhound', short:'Wolfhound', cm:79, heightText:'79 cm or more', size:'Males at least 79 cm and 54.5 kg; females at least 71 cm and 40.5 kg.', sizeTag:'FCI breed standard', coatBig:'Rough, wiry', coat:'Hard on the body, legs and head, longest over the eyes and beard.', natureBig:'Gentle, loyal', nature:'Kind and friendly toward people and other dogs.', origin:'Ireland', group:'Sighthounds · FCI No. 160' },
 { id:'chihuahua', name:'Chihuahua', short:'Chihuahua', cm:19, heightText:'15–23 cm', size:'A typical range. The breed standard sets weight only: ideally 1.5–2.5 kg.', sizeTag:'Commonly cited range · weight from the FCI standard', coatBig:'Smooth or long', coat:'Two varieties: short and glossy, or fine and silky with feathering.', natureBig:'Watchful, fearless', nature:'Energetic and alert.', origin:'Mexico', group:'Companion and Toy Dogs · FCI No. 218' }
];
const order = ["chihuahua", "poodle", "labrador", "golden", "wolfhound"];
const bandDefs = [
 { id:'all', label:'All', sub:'', test:() => true },
 { id:'s', label:'Small', sub:' · under 35 cm', test:(d) => d.cm < 35 },
 { id:'m', label:'Medium', sub:' · 35–60 cm', test:(d) => d.cm >= 35 && d.cm <= 60 },
 { id:'l', label:'Large', sub:' · over 60 cm', test:(d) => d.cm > 60 }
];
const traitDefs = [['size','Size'],['coat','Coat'],['nature','Nature'],['origin','Origin']];
const $ = (id) => document.getElementById(id);
const byId = (id) => data.find((d) => d.id === id);
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
const st = { breed:'labrador', prev:null, pin:null, band:'all', trait:'size', personH:170, cue:true, hoverP:false, handleOn:false, focusH:false, drag:false, dragZ:1, hoverDog:false, n:0 };
const fromHash = () => { const h = location.hash.replace('#',''); return byId(h) ? h : null; };
if (fromHash()) st.breed = fromHash();
const sOf = (d) => d.cm * 2 / 100, pxOf = (d) => tops[d.id] * sOf(d);
const scene = $('scene'); let sc = 1, offX = 0, offY = 0;
const fit = () => { const r = scene.getBoundingClientRect(); sc = Math.max(r.width / 1120, r.height / 470); offX = (r.width - 1120 * sc) / 2; offY = r.height - 470 * sc; };
const replay = (el, anim) => { if (reduce.matches) return; el.style.animation = 'none'; void el.getBoundingClientRect(); el.style.animation = anim; };

// build static controls
$('tabs').innerHTML = traitDefs.map(([id, l]) => '<button type="button" data-trait="' + id + '">' + l + '</button>').join('');
$('bands').innerHTML = bandDefs.map((b) => '<button type="button" class="pill" data-band="' + b.id + '"><b>' + b.label + '</b>' + b.sub + '</button>').join('');
$('lineup').innerHTML = order.map((id) => { const d = byId(id), k = sOf(d) * Math.min(0.55, (window.innerWidth - 110) / 917), w = Math.round((2 * halfs[id] + 4) * k), h = Math.round((tops[id] + 2) * k);
 return '<button type="button" data-breed="' + id + '" aria-label="' + d.name + '"><svg aria-hidden="true" width="' + w + '" height="' + h + '" style="overflow:visible"><use href="#dg-' + id + '" transform="translate(' + ((halfs[id] + 2) * k).toFixed(1) + ' ' + h + ') scale(' + k.toFixed(3) + ')"/></svg><span class="l-name">' + d.short + '</span><span class="l-cm">' + (id === 'chihuahua' ? d.heightText : d.cm + ' cm') + '</span></button>'; }).join('');

const go = (id, extra) => { const cur = st.breed; Object.assign(st, extra || {}); if (id !== cur) { st.prev = cur; st.breed = id; st.n++; history.replaceState(null, '', '#' + id); render(true); } else render(false); };
const step = (dir) => { const band = bandDefs.find((b) => b.id === st.band); let l = data.filter(band.test); if (!l.length) l = data; const i = l.indexOf(byId(st.breed)); go(l[((i < 0 ? 0 : i + dir) + l.length) % l.length].id); };

function render(changed) {
 fit();
 const cur = byId(st.breed), s = sOf(cur), band = bandDefs.find((b) => b.id === st.band);
 const pinD = st.pin && st.pin !== cur.id ? byId(st.pin) : null;
 const showHandle = st.cue || st.hoverP || st.handleOn || st.focusH || st.drag;
 const tallest = Math.max(pxOf(cur), pinD ? pxOf(pinD) : 0);
 const availH = 430 + offY / sc - 14;
 const zfit = availH / (st.personH * 2);
 let z = 250 / tallest;
 z = Math.min(z, tallest < 110 ? 2.4 : zfit);
 z = Math.max(Math.min(1, zfit), z);
 if (showHandle) z = Math.min(1, zfit);
 if (st.drag) z = st.dragZ;
 st.z = z;
 const visL = -offX / sc, visR = visL + scene.getBoundingClientRect().width / sc;
 const pLeft = 520 + (345 - 520) * z - 48 * z * (st.personH / 170), dRight = 520 + halfs[cur.id] * s * z;
 let pan = 0;
 if (pLeft < visL + 8) pan = Math.max(0, Math.min(visL + 8 - pLeft, visR - 8 - dRight));
 st.pan = pan;
 $('world').style.transform = 'translate(' + pan.toFixed(1) + 'px,0px) translate(520px,430px) scale(' + z.toFixed(3) + ') translate(-520px,-430px)';
 $('person').style.transform = 'translate(345px,430px) scale(' + (st.personH / 170).toFixed(4) + ')';
 $('person').style.transition = st.drag ? 'none' : '';
 $('dogScale').style.transform = 'translate(520px,430px) scale(' + s.toFixed(3) + ')';
 $('dogLift').style.transform = 'translateY(' + (st.hoverDog ? -5 : 0) + 'px)';
 document.querySelectorAll('#world .dog').forEach((u) => { u.style.opacity = u.dataset.id === cur.id ? 1 : 0; });
 $('pins').style.transform = 'translate(520px,430px) scale(' + sOf(pinD || byId(st.pin) || cur).toFixed(3) + ')';
 document.querySelectorAll('#world .pin').forEach((u) => { u.style.opacity = pinD && u.dataset.id === pinD.id ? 0.85 : 0; });
 const sizeOn = st.trait === 'size';
 $('sizeLine').style.transform = 'translateY(' + (430 - cur.cm * 2) + 'px)'; $('sizeLine').style.opacity = sizeOn ? 1 : 0;
 $('lbl').textContent = cur.heightText; $('lbl').style.opacity = sizeOn ? 1 : 0;
 $('svg').setAttribute('aria-label', cur.name + ' drawn to scale beside a door, a person ' + st.personH + ' cm tall and a sofa');
 // overlays in screen px
 const X = (x) => offX + (pan + 520 + (x - 520) * z) * sc, Y = (y) => offY + (430 + (y - 430) * z) * sc;
 const pz = $('pzone'); pz.style.left = X(345 - 52) + 'px'; pz.style.width = Math.max(44, 104 * z * sc) + 'px';
 const h = $('handle'); h.style.top = Math.max(22, Y(430 - st.personH * 2)) + 'px'; h.classList.toggle('on', showHandle); h.classList.toggle('flip', X(345) < 130); h.setAttribute('aria-valuenow', st.personH); $('hval').textContent = st.personH + ' cm';
 const db = $('dogBtn'), dw = Math.max(120, 2 * halfs[cur.id] * s * z * sc + 24), dh = Math.max(90, tops[cur.id] * s * z * sc + 24);
 const lb = $('lbl'); lb.style.left = X(520) + 'px'; lb.style.top = (Y(430 - tops[cur.id] * s) - 10) + 'px';
 db.style.left = (X(520) - dw / 2) + 'px'; db.style.width = dw + 'px'; db.style.top = (Y(430) - dh) + 'px'; db.style.height = dh + 'px'; db.setAttribute('aria-label', cur.name + '. Show the next breed');
 // text
 const ratio = cur.cm / st.personH, marks = [[0.05,'ankle'],[0.16,'mid-shin'],[0.285,'knee'],[0.40,'mid-thigh'],[0.53,'hip'],[0.63,'waist']];
 let best = marks[0]; marks.forEach((m) => { if (Math.abs(m[0] - ratio) < Math.abs(best[0] - ratio)) best = m; });
 $('reach').textContent = 'Reaches about your ' + best[1] + '.';
 const pb = $('pinBtn'); pb.textContent = st.pin ? 'Comparing with ' + byId(st.pin).short + ' · clear' : 'Compare with another breed'; pb.classList.toggle('on', !!st.pin); pb.setAttribute('aria-pressed', st.pin ? 'true' : 'false');
 $('name').textContent = cur.name; document.title = cur.name + ' · kin.dog';
 const t = { size:[cur.heightText, cur.size, cur.sizeTag], coat:[cur.coatBig, cur.coat, 'FCI breed standard'], nature:[cur.natureBig, cur.nature, 'The breeders’ ideal, not a promise about one dog'], origin:[cur.origin, cur.group, 'FCI nomenclature'] }[st.trait];
 $('tBig').textContent = t[0]; $('tNote').textContent = t[1]; $('tTag').textContent = t[2];
 document.querySelectorAll('#tabs button').forEach((b) => { const on = b.dataset.trait === st.trait; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on ? 'true' : 'false'); });
 document.querySelectorAll('#bands button').forEach((b) => { const on = b.dataset.band === st.band; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on ? 'true' : 'false'); });
 document.querySelectorAll('#lineup button').forEach((b) => { const d = byId(b.dataset.breed), on = d.id === cur.id; b.classList.toggle('on', on); b.classList.toggle('dim', !band.test(d)); b.setAttribute('aria-pressed', on ? 'true' : 'false'); });
 if (changed) {
  replay($('dogHop'), 'hop .65s ease-out'); replay($('name'), 'rise .5s ease-out'); replay($('panel'), 'rise .45s ease-out');
  const prev = byId(st.prev); $('ghosts').style.transform = 'translate(520px,430px) scale(' + sOf(prev).toFixed(3) + ')';
  document.querySelectorAll('#world .ghost').forEach((u) => { u.style.animation = 'none'; if (u.dataset.id === prev.id && !(pinD && pinD.id === prev.id)) replay(u, 'ghost 1.8s ease-out'); });
 }
}

$('dogBtn').addEventListener('click', () => step(1));
$('dogBtn').addEventListener('mouseenter', () => { st.hoverDog = true; render(); });
$('dogBtn').addEventListener('mouseleave', () => { st.hoverDog = false; render(); });
$('nextBtn').addEventListener('click', () => step(1)); $('prevBtn').addEventListener('click', () => step(-1));
$('pinBtn').addEventListener('click', () => { st.pin = st.pin ? null : st.breed; render(); });
$('tabs').addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; st.trait = b.dataset.trait; render(); replay($('panel'), 'rise .45s ease-out'); });
$('bands').addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; const def = bandDefs.find((x) => x.id === b.dataset.band), l = data.filter(def.test); if (l.length && l.indexOf(byId(st.breed)) < 0) go(l[0].id, { band: def.id }); else { st.band = def.id; render(); } });
$('lineup').addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; const d = byId(b.dataset.breed), band = bandDefs.find((x) => x.id === st.band); go(d.id, band.test(d) ? {} : { band: 'all' }); });
const pz = $('pzone'), hd = $('handle');
pz.addEventListener('mouseenter', () => { st.hoverP = true; render(); }); pz.addEventListener('mouseleave', () => { st.hoverP = false; render(); });
pz.addEventListener('click', () => { if (!st.drag) { st.handleOn = !st.handleOn; render(); } });
const setH = (v) => { st.personH = Math.max(150, Math.min(200, Math.round(v))); render(); };
hd.addEventListener('click', (e) => e.stopPropagation());
hd.addEventListener('pointerdown', (e) => { e.stopPropagation(); hd.setPointerCapture(e.pointerId); st.dragZ = st.z; st.drag = true; st.handleOn = true; render(); });
hd.addEventListener('pointermove', (e) => { if (!st.drag) return; const r = scene.getBoundingClientRect(); const ysvg = (e.clientY - r.top - offY) / sc; setH((430 - ysvg) / (2 * st.dragZ)); });
const endDrag = () => { if (st.drag) { st.drag = false; render(); } };
hd.addEventListener('pointerup', endDrag); hd.addEventListener('pointercancel', endDrag);
hd.addEventListener('keydown', (e) => { if (e.key === 'ArrowUp' || e.key === 'ArrowRight') { e.preventDefault(); setH(st.personH + 1); } if (e.key === 'ArrowDown' || e.key === 'ArrowLeft') { e.preventDefault(); setH(st.personH - 1); } });
hd.addEventListener('focus', () => { st.focusH = true; render(); }); hd.addEventListener('blur', () => { st.focusH = false; render(); });
const q = $('q'), res = $('results');
const showRes = () => { const v = q.value.trim().toLowerCase(); if (!v) { res.hidden = true; return; } const f = data.filter((d) => d.name.toLowerCase().includes(v)); res.hidden = false; res.innerHTML = f.length ? f.map((d) => '<button type="button" data-breed="' + d.id + '">' + d.name + '</button>').join('') : '<p>Not in this prototype yet. It holds five breeds.</p>'; };
q.addEventListener('input', showRes);
res.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; q.value = ''; res.hidden = true; go(b.dataset.breed, { band: 'all' }); });
const about = $('about'); [$('aboutBtn'), $('aboutBtn2')].forEach((b) => b.addEventListener('click', () => about.showModal()));
window.addEventListener('resize', () => render()); window.addEventListener('hashchange', () => { const h = fromHash(); if (h && h !== st.breed) go(h, { band: 'all' }); });
render(false);
document.documentElement.classList.add('ready');
if (!reduce.matches) setTimeout(() => replay($('dogHop'), 'hop .65s ease-out'), 1000);
setTimeout(() => { st.cue = false; render(); }, 2400);
})();
