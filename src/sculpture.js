// Monochrome kinetic studies. One renderer runs per service page.
const canvas = document.querySelector(".sculpture");
const ctx = canvas.getContext("2d");
const { PI, sin, cos } = Math;
const turn = PI * 2;
const polar = (r, a) => [r * cos(a), r * sin(a)];
const series = (n, fn) => Array.from({length:n}, (_,i) => fn(i, i / n));
const black = "#090909";
const white = "#fff";
const metallic = ["#222","#aaa","#fff","#888","#151515","#444","#eee","#888","#151515"];
function tint(gradient, stops) {
  stops.forEach((color,i) => gradient.addColorStop(i/(stops.length-1),color));
  return gradient;
}
function chrome(a, r=210, palette=metallic) {
  const [x,y]=polar(r,a);
  return tint(ctx.createLinearGradient(-x,-y,x,y),palette);
}
function finish(fill, stroke, width) {
  if (fill) { ctx.fillStyle=fill; ctx.fill(); }
  if (stroke) { ctx.strokeStyle=stroke;ctx.lineWidth=width;ctx.stroke(); }
}
function path(points,fill,stroke,width=1) {
  ctx.beginPath();
  for(const [x,y] of points) ctx.lineTo(x,y);
  if(fill) ctx.closePath();
  finish(fill,stroke,width);
}
function oval(x,y,rx,ry,angle,fill,stroke,width=1) {
  ctx.beginPath();
  ctx.ellipse(x,y,rx,ry,angle,0,turn);
  finish(fill,stroke,width);
}
function disc(x,y,r,fill,stroke,w) { oval(x,y,r,r,0,fill,stroke,w); }
function pearl(x,y,r) {
  const g=ctx.createRadialGradient(x-r*.38,y-r*.46,0,x,y,r);
  disc(x,y,r,tint(g,["#fff","#ccc","#555","#0a0a0a","#333"]),black,.9);
}
function local(x,y,a,fn) {
  ctx.save();ctx.translate(x,y);ctx.rotate(a);fn();ctx.restore();
}
const cursor=[[0,0],[12,94],[34,70],[58,111],[78,100],[55,59],[90,54]];

function websites(t) {
  local(0,0,-.34,()=>{
    disc(0,0,211,black);
    // Project the meridians and parallels on the outward face of a globe.
    for (let i=-9;i<=9;i++) {
      const y=210*sin(i*PI/20),r=210*cos(i*PI/20);
      oval(0,y,r,r*.16,0,null,"#777",1);
    }
    for(let i=0;i<28;i++){
      const angle=(i*PI/28+t*.34)%PI;
      const pts=series(61,j=>{
        const a=PI*j/60;
        return [210*sin(a)*cos(angle),210*(.987*cos(a)+.16*sin(a)*sin(angle))];
      });
      path(pts,null,white,1.7);
    }
    oval(0,0,284,72,0,null,black,2);
    const a=t*.94;
    pearl(284*cos(a),72*sin(a),12+4*sin(a));
    ctx.beginPath();ctx.ellipse(0,0,284,72,0,0,PI);finish(null,white,6);
    ctx.beginPath();ctx.ellipse(0,0,284,72,0,0,PI);finish(null,black,2);
  });
  const x=85+36*sin(t),y=43+40*cos(t*.75);
  local(x,y,-.06,()=>{
    const pulse=(t*.55)%1;
    disc(0,0,68*pulse,null,'rgba(255,255,255,'+(1-pulse)+')',3);
    path(cursor,white,black,5);
  });
}

function apps(t) {
  // A stack of floating phone components, separated along the depth axis.
  const spread=33+23*(1+sin(t*1.06));
  for(let i=3;i>=0;i--){
    local(0,(i-1.5)*spread,-.11+.07*sin(t),()=>{
      ctx.scale(1,.59);
      ctx.rotate(-.86+.12*cos(.68*t));
      const plate=(y,fill,stroke)=>{
        ctx.beginPath();ctx.roundRect(-125,y-235,250,470,39);finish(fill,stroke,2);
      };
      plate(9,black,black);
      plate(0,i===0?black:chrome(t*.48+i,210,["#888","#fff","#aaa","#f8f8f8"]),black);
      if(i===0){
        ctx.beginPath();ctx.roundRect(-116,-226,232,452,34);finish(null,"#ccc",2);
        oval(0,-204,27,5,0,"#999");
        path([[-33,207],[33,207]],null,white,5);
        for(let j=0;j<18;j++) {
          const a=j*.095+t*.35;
          oval(0,0,83,25+9*sin(t+j*.2),a,null,white,1.7);
        }
      }
    });
  }
}

