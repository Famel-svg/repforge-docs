// Opening animations, the same three the app draws at launch. Generated from the brand animations.
window.createIntro=svg=>{
const SHAPES={"seams": "M701.4 525.3L689.3 518.3L677 511.3L664.9 504.3L652.7 497.1L643.7 491.6M299.5 732.4L296.5 746.1L293.4 759.7L290 773.2L286.4 786.7L283.4 796.8M588.2 529.2L599.6 536.5L611 543.6L622.5 550.5L634.1 557.3L642.8 562.4M640.5 711L650.5 724.1L661.5 734.3L673.9 742.3L688 748.5L699.9 752.3M501.8 716L509.6 706.2L517.2 696.3L524.6 686.3L532 676.2L537.6 668.7M537.3 666.3L527.8 657.1L519 647.5L510.6 637.5L502.5 627.2L496.7 619.2M465.6 343L458.4 352.9L451.3 362.8L444.2 372.8L437 382.6L431.5 389.9M345.2 474L335 480.8L324.7 487.4L314.4 494L304 500.6L296.3 505.5M699.8 752.3L684 747L670.6 740.5L658.9 732.2L648.3 721.3L640.6 711.1M478.8 434.2L486.3 424.4L493.7 414.5L501 404.5L508.1 394.4L513.4 386.8M283.4 796.8L287.3 783.3L290.8 769.8L294.1 756.3L297.2 742.7L299.5 732.4M346.1 551.5L357.3 544.3L368.3 536.9L379.2 529.3L389.9 521.4L397.9 515.4", "G1": "M703 526.2C682.7 514.3 662.1 503.1 642.2 490.7C684.9 458.6 728.8 412.9 730 355.9C730.7 326.4 717.7 296.4 690.5 282.5C677.6 275.8 663 274.3 648.7 275.7C570.8 283.7 521.4 380.4 478 435.7C465.3 451.8 451.3 467.4 436.7 481.8C417.1 501 395.7 517.8 373.4 533.5C335.1 560.5 290.4 582.9 271.3 628.7C259.3 657.2 261.2 693.4 282.7 717.1C287.7 722.6 293.9 726.4 299.9 730.7C294.9 753.5 289.8 776.2 282.9 798.5C241.3 776.8 213.3 747.6 201.9 701C194.7 671.5 196.6 641 206.8 612.5C222.6 568.6 256.3 532.1 294.5 506.3C305 499.2 316.7 492.8 327.6 485.8C353.1 469.4 377 450.8 398.2 428.9C474.3 350.2 513.2 231.5 633.7 204.8C664.1 198 696.1 201.2 724.3 214.9C767.1 235.7 793.3 278.5 799.6 324.8C807.6 383.9 782 443.3 743.9 487.4C731.4 501.7 717.4 514 703 526.2Z", "G2": "M586.8 528.3C605.6 540.7 624.8 551.9 644.2 563.2C598 592.1 569.6 623 538.5 667.4C573 694.8 593.8 709.1 639.3 709.2C655 734.3 673.8 745.1 702 752.9C626.4 788.1 563.1 766.5 500.8 717.2C514.1 701.1 526.1 684.3 538.5 667.4C522.1 652.5 508.6 635.9 495.7 617.8C524.6 583.5 550.1 554.8 586.8 528.3Z", "G3": "M586.8 528.3C605.6 540.7 624.8 551.9 644.2 563.2C598 592.1 569.6 623 538.5 667.4C573 694.8 593.8 709.1 639.3 709.2C655 734.3 673.8 745.1 702 752.9C626.4 788.1 563.1 766.5 500.8 717.2C514.1 701.1 526.1 684.3 538.5 667.4C522.1 652.5 508.6 635.9 495.7 617.8C524.6 583.5 550.1 554.8 586.8 528.3Z", "W1": "M514.2 385.5C544.4 413.3 573.5 442.2 606.3 466.8C627.4 482.5 650 496.3 672.9 509.2C682.7 514.8 693.2 519.6 702.5 526C746 556.3 774.4 611 766.2 664.3C759.9 704.6 735.8 732.1 702 752.9C672.5 744.8 656.4 734.9 639.3 709.2C650 706.7 660.2 704.1 669.8 698.5C708.5 676.2 717.8 629.6 688.6 595.3C670.2 573.8 643 562.9 619.2 548.8C602.8 539.2 587 528.6 571.6 517.4C537.9 493 508 464 477.8 435.4C490.5 419.2 502.6 402.5 514.2 385.5Z", "W2": "M466.5 341.8C454.4 358.2 442.9 375 430.5 391.1C411.2 375.3 390.8 357.8 366.5 350.2C307.2 331.9 277.9 387.7 309.3 435.7C319 450.7 332.6 462.2 346.5 473.2C329.5 484.5 312.2 495.4 295 506.3C274.8 485.9 255.8 464.3 244.2 437.7C204 344.8 283.1 265.3 377.3 291.3C411 300.6 439.2 320.7 466.5 341.8Z", "W3": "M399.2 514.3C428.8 536.7 454.2 563.2 476.8 592.5C496.8 618.4 514.2 645.2 538.5 667.4C485.9 739.2 416.1 824.2 315.8 807.9C304.4 806 293.7 802.3 282.9 798.5C289.8 776.1 294.8 753.6 299.9 730.7C307.7 733.8 315.4 736.5 323.8 737.7C375.4 745.2 418.5 703.3 450.6 668.8C414.6 622.4 390.9 590.4 344.7 552.4C363.4 540.5 381.7 528.1 399.2 514.3Z"};
const C={g:'#21D478',w:'#F2EEE4',o:'#D6652F',hot:'#FF8A3D',ink:'#F2EEE4'};
const NS=svg.namespaceURI;
const el=(t,a={},p)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);p&&p.append(e);return e};
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)), mix=(a,b,t)=>a+(b-a)*t;
const span=(t,a,b)=>clamp((t-a)/(b-a));
const io=x=>x<.5?4*x**3:1-(-2*x+2)**3/2, out=x=>1-(1-x)**4;
const back=(x,s=1.7)=>1+(s+1)*(x-1)**3+s*(x-1)**2;
const hex=(a,b,t)=>'#'+[1,3,5].map(i=>Math.round(mix(parseInt(a.substr(i,2),16),parseInt(b.substr(i,2),16),t)).toString(16).padStart(2,'0')).join('');
// Centre lines, in the order one walks the knot: green from the lower left seam to the lower right one, white back.
const LINES={
 G1:[[291,765],[232,665],[262,580],[320,513],[390,465],[455,390],[500,328],[570,262],[660,238],[735,275],[765,352],[740,430],[672,508]],
 G2:[[615,546],[560,595],[517,643]],
 G3:[[520,692],[580,728],[635,740],[672,732]],
 W1:[[672,732],[720,700],[737,640],[715,570],[672,533],[600,490],[545,445],[496,410]],
 W2:[[448,367],[395,330],[340,317],[285,340],[265,390],[285,445],[321,490]],
 W3:[[372,533],[425,585],[470,640],[495,667],[460,710],[400,755],[340,774],[291,765]]};
