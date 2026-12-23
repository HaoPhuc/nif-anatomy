await settle();
const by=id=>document.getElementById(id);
const click=id=>by(id).click();
ok(document.documentElement.dataset.theme==='lab'&&!A.state.cut && !A.state.explode,'workbench opens assembled in Colour');
ok(Object.keys(window.PART_ART?.dark||{}).length===A.docs.PARTS.length && !!document.querySelector('.ti .thumb'),'every part has generated dark thumbnail art');
ok(Object.keys(window.PART_ART?.greyscale||{}).length===A.docs.PARTS.length && Object.keys(window.PART_ART?.blueprint||{}).length===A.docs.PARTS.length,'every part has greyscale and blueprint thumbnails');
const iconEl=document.querySelector('link[rel="icon"]');
const iconHref=iconEl?.getAttribute('href')||'';
ok(iconHref.length>10 && !iconHref.startsWith('data:,'),'page ships a non-empty browser tab icon');
const tabIcon=new Image();
tabIcon.src=iconEl?.href||'';
let iconOk=false;
try{await tabIcon.decode();iconOk=tabIcon.naturalWidth>0 && tabIcon.naturalHeight>0;}catch{}
ok(iconOk,'browser tab artwork decodes');
for(const theme of ['greyscale','blueprint','dark','lab']){
 click('bLook');document.querySelector('#looks button[data-look="'+theme+'"]').click();await settle();
 ok(document.documentElement.dataset.theme===theme && A.linkOf().includes('theme='+theme),'theme menu switches to '+theme);
 const visibleArt=selector=>{
   const svg=document.querySelector(selector);
   return svg?.getBoundingClientRect().width>0 && svg.getBBox().height>0 && getComputedStyle(svg).visibility==='visible';
 };
 ok(visibleArt('.brand .brand-mark') && visibleArt('#inspBody .chamber-art'),theme+' shows header and overview artwork');
}
by('tsDocs').onclick();
const guide=await (await fetch(by('tsDocs').href)).text();
ok(guide.includes('National Ignition Facility')&&A.docs.PARTS.every(p=>guide.includes(p.name))&&guide.includes('Not published')&&guide.includes('Not drawn'),'downloaded guide covers every part, names the gaps and what is not drawn');
for(const id of ['bSettings','bVoice','bHand','bHelp','tSources']){
 click(id);ok(by('dialog').open&&by('contents').children.length,id+' opens without hardware access');click('closeDialog');
}
click('bFind');by('search').value='fuel capsule';by('search').dispatchEvent(new Event('input'));
ok(document.querySelector('[data-part=capsule]'),'component search finds a part of another scale');
by('search').value='';by('search').dispatchEvent(new Event('input'));
by('compFilter').value='wall';by('compFilter').dispatchEvent(new Event('change'));
ok(document.querySelectorAll('#list .tg').length===1 && document.querySelector('[data-part=shell]'),'group filter limits the tree');
document.querySelector('[data-part=shell] .eye').click();await settle();
ok(A.linkOf().includes('hide=shell')&&!A.piecesOf.get('shell').some(p=>p.userData.meshes.some(m=>m.visible)),'visibility toggles affect the model and link');
document.querySelector('[data-part=shell] .eye').click();
click('bViews');document.querySelector('button[data-view=front]').click();await settle();
ok(A.goal.el===0&&A.goal.az===-90,'camera dock sets a front view');
click('bHome');click('bPanels');await settle();
ok(!by('openInsp').hidden,'inspector can be folded and reopened');
click('openInsp');click('tsApart');
ok(by('dialog').open && by('contents').textContent.includes('illustrative'),'Take apart opens the separation reference');
click('closeDialog');click('tRun');by('inspBody').querySelectorAll('button.primary')[5].click();await settle();
ok(A.state.stage==='target' && A.iso.part==='capsule' && A.iso.apart && by('record').isConnected,'the run guide reaches the capsule taken apart');
A.endInspect();A.select(null);click('tRun');
const stages=[];for(const i of [0,1,2,4]){click('tRun');by('inspBody').querySelectorAll('button.primary')[i].click();await settle();stages.push(A.state.stage+(A.state.cut?'+cut':''))}
ok(stages.join()==='facility,path,chamber+cut,target+cut','its steps walk through the scales: '+stages.join(', '));
const ask=async t=>{click('bVoice');const i=by('contents').querySelector('input');i.value=t;i.form?i.form.requestSubmit():i.dispatchEvent(new KeyboardEvent('keydown',{key:'Enter',bubbles:true}));await settle()};
await ask('beam path');ok(A.state.stage==='path','a typed command opens a scale by name');if(by('dialog').open)click('closeDialog');
await ask('inspect fuel capsule');ok(A.iso.part==='capsule','a typed command inspects a part');if(by('dialog').open)click('closeDialog');
A.setApart(true);await settle();
click('bSheets');A.keep('Fuel ice');await settle();
ok(document.querySelector('#record .sheet')?.offsetWidth>0,'keeping a sheet brings the sheet back into view');
return out;