const zMark=[[-149,-156],[149,-156],[149,-99],[-53,92],[149,92],[149,156],[-149,156],[-149,99],[53,-92],[-149,-92]];
function branding(t) {
  // A stack of Z-shaped metal sheets opens into a fan and returns to the mark.
  const fan=(1-cos(t*1.1))*.5;
  for(let i=23;i>=0;i--){
    const depth=i/23;
    local((depth-.5)*(44+65*fan),(.5-depth)*(35+70*fan),(.5-depth)*fan*.96-.12,()=>{
      path(zMark,i===0?chrome(.5+t*.65,184,["#111","#555","#060606","#2b2b2b","#050505"]):black,white,1.8);
      if(i===0)path(zMark,null,black,2);
    });
  }
}

function video(t) {
  const open=58+60*(1+sin(1.18*t))*.5;
  disc(0,0,236,chrome(t*.5),black,2);
  disc(0,0,225,black);
  for(let i=0;i<120;i++) {
    const a=i*turn/120+.14*t;
    path([polar(i%5?209:201,a),polar(219,a)],null,i%5?"#aaa":white,1.6);
  }
  disc(0,0,194,"#111","#777",1);
  local(0,0,t*.24,()=>{
    for(let i=0;i<9;i++){
      const a=i*turn/9,b=a+turn/9;
      const sweep=.8-open*.003;
      const g=chrome(a+1,193,["#111","#888","#ddd","#333","#000"]);
      ctx.beginPath();ctx.moveTo(...polar(open,a));
      ctx.lineTo(...polar(189,a+sweep));ctx.arc(0,0,189,a+sweep,b+sweep);
      ctx.lineTo(...polar(open,b));ctx.closePath();finish(g,black,2);
    }
  });
  path([[-14,-28],[30,0],[-14,28]],white);
}

function marketing(t) {
  // A machined horn sends social reactions out in staggered waves.
  local(-46,12,-.42+.04*sin(t),()=>{
    const metal=tint(ctx.createLinearGradient(0,-118,0,118),metallic);
    const grip=[[ -117,35],[-55,34],[-74,82],[-56,184],[-103,184],[-129,81]];
    path(grip,black,black,6);
    for(let i=0;i<10;i++)path([[-115+i*1.9,90+i*9],[-81+i*1.8,90+i*9]],null,"#999",2);
    oval(-171,0,26,40,0,metal,black,3);
    ctx.beginPath();ctx.roundRect(-170,-54,109,108,19);finish(black,black,3);
    for(let x=-150;x<-91;x+=9)oval(x,0,10,52,0,null,"#bbb",1.6);
    ctx.beginPath();ctx.moveTo(-88,-54);
    ctx.bezierCurveTo(-4,-56,65,-98,137,-153);
    ctx.lineTo(137,153);ctx.bezierCurveTo(65,98,-4,56,-88,54);
    ctx.closePath();finish(metal,black,3);
    oval(137,0,64,157,0,chrome(.6+t*.3),black,4);
    oval(137,0,54,146,0,black,white,2);
    for(let i=0;i<12;i++)oval(137-i*2.5,0,52-i*3,141-i*10,0,null,"#555",1);
    oval(128,0,19,44,0,metal,black,2);
    for(let i=0;i<3;i++){
      const p=(i/3+t*.48)%1;
      ctx.globalAlpha=sin(p*PI);
      ctx.beginPath();ctx.ellipse(200+p*82,0,26,48+p*66,0,-1.25,1.25);finish(null,black,5);
    }
    ctx.globalAlpha=1;
  });
  const icons=[
    "M0 15C-6 9-24-3-15-13Q-8-20 0-10Q8-20 15-13C24-3 6 9 0 15Z",
    "M-17-12H17V10H-4L-13 18V10H-17Z",
    "M-18-5L18-17L7 18L-1 3L12-11L-5 0Z"
  ];
  [[-150,-150],[174,121],[12,-219]].forEach(([x,y],i)=>{
    const a=t*1.7+i*2;
    local(x+10*cos(a),y+15*sin(a),.1*cos(a),()=>{
      const r=37+4*sin(a);
      disc(3,4,r,black);
      disc(0,0,r,i===1?white:black,black,2);
      ctx.scale(r/30,r/30);
      ctx.fillStyle=i===1?black:white;
      ctx.fill(new Path2D(icons[i]));
    });
  });
}