// The pen starts a little before the seam, so the cut between the colours shows whole from the first frame.
const LEAD={G1:[345,782],W1:[612,740]};
const smooth=p=>{let d='M'+p[0];for(let i=0;i<p.length-1;i++){const a=p[i-1]||p[i],b=p[i],c=p[i+1],e=p[i+2]||c;
  d+=`C${b[0]+(c[0]-a[0])/6} ${b[1]+(c[1]-a[1])/6} ${c[0]-(e[0]-b[0])/6} ${c[1]-(e[1]-b[1])/6} ${c}`}return d};
const defs=el('defs',{},svg), root=el('g',{},svg);
const mark=el('g',{},root), seams=el('path',{d:SHAPES.seams,fill:'none',stroke:C.g,'stroke-width':3},mark);
// G2 and G3 are one outline that touches at a point: same shape, two masks.
const PIECES=['G1','G2','G3','W1','W2','W3'].map(id=>{
  const g=el('g',{},mark), d=SHAPES[id], col=id[0]=='G'?C.g:C.w;
  const m=el('mask',{id:'m'+id,maskUnits:'userSpaceOnUse',x:0,y:0,width:1024,height:1024},defs);
  const pen=el('path',{d:smooth(LEAD[id]?[LEAD[id],...LINES[id]]:LINES[id]),fill:'none',stroke:'#fff','stroke-width':112},m);
  const len=pen.getTotalLength(), run=el('path',{d:smooth(LINES[id])}).getTotalLength();
  el('path',{d},el('clipPath',{id:'c'+id},defs));
  const body=el('path',{d,fill:col,'fill-rule':'evenodd'},g);
  const glow=[0,1,2,3].map(()=>el('path',{d:smooth(LINES[id]),fill:'none',stroke:id[0]=='G'?'#D9FFE9':C.g,'stroke-width':112,opacity:0},el('g',{'clip-path':`url(#c${id})`},g)));
  return {id,g,body,pen,len,run,glow}});
