// Writes the real-input suite: bugs found in review, each kept fixed. Run: node checks/input.mjs > out/input.json, then
// node checks/check.mjs . out/input.json out/input
const H = "const A=window.__app,$=(i)=>document.getElementById(i),zz=(n)=>new Promise(r=>setTimeout(r,n)),out=[],ok=(c,m,x='')=>out.push((c?'PASS ':'FAIL ')+m+(c||!x?'':' ('+x+')'));const settle=async()=>{for(let i=0;i<60;i++){await zz(50);if(A.still())break}await zz(120)};";
const js = (body) => ({ js: H + 'await settle();' + body + ';return out' });
const mid = "(()=>{const r=document.getElementById('canvas').getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2]})()";
const touch = "const c=$('canvas'),b=c.getBoundingClientRect(),ev=(t,id,x,y)=>c.dispatchEvent(new PointerEvent(t,{pointerId:id,pointerType:'touch',clientX:b.left+x,clientY:b.top+y,bubbles:true,button:0}));c.setPointerCapture=()=>{};";
const load = (hash) => `location.hash=${JSON.stringify(hash)};await settle();`;
const S = (name, steps, o = {}) => ({ name, w: 1366, h: 820, reduced: true, ...o, steps });
const scenarios = [
  S('keys', [
    { move: mid }, { wait: 250 }, js("const t=$('tip');ok(!t.hidden&&t.textContent&&+getComputedStyle(t).opacity===1,'the hover label is visible',t.textContent)"),
    { keys: ['s'] }, js("ok($('tip').hidden,'a stage change removes the hover label');ok(A.state.stage==='target','S goes to the next stage')"),
    js("A.setStage('chamber');await settle();window.z0=A.goal.zoom*2;A.goal.zoom=window.z0;A.view.zoom=window.z0"), { keys: [']', '['] }, js("ok(Math.abs(A.goal.zoom-window.z0)<1e-6,'[ and ] keep the zoom when nothing is apart',A.goal.zoom+' '+window.z0)"),
    { click: mid }, js("ok(A.state.select,'a click selects');window.a0=A.goal.az"), { keys: ['ArrowRight'] }, js("ok(A.goal.az!==window.a0,'arrow keys turn the view after a click')"),
    { keys: ['i'] }, js("ok(A.iso.part&&A.iso.focus,'I inspects the piece that was clicked')"), { keys: ['e'] }, js("ok(!A.state.explode,'E does nothing while inspecting');A.endInspect()"),
    js("$('skip').focus()"), { keys: ['Enter'] }, js("ok(document.activeElement.id==='search'&&!location.hash.startsWith('#search'),'the skip link goes to the search field and changes nothing else',document.activeElement.id)"),
    js("$('search').blur();$('bViews').focus()"), { keys: ['Enter'] }, js("ok(document.activeElement.dataset.view==='iso','the Views menu takes the focus')"), { keys: ['ArrowDown'] }, js("ok(document.activeElement.dataset.view==='front','arrow keys walk the Views menu')"), { keys: ['Escape'] }, js("ok($('viewMenu').hidden&&document.activeElement.id==='bViews','Esc closes the menu and returns the focus',document.activeElement.id)"),
    js("A.select(null);A.setMode('cut');A.inspect('shell');await settle();document.querySelector('#tMachine').click();document.querySelector('#list [data-part=shell] button.eye,#list [data-part=shell] .eye').click();await settle();ok(!A.iso.part&&A.state.select!=='shell','hiding the inspected part ends the inspection')")
  ]),
  S('links', [
    js(load('#stage=constructor') + "ok(A.state.stage==='chamber','an unknown stage opens the chamber')"),
    js(load('#stage=chamber&select=beams&cut=0') + "ok(A.state.select==='beams'&&!A.state.cut,'a link keeps the front closed with the beams selected')"),
    js(load('#stage=chamber&select=target&explode=1.05') + "ok(A.state.explode&&Math.abs(A.state.spread-1.05)<1e-9&&A.linkOf().includes('explode=1.05'),'a link keeps exploded and its spread',A.linkOf())"),
    js(load('#part=divertor&view=-60,25,1.4,4000,-2000,-3000') + "ok(A.goal.target.length()<20,'a link from another machine keeps the model in view')"),
    js(load('#stage=chamber') + "A.setTheme('greyscale');A.select('foa');await zz(500);A.setTheme('lab');await zz(500);history.back();await zz(500);ok(document.documentElement.dataset.theme==='lab','Back does not change the theme')"),
    js("$('bVoice').click();const run=async t=>{const i=document.querySelector('#dialog input[type=search]')||($('bVoice').click(),document.querySelector('#dialog input[type=search]'));i.value=t;[...document.querySelectorAll('#dialog button')].find(b=>b.textContent==='Run').click();await settle()};A.setStage('chamber');A.setMode('cut');await settle();const b0=A.state.beams;await run('beams');ok(A.state.beams!==b0&&!A.iso.part,'typed: beams switches the beams');await run('inspect target');ok(A.iso.part==='target','typed: inspect target inspects the part',A.iso.part);A.endInspect();await run('target');ok(A.state.stage==='target','typed: target opens the view')")
  ]),
  S('back', [
    js("A.setStage('chamber');A.setMode('cut');await settle();window.z0=A.goal.zoom;await zz(400);A.setStage('target',{zoom:true});await zz(1800);ok(A.state.stage==='target','the dive ends in the target view');history.back();await zz(1200);ok(A.state.stage==='chamber'&&Math.abs(A.goal.zoom/window.z0-1)<.05,'Back returns to the view before the dive',A.state.stage+' '+A.goal.zoom+' '+window.z0)")
  ], { reduced: false }),
  S('touch', [
    js(touch + "const az=A.goal.az,z=A.goal.zoom;ev('pointerdown',1,100,300);ev('pointerdown',2,250,300);ev('pointermove',2,280,300);ev('pointermove',2,310,300);ok(A.goal.zoom>z,'two fingers zoom');const a1=A.goal.az;ev('pointerup',1,100,300);ev('pointermove',2,311,300);ok(Math.abs(A.goal.az-a1)<2,'lifting one finger does not turn the view',A.goal.az-a1);ev('pointerup',2,311,300);ev('pointerdown',3,100,300);ev('pointercancel',3,100,300);const z2=A.goal.zoom,a2=A.goal.az;ev('pointerdown',4,100,300);for(const x of [130,160,190])ev('pointermove',4,x,300);ev('pointerup',4,190,300);ok(A.goal.zoom===z2&&A.goal.az!==a2,'one finger turns again after a cancelled touch')")
  ], { w: 390, h: 844, dpr: 2, mobile: true }),
  S('bars', [
    js("for(const s of ['facility','chamber','target']){A.setStage(s);await settle();const p=document.querySelector('#draft .dl-bar');ok(p&&p.getBBox().width>20,'Blueprint draws a scale bar in '+s)}A.setStage('path');await settle();ok(!document.querySelector('#draft .dl-bar'),'and none in the beam path')")
  ], { hash: '#theme=blueprint' }),
  S('tablet-bar', [js("const e=$('badgeScale');ok(e.getClientRects().length&&e.firstElementChild.getBoundingClientRect().width>15,'a tablet shows the scale bar')"), { shot: 'tablet' }], { w: 844, h: 1000 }),
  S('no-webgl', [{ js: "document.getElementById('fallback').hidden=false;document.getElementById('canvas').hidden=true;const f=document.getElementById('fallback'),r=f.getBoundingClientRect(),t=document.getElementById('toolbar').getBoundingClientRect();return [(!f.hidden&&r.width>200&&(r.top>=t.bottom||r.left>=t.right)?'PASS ':'FAIL ')+'without WebGL the message is in the open']" }, { shot: 'no-webgl' }]),
  S('large', [js("[...document.querySelectorAll('button')].find(b=>/Settings/.test(b.getAttribute('aria-label')||b.title||'')).click();await zz(100);const l=[...document.querySelectorAll('#dialog label,#dialog button')].find(x=>/Enlarge/.test(x.textContent)),q=document.querySelector('#list .nm'),h=q.getBoundingClientRect().height;(l.querySelector('input')||l).click();await zz(200);ok(q.getBoundingClientRect().height>h*1.05,'larger text also enlarges the list');$('dialog').close();ok(document.documentElement.scrollWidth<=innerWidth,'and nothing runs off the page')"), { shot: 'large' }], { w: 1440, h: 900 })
];
console.log(JSON.stringify({ ready: 'window.__app && window.__app.ready()', scenarios }));