function crm(t) {
  // The active contact moves through three sales stages.
  const phase=(t*.34+.3)%4;
  const ease=x=>.5-.5*cos(PI*Math.min(1,Math.max(0,x)));
  const step=ease((phase-.66)*3)+ease((phase-1.66)*3)-2*ease((phase-3.3)*2);
  const stages=["LEAD","CONTACT","WON"];
  const selected=Math.round(step);
  for(const side of [-1,1]){
    local(side*(94+12*sin(t)), -44+10*cos(t),side*.31,()=>{
      ctx.beginPath();ctx.roundRect(-124,-134,248,260,22);finish(chrome(.4+t*.21),black,3);
      ctx.beginPath();ctx.roundRect(-116,-126,232,244,17);finish("#181818",white,2);
      for(let i=0;i<7;i++)path([[-92,-85+i*26],[92,-85+i*26]],null,"#999",2);
    });
  }
  local(0,-43+9*sin(t),-.05+.06*sin(.7*t),()=>{
    ctx.beginPath();ctx.roundRect(-164,-142,328,284,24);finish(black,black,3);
    ctx.beginPath();ctx.roundRect(-164,-152,328,284,24);finish(white,black,3);
    ctx.beginPath();ctx.roundRect(-42,-134,84,12,6);finish(black);
    disc(0,-23,73,chrome(.3+t*.42,86),black,2);
    disc(0,-23,64,black);
    disc(0,-39,22,white);
    ctx.beginPath();ctx.ellipse(0,12,40,24,0,PI,turn);finish(white);
    for(let i=0;i<2;i++)path([[-86+i*27,79+i*22],[86-i*27,79+i*22]],null,i?"#888":black,8);
    local(109,63,0,()=>{
      disc(0,0,32,black,white,3);
      if(selected===2)path([[-14,0],[-4,10],[15,-11]],null,white,5);
      else if(selected===1){
        ctx.strokeStyle=white;ctx.lineWidth=3;ctx.strokeRect(-16,-11,32,22);
        path([[-16,-11],[0,2],[16,-11]],null,white,3);
      } else path([[-13,0],[13,0],[0,0],[0,-13],[0,13]],null,white,4);
    });
  });
  path([[-170,166],[170,166]],null,"#bbb",3);
  path([[-170,166],[-170+step*170,166]],null,black,4);
  ctx.textAlign="center";
  stages.forEach((name,i)=>{
    const x=(i-1)*170;
    disc(x,166,12,white,black,2);
    ctx.fillStyle=i===selected?black:"#666";
    ctx.font=(i===selected?"bold ":"")+"20px Arial";
    ctx.fillText(name,x,216);
  });
  pearl(-170+step*170,166,19);
}

const render={websites,apps,branding,video,marketing,crm}[canvas.dataset.scene];
const reduced=matchMedia("(prefers-reduced-motion: reduce)");
let visible=false, frame=0, last=0, elapsed=0, target=0, tilt=0;
function draw() {
  const scale=canvas.width/640;
  ctx.setTransform(scale,0,0,scale,canvas.width/2,canvas.height/2);
  ctx.clearRect(-320,-320,640,640);
  ctx.lineJoin="round";
  const shade=tint(ctx.createRadialGradient(0,0,0,0,0,1),["#0003","#0000"]);
  ctx.save();ctx.translate(0,274);ctx.scale(174,14);
  disc(0,0,1,shade);ctx.restore();
  local(0,-5+6*sin(elapsed),tilt,()=>render(elapsed));
}
function tick(now){
  if(now-last>=32){
    elapsed+=Math.min(now-last,65)/1000;
    last=now; tilt+=(target-tilt)*.11;
    draw();
  }
  frame=requestAnimationFrame(tick);
}
function sync(){
  cancelAnimationFrame(frame);
  draw();
  if(visible && !document.hidden && !reduced.matches)frame=requestAnimationFrame(tick);
}
new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()}).observe(canvas);
reduced.onchange=sync;
document.addEventListener("visibilitychange",sync);
canvas.onpointermove=e=>{target=(e.offsetX/canvas.clientWidth-.5)*.35};
canvas.onpointerleave=()=>{target=0};
draw();