const dot=el('circle',{cx:494.6,cy:524.5,r:29.6,fill:C.o},mark);
const ring=el('circle',{cx:494.6,cy:524.5,r:30,fill:'none',stroke:C.hot,'stroke-width':8,opacity:0},mark);
// Hot layer for 'fundicao': the same shapes in molten orange, masked by a cooling edge.
const pour=el('path',{},el('clipPath',{id:'pour'},defs));
const cool=el('linearGradient',{id:'cool',gradientUnits:'userSpaceOnUse',x1:0,x2:1,y1:0,y2:0},defs);
el('stop',{offset:0,'stop-color':'#000'},cool);el('stop',{offset:1,'stop-color':'#fff'},cool);
const hm=el('mask',{id:'hm',maskUnits:'userSpaceOnUse',x:-200,y:0,width:1400,height:1024},defs);el('rect',{x:-200,y:0,width:1400,height:1024,fill:'url(#cool)'},hm);
const heat=el('g',{mask:'url(#hm)',opacity:0},mark);
for(const k of ['G1','G2','W1','W2','W3'])el('path',{d:SHAPES[k],fill:C.hot,'fill-rule':'evenodd'},heat);
el('path',{d:SHAPES.seams,fill:'none',stroke:C.hot,'stroke-width':3},heat);el('circle',{cx:494.6,cy:524.5,r:29.6,fill:'#FFD08A'},heat);
// Name: letters placed one by one, with the font's own kerning.
const clip=el('rect',{},el('clipPath',{id:'nameclip'},defs)), nameBox=el('g',{'clip-path':'url(#nameclip)'},root), name=el('g',{},nameBox);
const SIZE=196,NAME='RepForge';let letters=[],reels=[],nameW=0;const reel=el('g',{opacity:0},nameBox);
function layoutName(){const c=document.createElement('canvas').getContext('2d');c.font=`800 ${SIZE}px Archivo`;c.letterSpacing='-4px';
  letters=[...NAME].map((ch,i)=>{const x=c.measureText(NAME.slice(0,i+1)).width-c.measureText(ch).width;
    const e=el('text',{'font-family':'Archivo','font-weight':800,'font-size':SIZE,fill:C.ink},name);e.textContent=ch;e._x=x;return e});
  nameW=c.measureText(NAME).width-4;
  reels=letters.map((_,i)=>Array.from({length:9+i*2},(_,j)=>{const e=el('text',{'font-family':'Archivo','font-weight':800,'font-size':SIZE,'text-anchor':'middle'},reel);e.textContent=(j*7+i*3+5)%10;return e}))}
const S1=.62,GAP=64;
let L; // resting lockup, centred
function lock(){const mw=605*S1,w=mw+GAP+nameW,x=(1920-w)/2;L={mx:x+mw/2,nx:x+mw+GAP,by:540+SIZE*.35}}
const setMark=(cx,cy,s,r=0)=>mark.setAttribute('transform',`translate(${cx} ${cy}) rotate(${r}) scale(${s}) translate(-499.5 -505.5)`);
const letter=(i,dx=0,dy=0,o=1,fill=C.ink)=>{const e=letters[i];e.setAttribute('x',L.nx+e._x+dx);e.setAttribute('y',L.by+dy);e.setAttribute('opacity',o);e.setAttribute('fill',fill)};
function reset(){setMark(L.mx,540,S1);seams.setAttribute('opacity',1);clip.setAttribute('x',0);clip.setAttribute('y',0);clip.setAttribute('width',1920);clip.setAttribute('height',1080);
  for(const p of PIECES){p.g.removeAttribute('mask');p.g.removeAttribute('transform');p.g.setAttribute('opacity',1);p.glow.forEach(g=>g.setAttribute('opacity',0))}
  dot.setAttribute('r',29.6);dot.setAttribute('fill',C.o);ring.setAttribute('opacity',0);heat.setAttribute('opacity',0);reel.setAttribute('opacity',0);mark.removeAttribute('clip-path');dot.setAttribute('cx',494.6);dot.setAttribute('cy',524.5);letters.forEach((_,i)=>letter(i));root.setAttribute('opacity',1);root.removeAttribute('transform')}
