'use strict';
const $ = id => document.getElementById(id);
const esc = s => String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const num = n=>Number(n).toFixed(2);
const signed = n=>(n<0?'−':'+')+num(Math.abs(n));
const median = values => {
  const x = values.slice().sort((a,b)=>a-b);
  const mid = Math.floor(x.length/2);
  return x.length%2 ? x[mid] : (x[mid-1]+x[mid])/2;
};
const medText = n=>n.toFixed(3).replace(/0$/,'');
const tint = p=>p.rho<0?'#087669':'#b44620';
const compare = (a,b)=>a.name.localeCompare(b.name,'en');
const byStrength = (a,b)=>Math.abs(b.rho)-Math.abs(a.rho)||a.se-b.se||compare(a,b);

if(typeof predictors==='undefined' || predictors.length!==57) $('error').hidden=false;
else start();

function start(){
  $('app').hidden=false;
  const rows=predictors.map(p=>({...p,direction:p.rho<0?'Negative':'Positive'}));
  const options = [
    ['direction','Direction',['Negative','Positive']],
    ['action','Actionability',[...levels].reverse()],
    ['category','Domain',[...new Set(rows.map(r=>r.category))]],
    ['significance','Significance',['Significant','Not significant']]
  ];
  let view='plot', visible=[], selected, sort='name', order=1, result=[], fields=[];
  const filters=[];
  const details=document.querySelectorAll.bind(document,'details');
  const close=()=>details().forEach(d=>d.open=false);
  for(const [key,title,values] of options){
    const box=document.createElement('details');
    box.id=key;
    box.innerHTML='<summary>'+title+'</summary><div class="menu"><div class="row"><button>All</button><button>None</button></div>'+
      values.map(s=>'<label><input type="checkbox" checked value="'+esc(s)+'">'+esc(s)+'</label>').join('')+'</div>';
    $('filters').insertBefore(box,$('bounds'));
    const inputs=[...box.querySelectorAll('input')];
    const selectAll=v=>inputs.forEach(input=>input.checked=v);
    box.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{selectAll(!i);apply()});
    box.onchange=apply;
    filters.push({key,title,inputs,selectAll,summary:box.querySelector('summary')});
  }
  for(const box of details()){
    box.ontoggle=()=>{
      if(!box.open)return;
      details().forEach(d=>{if(d!==box)d.open=false});
      const menu=box.querySelector('.menu');
      if(innerWidth>920){
        menu.style.left='0';
        const extra=Math.max(0,menu.getBoundingClientRect().right-innerWidth+12);
        menu.style.left=-extra+'px';
      }else menu.style.left='';
    };
  }
  const limits=[...$('bounds').querySelectorAll('input')];
  const clearLimits=()=>limits.forEach(el=>el.value='');
  $('bounds').oninput=apply;
  $('clearLimits').onclick=()=>{clearLimits();apply()};
  document.addEventListener('click',e=>{if(!e.target.closest('details'))close()});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'){
    const open=document.querySelector('details[open]');
    if(open){close();open.querySelector('summary').focus()}
  }});
  $('query').oninput=apply;
  $('help').onclick=()=>document.querySelector('dialog').showModal();
  const tabs=[...document.querySelectorAll('[data-view]')];
  for(const tab of tabs)tab.onclick=()=>switchView(tab.dataset.view);
  function switchView(name){
    view=name;
    for(const tab of tabs)tab.setAttribute('aria-pressed',view===tab.dataset.view);
    if(view==='source'&&!$('source').querySelector('iframe').hasAttribute('src'))
      $('source').querySelector('iframe').src=$('pdf').href+'#page=11';
    if(view==='definitions'&&!['name','category','definition'].includes(sort)){sort='name';order=1}
    apply();
  }
  function apply(){
    $('message').textContent='';
    const q=$('query').value.trim().toLowerCase();
    visible=rows.filter(p=>[p.name,p.category,p.definition].some(t=>t.toLowerCase().includes(q)));
    for(const {key,title,inputs,summary} of filters){
      const on=inputs.filter(i=>i.checked).map(i=>i.value);
      const active=on.length!==inputs.length;
      summary.textContent=title+(active?' ('+on.length+')':'');
      summary.classList.toggle('active',active);
      visible=visible.filter(p=>on.includes(p[key]));
    }
    const activeLimits=limits.filter(el=>el.value!=='');
    $('bounds').querySelector('summary').classList.toggle('active',!!activeLimits.length);
    for(const input of activeLimits){
      const field=input.id.slice(0,-3);
      visible=visible.filter(p=>input.id.endsWith('Min') ? p[field]>=input.valueAsNumber : p[field]<=input.valueAsNumber);
    }
    const hide=view==='source', empty=!visible.length;
    $('filters').hidden=$('count').hidden=hide;
    $('count').textContent=visible.length+' of '+rows.length+' predictors';
    $('empty').hidden=hide||!empty;
    $('source').hidden=!hide;
    $('plot').hidden=view!=='plot'||empty;
    $('table').hidden=hide||empty||view==='plot';
    if(hide||empty)return;
    const alpha=visible.slice().sort(compare);
    if(!visible.includes(selected))selected=visible.slice().sort(byStrength)[0];
    if(view==='plot'){
      $('picker').innerHTML=alpha.map(p=>'<option value="'+p.id+'">'+esc(p.name)+'</option>').join('');
      $('prev').disabled=$('next').disabled=alpha.length===1;
      select(selected);
    }else drawTable();
  }
  for(const b of document.querySelectorAll('.reset'))b.onclick=()=>{
    filters.forEach(f=>f.selectAll(true));$('query').value='';
    clearLimits();selected=null;sort='name';order=1;apply();
  };
  function select(p){
    selected=p;
    $('picker').value=String(p.id);
    const same=visible.filter(a=>a!==p&&Math.abs(a.rho)===Math.abs(p.rho)&&a.se===p.se);
    const others=same.map(a=>'<button data-id="'+a.id+'">'+esc(a.name)+'</button>').join(', ');
    $('detail').innerHTML='<p class="category">'+esc(p.category)+'</p><h2>'+esc(p.name)+'</h2>'+
      '<p>'+esc(p.definition)+'</p><div class="metrics"><div><span>Correlation (ρ)</span><b style="color:'+(p.rho<0?'#65e2ca':'#ffb58d')+'">'+signed(p.rho)+'</b></div>'+
      '<div><span>Standard error</span><b>'+num(p.se)+'</b></div></div>'+
      '<dl><dt>Actionability</dt><dd>'+p.action+'</dd><dt>Significance</dt><dd>'+p.significance+'</dd></dl>'+
      (others?'<p class="shared">Same chart position as '+others+'</p>':'');
    $('detail').querySelectorAll('button').forEach(b=>b.onclick=()=>select(rows[+b.dataset.id]));
    draw();
  }
  $('picker').onchange=()=>select(rows[+$('picker').value]);
  for(const [dir,delta] of [['prev',-1],['next',1]])$(dir).onclick=()=>{
    const el=$('picker');el.selectedIndex=(el.selectedIndex+delta+visible.length)%visible.length;
    select(rows[+el.value]);
  };
  function draw(){
    if($('plot').hidden||!visible.length)return;
    const w=$('chart').clientWidth,h=$('chart').clientHeight;
    if(!w||!h)return;
    const X=n=>46+(w-62)*n/.6, Y=n=>h-32-(h-51)*n/.12;
    const mx=median(visible.map(p=>Math.abs(p.rho))),my=median(visible.map(p=>p.se));
    const small=w<560;
    $('medians').textContent='Filtered medians · |ρ| '+medText(mx)+' · SE '+medText(my);
    $('tooltip').hidden=true;
    const svg=$('scatter');
    const result=[];
    const line=(x,y,x2,y2,c='#dfe6e6',dash='')=>'<line x1="'+x+'" y1="'+y+'" x2="'+x2+'" y2="'+y2+'" stroke="'+c+'" stroke-dasharray="'+dash+'"/>';
    const tick=(x,y,n,anchor)=>'<text x="'+x+'" y="'+y+'" text-anchor="'+anchor+'">'+n+'</text>';
    for(let i=0;i<=6;i++){
      const n=i/10;
      result.push(line(X(n),Y(0),X(n),Y(.12)),tick(X(n),h-10,n.toFixed(1),'middle'));
    }
    for(let i=0;i<=4;i++){
      const n=i*.03;
      result.push(line(X(0),Y(n),X(.6),Y(n)),tick(X(0)-9,Y(n)+4,num(n),'end'));
    }
    result.push(line(X(mx),Y(0),X(mx),Y(.12),'#647a83','5 4'),line(X(0),Y(my),X(.6),Y(my),'#647a83','5 4'));
    const spots=new Map();
    for(const p of visible){
      const key=Math.abs(p.rho)+'/'+p.se;
      if(!spots.has(key))spots.set(key,[]);
      spots.get(key).push(p);
    }
    const centers=[...spots.values()].map(items=>{
      const p=items.includes(selected)?selected:items.slice().sort((a,b)=>levels.indexOf(b.action)-levels.indexOf(a.action))[0];
      const r=Math.sqrt(26+levels.indexOf(p.action)*24)*(small ? .78 : 1);
      return {p,items,x:X(Math.abs(p.rho)),y:Y(p.se),r};
    }).sort((a,b)=>Number(b.p===selected)-Number(a.p===selected)||byStrength(a.p,b.p));
    const blocked=centers.map(({x,y,r})=>[x-r-3,y-r-3,x+r+3,y+r+3]);
    const ctx=document.createElement('canvas').getContext('2d');
    ctx.font='600 '+(innerWidth<=650?12:13)+'px "Segoe UI", Arial';
    let remaining=small?7:Math.max(14,Math.floor(w/44));
    for(const {p,x,y,r,items} of centers){
      if(!remaining)break;
      const name=p.name, width=ctx.measureText(name).width+8;
      const places=[[x+r+5,y],[x-r-width-5,y],[x-width/2,y-r-13],[x-width/2,y+r+13],
        [x-width+6,y-r-13],[x-6,y+r+13],[x-width+6,y+r+13],[x-6,y-r-13]];
      let placed=false;
      for(const [sx,sy] of places){
        if(sx<38||sx+width>w||sy<9||sy>h-39)continue;
        if(blocked.some(([a,b,c,d])=>sx<c&&sx+width>a&&sy-10<d&&sy+10>b))continue;
        blocked.push([sx,sy-10,sx+width,sy+10]);
        result.push('<text class="label" data-id="'+p.id+'" x="'+(sx+4)+'" y="'+(sy+4)+'" style="fill:'+tint(p)+'">'+esc(name)+'</text>');
        placed=true;remaining--;break;
      }
      if(!placed&&p===selected&&width<w-52){
        const sx=Math.max(43,Math.min(w-width,x-width/2));
        const slots=Array.from({length:Math.floor((h-49)/20)},(_,i)=>Y(.12)+2+i*20);
        for(const y2 of slots.sort((a,b)=>Math.abs(a-y)-Math.abs(b-y))){
          if(blocked.some(([a,b,c,d])=>sx<c&&sx+width>a&&y2-10<d&&y2+10>b))continue;
          blocked.push([sx,y2-10,sx+width,y2+10]);
          result.push(line(x,y,sx+width/2,y2,tint(p)), '<text class="label" data-id="'+p.id+'" x="'+(sx+4)+'" y="'+(y2+4)+'" style="fill:'+tint(p)+'">'+esc(name)+'</text>');break;
        }
      }
    }
    for(const {p,x,y,r,items} of centers.reverse()){
      const ring=(radius,stroke,sw)=>'<circle r="'+radius+'" fill="none" stroke="'+stroke+'" stroke-width="'+sw+'"/>';
      result.push('<g transform="translate('+x+' '+y+')" class="point" data-id="'+p.id+'">',
        '<circle r="'+Math.max(9,r)+'" fill="transparent"/>',
        items.length>1?ring(r+2,'#59737c',1):'',
        p===selected?ring(r+5,'#132a37',2):'',
        '<circle class="main" r="'+r+'" fill="'+tint(p)+'" stroke="#fff" stroke-width="1" fill-opacity=".92"/>',
        '<path d="M-3 0H3'+(p.rho>0?'M0 -3V3':'')+'" stroke="white" stroke-width="1.4" pointer-events="none"/></g>');
    }
    svg.innerHTML=result.join('');
    for(const el of svg.querySelectorAll('[data-id]')){
      const p=rows[+el.dataset.id], items=spots.get(Math.abs(p.rho)+'/'+p.se);
      el.onclick=()=>select(items[(items.indexOf(selected)+1)%items.length]);
      el.onpointermove=e=>{
        if(e.pointerType==='touch')return;
        const tip=$('tooltip'),box=svg.getBoundingClientRect();
        tip.textContent=items.map(q=>q.name+'  '+signed(q.rho)+' · SE '+num(q.se)).join('\n');
        tip.hidden=false;
        tip.style.left=Math.max(0,Math.min(w-tip.offsetWidth,e.clientX-box.left+12))+'px';
        tip.style.top=Math.max(0,e.clientY-box.top-tip.offsetHeight-12)+'px';
      };
      el.onpointerleave=()=>$('tooltip').hidden=true;
    }
  }
  new ResizeObserver(draw).observe($('chart'));
  const headers={name:'Predictor',category:'Domain',rho:'Correlation (ρ)',se:'Standard error',direction:'Direction',action:'Actionability',significance:'Significance',definition:'Definition'};
  const numeric=k=>k==='rho'||k==='se';
  function drawTable(){
    fields=view==='data'?['name','category','rho','se','direction','action','significance']:['name','category','definition'];
    result=visible.slice().sort((a,b)=>{
      const diff=numeric(sort)?a[sort]-b[sort]:sort==='action'?levels.indexOf(a.action)-levels.indexOf(b.action):a[sort].localeCompare(b[sort],'en');
      return order*diff||compare(a,b);
    });
    $('exportLabel').textContent='Export '+result.length+' matching '+(result.length===1?'row':'rows');
    const head=document.querySelector('thead');
    head.innerHTML='<tr>'+fields.map(key=>'<th scope="col" class="'+(numeric(key)?'number':'')+'" aria-sort="'+(key!==sort?'none':order===1?'ascending':'descending')+'"><button data-sort="'+key+'">'+headers[key]+(key!==sort?' ↕':order===1?' ↑':' ↓')+'</button></th>').join('')+'</tr>';
    for(const button of head.querySelectorAll('button'))button.onclick=()=>{
      const k=button.dataset.sort;order=sort===k?-order:1;sort=k;drawTable();
      head.querySelector('[data-sort="'+k+'"]').focus();
    };
    const body=document.querySelector('tbody');
    body.innerHTML=result.map(p=>'<tr>'+fields.map(k=>{
      if(k==='name')return '<td><button class="link" data-key="'+p.id+'">'+esc(p.name)+'</button></td>';
      if(numeric(k))return '<td class="number">'+(k==='rho'?signed(p.rho):num(p.se))+'</td>';
      return '<td class="'+k+'">'+esc(p[k])+'</td>';
    }).join('')+'</tr>').join('');
    for(const b of body.querySelectorAll('button'))b.onclick=()=>{
      selected=rows[+b.dataset.key];switchView('plot');$('picker').focus({preventScroll:true});
      $('plot').scrollIntoView({block:'nearest'});
    };
    document.querySelector('.scroll').scrollTop=0;
  }
  for(const kind of ['copy','csv','xlsx'])$(kind).onclick=async()=>{
    const matrix=[fields.map(k=>headers[k]),...result.map(p=>fields.map(k=>p[k]))];
    try{
      await exportRows(matrix,kind,'turnover-'+view);
      $('message').textContent=kind==='copy'?'Copied.':'Download ready.';
    }catch(e){$('message').textContent='Export failed. Try CSV.'}
  };
  apply();
}
