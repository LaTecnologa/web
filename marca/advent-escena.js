// Coordenades de la fotografia original. Els llums i les joguines comparteixen el mateix escenari.
(() => {
  const scene=document.querySelector('.ad-scene');
  const canvas=scene?.querySelector('canvas'),ctx=canvas?.getContext('2d');
  if(!ctx) return;
  const control=scene.querySelector('.ad-motion');
  const reader=document.querySelector('#ad-reader');
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  const {sin,cos,PI}=Math;
  const lights=[[42,99],[86,152],[133,231],[92,311],[175,375],[101,417],[166,466],[115,547],[234,568],[245,662],[36,682],[198,710],
    [176,18],[272,117],[346,61],[474,86],[571,20],[1054,16],[1093,56],[1149,113],[1206,20],[1352,69],[1387,202],[1485,264],[1314,246]];
  const candles=[[1423,112,33],[1478,164,35],[1206,632,22],[1171,674,19],[1184,696,15]];
  function glow(x,y,r,color) {
    const light=ctx.createRadialGradient(x,y,0,x,y,r);
    light.addColorStop(0,color);
    light.addColorStop(1,'#ffb04500');
    ctx.fillStyle=light;
    ctx.fillRect(x-r,y-r,2*r,2*r);
  }
  function glint(x,y,r) {
    glow(x,y,2*r,'#ffce6baa');
    ctx.fillStyle='#fff9cc';
    ctx.beginPath();
    for(let i=0;i<8;i++) {
      const l=i%2?r*.13:r;
      ctx.lineTo(x+cos(i*PI/4)*l,y+sin(i*PI/4)*l);
    }
    ctx.fill();
  }
  function flame(x,y,w,h,wind,color) {
    const flameLight=ctx.createLinearGradient(x,y,x,y-h);
    flameLight.addColorStop(0,'#ffb32a00');
    flameLight.addColorStop(.24,color);
    flameLight.addColorStop(.57,color);
    flameLight.addColorStop(1,'#ff701400');
    ctx.fillStyle=flameLight;
    ctx.beginPath();
    ctx.moveTo(x,y);
    ctx.bezierCurveTo(x-w,y-h*.23,x+wind-w*.18,y-h*.55,x-wind*.55,y-h);
    ctx.bezierCurveTo(x+wind+w*.28,y-h*.58,x+w,y-h*.21,x,y);
    ctx.fill();
  }
  function fire(t) {
    ctx.globalCompositeOperation='screen';
    glow(1475,610,165+16*sin(t*9),'#ff70154d');
    for(let i=0;i<9;i++) {
      const p=1.8*i,tick=t*(4+i*.45);
      const x=1439+i*12,y=643+sin(p)*10,h=(70+84*sin(PI*i/9))*(.84+.24*sin(tick+p)+.17*sin(1.7*tick));
      const wind=12*sin(.84*tick+p)+7*cos(2*tick);
      flame(x,y,21,h,wind,'#ff60025e');
      flame(x,y,9,h*.67,wind*.38,'#ffcb405c');
      const life=(t*.55+i*.318)%1;
      glow(x+8*sin(p+t*5),y-205*life,4*(1-life),'#ffbe4a');
    }
    for(const [x,y,h] of candles) {
      const wave=sin(x+t*6)+.7*cos(y+t*12);
      glow(x,y-h*.5,h*(1.55+.18*wave),'#ff8b3180');
      flame(x,y,8,h+wave*3,wave*2,'#ffda78e0');
      flame(x,y,4,h*.58,wave,'#fffada');
    }
    ctx.globalCompositeOperation='source-over';
  }

  // Circuit en ovale. La profunditat determina la posició dels rails, la mida i l’ordre dels vagons.
  const straight=858,radius=153,half=straight+PI*radius,loop=2*half;
  function track(s) {
    s=(s%loop+loop)%loop;
    const sign=s<half?1:-1,d=s%half,a=Math.max(0,d-straight)/radius;
    const x=d<straight?d-straight/2:straight/2+radius*sin(a);
    return {x:x*sign,z:radius*cos(a)*sign,c:cos(a)*sign,s:sin(a)*sign};
  }
  function project(x,z,h=0) {
    const scale=1580/(1580-z);
    return [768+x*scale,930+(.33*z-h)*scale];
  }
  function model(p) {
    return (u,v,h)=>project(p.x+p.c*u+p.s*v,p.z-p.s*u+p.c*v,h);
  }
  function shape(c,points,color,width=0) {
    c.beginPath();
    for(const pt of points) c.lineTo(...pt);
    if(width) {
      c.lineWidth=width;
      c.strokeStyle=color;
      c.stroke();
    } else {
      c.fillStyle=color;
      c.fill();
    }
  }
  const rails=document.createElement('canvas');
  rails.width=1536;rails.height=175;
  const rail=rails.getContext('2d');
  rail.translate(0,-849);
  for(let i=0;i<172;i++) {
    const f=model(track(i*loop/172));
    shape(rail,[f(0,-20,0),f(0,20,0)],'#361707',9);
    shape(rail,[f(0,-20,2),f(0,20,2)],'#7e451d',7);
  }
  for(const v of [-13,13]) {
    const points=Array.from({length:481},(_,i)=>model(track(i*loop/480))(0,v,4));
    shape(rail,points,'#251307',5);
    shape(rail,points.map(([x,y])=>[x,y-2]),'#dfaf6c',1.8);
  }

  function wagon(p,type,distance) {
    const f=model(p),side=Math.sign(p.c)||1,end=-Math.sign(p.s)||1;
    const [x,y]=f(0,0,0);
    ctx.fillStyle='#1d0c03aa';
    ctx.beginPath();ctx.ellipse(x,y,49*Math.abs(p.c)+18,8+11*Math.abs(p.s),0,0,PI*2);ctx.fill();
    // Caixes de fusta lacada. Només cal pintar les tres cares que miren a la càmera.
    function box(u,v,h,length,depth,height,front,edge,top) {
      const a=u-length/2,b=u+length/2,l=v-depth/2,r=v+depth/2,k=h+height;
      const i=end>0?b:a,j=side>0?r:l;
      shape(ctx,[f(i,l,h),f(i,r,h),f(i,r,k),f(i,l,k)],edge);
      const face=ctx.createLinearGradient(...f(u,j,h),...f(u,j,k));
      face.addColorStop(0,edge);
      face.addColorStop(.52,front);
      face.addColorStop(1,top);
      shape(ctx,[f(a,j,h),f(b,j,h),f(b,j,k),f(a,j,k)],face);
      shape(ctx,[f(a,l,k),f(b,l,k),f(b,r,k),f(a,r,k)],top);
    }
    const brass=['#e9ad49','#975016','#ffdf83'],red=['#b51627','#74101b','#f14936'];
    const black=['#282124','#120f15','#56403a'],blue=['#163048','#191c2d','#405472'];
    const length=type===0?104:82;
    box(0,0,13,length,38,7,...red);
    box(0,0,20,length,40,2,...brass);
    box(0,0,10,length+13,5,4,...black);
    for(const u of (type===0?[-32,-4,30]:[-25,25])) {
      const r=type===0&&u<10?12:9,v=side*17;
      for(const [ratio,color] of [[1,'#171116'],[.76,'#cf8738'],[.59,'#5d1013'],[.27,'#ffd680']]) {
        const points=Array.from({length:18},(_,i)=>{
          const a=i*PI/9;
          return f(u+ratio*r*cos(a),v,5+r+ratio*r*sin(a));
        });
        shape(ctx,points,color);
      }
      const a=-distance/r;
      shape(ctx,[f(u,v,r+5),f(u+r*.65*cos(a),v,5+r+r*.65*sin(a))],'#e8c072',2);
    }
    if(!type) {
      // Caldera cilíndrica amb cèrcols de llautó i fanal davanter.
      for(let j=0;j<20;j++) {
        const a=j*PI/20,b=(j+1)*PI/20;
        const surface=(u,angle)=>f(u,side*16*sin(angle),35+16*cos(angle));
        const strip=(left,right,tone)=>shape(ctx,[surface(left,a),surface(right,a),surface(right,b),surface(left,b)],tone);
        strip(-16,43,'hsl(344 76% '+(20+19*sin(a)+20*Math.exp(-((j-6)**2)/3))+'%)');
        for(const x of [-10,13,35]) strip(x,x+3,'#ecad49');
        strip(40,45,'#2d2424');
      }
      if(end>0) shape(ctx,Array.from({length:24},(_,i)=>f(45,16*sin(i*PI/12),35+16*cos(i*PI/12))),'#31242a');
      box(-32,0,22,34,36,35,...red);
      box(-32,side*18,35,23,1,18,...brass);
      box(-32,side*19,36,20,1,15,'#ffdc84','#cf6a16','#fff1af');
      box(-32,side*20,36,2,1,15,...red);
      box(-32,0,55,40,42,2,...brass);
      box(-32,0,57,42,45,5,...black);
      box(28,0,50,12,12,16,...black);
      box(28,0,65,17,17,4,...brass);
      box(0,0,49,12,12,6,...brass);
      box(46,0,31,5,14,12,...brass);
      if(end>0||Math.abs(p.c)>.77) glow(...f(50,0,37),17,'#ffffbe');
    } else if(type===2) {
      for(const [i,tone] of [red,brass,blue].entries()) {
        const pos=(i-1)*23,height=[19,28,21][i];
        box(pos,0,22,22,25,height,...tone);
        box(pos,0,22,4,26,height+1,'#fbda91','#c69139','#ffe2ab');
      }
      box(0,0,22,79,37,11,...black);
    } else {
      box(0,0,22,78,36,29,...(type===1?blue:red));
      box(0,0,28,79,37,2,...brass);
      for(let i=-2;i<=2;i++) {
        box(i*14,side*18,34,10,1,13,'#ffcc6d','#ca6f1c','#ffdf99');
        box(i*14,side*19,40,10,1,1,...brass);
      }
      box(0,0,50,82,39,2,...brass);
      box(0,0,52,84,42,4,...black);
    }
  }
  function train(distance) {
    ctx.drawImage(rails,0,849);
    const cars=[0,104,197,290].map((gap,type)=>({type,p:track(distance-gap)}));
    for(const {p,type} of cars.sort((a,b)=>a.p.z-b.p.z)) wagon(p,type,distance);
    for(let i=0;i<7;i++) {
      const age=((distance+i*20)%140)/140;
      const chimney=model(track(distance-age*83));
      glow(...chimney(28,0,69+age*62),5+age*19,'rgba(255,230,202,'+(.55*(1-age))+')');
    }
  }

  let elapsed=0,frame,previous,visible=true,still=motion.matches;
  let spark;
  function paint() {
    const t=elapsed/1000;
    ctx.clearRect(0,0,1536,1024);
    fire(t);
    for(const [i,[x,y]] of lights.entries()) {
      const intensity=Math.max(0,cos(t*(1.3+i%3*.29)+i*2.7))**12;
      glow(x,y,10+intensity*12,'#ffc8647a');
      if(intensity>.15) glint(x,y,intensity*11);
    }
    if(spark) {
      const age=(elapsed-spark.time)/800;
      if(age>=1) spark=null;
      else for(let i=0;i<6;i++) glint(spark.x+cos(i*PI/3)*40*age,spark.y+sin(i*PI/3)*40*age,8*(1-age));
    }
    train(530+t*108);
  }
  function tick(time) {
    if(!previous||time-previous>=1000/30-1) {
      if(previous) elapsed+=Math.min(80,time-previous);
      previous=time;
      paint();
    }
    frame=requestAnimationFrame(tick);
  }
  function update() {
    cancelAnimationFrame(frame);
    previous=0;
    control.toggleAttribute('data-still',still);
    const label=still?'Reprèn les animacions':'Atura les animacions';
    control.setAttribute('aria-label',label);
    control.title=label;
    if(!still&&visible&&!document.hidden&&!reader.open) frame=requestAnimationFrame(tick);
  }
  scene.addEventListener('pointerdown',e=>{
    if(still||e.target.closest('button,a')) return;
    const rect=canvas.getBoundingClientRect();
    spark={x:(e.clientX-rect.left)*1536/rect.width,y:(e.clientY-rect.top)*1024/rect.height,time:elapsed};
  });
  control.addEventListener('click',()=>{still=!still;update()});
  motion.addEventListener('change',()=>{still=motion.matches;update()});
  document.addEventListener('visibilitychange',update);
  new MutationObserver(update).observe(reader,{attributes:true,attributeFilter:['open']});
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;update()}).observe(scene);
  control.hidden=false;
  paint();
  update();
})();