function draw(ids,p){ // reveal pieces along one continuous walk; gaps under the other ribbon cost no time
  const ps=ids.map(i=>PIECES.find(q=>q.id==i)),T=ps.reduce((a,q)=>a+q.len+30,0);let at=p*T;
  for(const q of ps){const l=q.len+30,v=clamp(at/l);at-=l;
    if(v<=0)q.g.setAttribute('opacity',0);else if(v<1){q.g.setAttribute('mask',`url(#m${q.id})`);q.pen.setAttribute('stroke-dasharray',`${v*l} 9999`)}}}
const pulse=(t,t0,d=.6,R=190)=>{const x=span(t,t0,t0+d);if(x<=0||x>=1)return;ring.setAttribute('opacity',.9*(1-x));ring.setAttribute('r',mix(30,R,out(x)));ring.setAttribute('stroke-width',mix(14,1,x))};
const A={anilha:{dur:3.8,title:'6 · Anilha',f(t){ // the mark rolls in like a plate and uncovers the name on its way
   const x=span(t,.2,1.75),e=1-(1-x)**2.6,cx=mix(2250,L.mx,e),r=(cx-L.mx)/190*180/Math.PI,w=span(t,1.75,2.6);
   setMark(cx,540,S1,r-7*Math.sin(w*Math.PI*3)*(1-w)**2);clip.setAttribute('x',cx+302*S1+6);
   letters.forEach((l,i)=>{const k=clamp((L.nx+l._x-cx-120)/200);letter(i,0,0,x<1?mix(k,1,span(t,1.3,1.75)):1)})}},
contador:{dur:4.2,title:'8 · Contador',f(t){ // the name spins like the app's numbers and stops letter by letter
   clip.setAttribute('y',540-SIZE*.5);clip.setAttribute('height',SIZE*1.12);
   reel.setAttribute('opacity',1);letters.forEach((l,i)=>{const t1=1.25+.16*i,x=span(t,.15,t1),steps=9+i*2,pos=steps*(1-(1-x)**2.2),settle=x>=1?18*Math.sin(Math.PI*span(t,t1,t1+.25)):0;
     const w=(i<7?letters[i+1]._x:nameW)-l._x;
     letter(i,0,(steps-pos)*SIZE*-1.15+settle,clamp(t*6-.6));
     reels[i].forEach((e,j)=>{const off=(steps-1-j-pos);e.setAttribute('x',L.nx+l._x+w/2);e.setAttribute('y',L.by-off*SIZE*1.15);
       e.setAttribute('opacity',j<steps&&Math.abs(off)<1.2?clamp(t*6-.6):0);e.setAttribute('fill','#9AA69F')})});
   const p=io(span(t,.3,2.35));draw(['G1','G2','G3'],p);draw(['W1','W2','W3'],p);seams.setAttribute('opacity',p>=1?1:0);
   dot.setAttribute('r',29.6*(t<2.5?0:back(span(t,2.5,2.9),3)));pulse(t,2.55)}},
mergulho:{dur:4,title:'9 · Mergulho',f(t){ // starts inside the dot and pulls back until the whole brand is in view
   const z=span(t,.1,1.95),e=io(z),s=S1*Math.exp(Math.log(170)*(1-e)),mx=mix(960-(494.6-499.5)*s,L.mx,io(span(t,1.45,2.2))),my=mix(540-(524.5-505.5)*s,540,io(span(t,1.45,2.2)));
   setMark(mx,my,s,-120*(1-e));
   if(t<2.2){const a=-120*(1-e)*Math.PI/180,k=1-io(span(t,1.45,2.2)),vx=-4.9*s,vy=19*s;setMark(mix(L.mx,960-(vx*Math.cos(a)-vy*Math.sin(a)),k),mix(540,540-(vx*Math.sin(a)+vy*Math.cos(a)),k),s,-120*(1-e))}
   letters.forEach((l,i)=>{const x=out(span(t,1.75+.03*i,2.5+.03*i));letter(i,(l._x*.2+90)*(1-x),0,clamp(x*1.4))})}}};
const SPEED=1.35,END={anilha:2.5,contador:3,mergulho:2.65};let last,run=0;
const ready=document.fonts.load(`800 ${SIZE}px Archivo`).then(()=>{layoutName();lock();reset()});
return {ready,async play(onEnd){await ready;const me=++run,names=Object.keys(A).filter(n=>n!==last),n=last=names[Math.random()*names.length|0];let t=0,p;
  const tick=now=>{if(me!==run)return;t+=Math.min((now-(p??now))/1000,.1)*SPEED;p=now;reset();A[n].f(Math.min(t,END[n]));t<END[n]?requestAnimationFrame(tick):onEnd()};
  reset();A[n].f(0);requestAnimationFrame(tick);return n},stop(){run++}}};
