(() => {
  const toggle = document.getElementById('lightToggle');
  const panel = document.getElementById('modelPanel');
  const root = document.documentElement;
  const canvas = document.getElementById('network');
  const ctx = canvas.getContext('2d');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let enabled = true;
  try { const saved = localStorage.getItem('portfolio-flashlight'); if(saved !== null) enabled = saved === 'on'; } catch {}
  let x = innerWidth * .76, y = innerHeight * .34;
  let hover = false, localX = 0, localY = 0;
  let frame = 0, width = 1, height = 1, start = performance.now(), lastFrame = 0;
  const label = document.querySelector('.visual-caption');
  function setMode(on) {
    enabled = on; document.body.classList.toggle('flashlight', on);
    toggle.setAttribute('aria-pressed', String(on));
    toggle.setAttribute('aria-label', on ? 'Turn flashlight mode off' : 'Turn flashlight mode on');
    label.textContent = on ? (matchMedia('(pointer:coarse)').matches ? 'Move your finger to illuminate the network.' : 'Move your cursor to illuminate the network.') : 'An illustration of information flowing through a neural network.';
    try { localStorage.setItem('portfolio-flashlight', on ? 'on' : 'off'); } catch {}
    render(performance.now());
  }
  toggle.addEventListener('click', () => setMode(!enabled));
  window.addEventListener('pointermove', e => {
    x=e.clientX; y=e.clientY;
    root.style.setProperty('--x', x+'px'); root.style.setProperty('--y', y+'px');
    const rect=canvas.getBoundingClientRect();
    hover = x >= rect.left && x <= rect.right && y >= rect.top && y <= rect.bottom;
    localX=x-rect.left; localY=y-rect.top;
    if(motion.matches) render(performance.now());
  }, {passive:true});
  window.addEventListener('pointerleave', () => { hover=false; if(motion.matches)render(performance.now()); });
  const counts=[4,6,5,3];
  function nodes(){
    const margin=width<300?14:32, center=height/2, gap=Math.min(height/7,43);
    return counts.map((c,i)=>Array.from({length:c},(_,j)=>({x:margin+(width-2*margin)*i/3,y:center+(j-(c-1)/2)*gap})));
  }
  function intensity(px,py) { if(!enabled) return .88; if(!hover) return .48+.32*Math.max(0,1-Math.abs(px-width*.54)/(width*.6)); return .25+.75*Math.max(0,1-Math.hypot(px-localX,py-localY)/150); }
  function render(now) {
    if(!ctx)return;
    ctx.clearRect(0,0,width,height);
    const layers=nodes(), time=motion.matches?0:(now-start)/1000;
    layers.forEach((layer,i)=>{ if(i===layers.length-1)return; layer.forEach((a,j)=>layers[i+1].forEach((b,k)=>{
      const iLight=intensity((a.x+b.x)/2,(a.y+b.y)/2);
      const wave=(Math.sin(time*1.3+j*.9+k*.7-i*1.8)+1)/2;
      ctx.strokeStyle=`rgba(104,211,182,${.065+iLight*.20+wave*.045})`;
      ctx.lineWidth=.7;ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke();
      if((j*5+k*3+i)%9===0){
        const f=motion.matches?.58:((time*.18+(j*5+k*3+i)%10/10)%1), px=a.x+(b.x-a.x)*f,py=a.y+(b.y-a.y)*f;
        ctx.fillStyle=`rgba(147,245,213,${.30+intensity(px,py)*.6})`;ctx.beginPath();ctx.arc(px,py,1.65,0,Math.PI*2);ctx.fill();
      }
    }));});
    layers.forEach((layer,i)=>layer.forEach((n,j)=>{
      const strength=intensity(n.x,n.y), pulse=motion.matches?.7:.65+.35*Math.sin(time*2+i*-1.2+j*.7), radius=i===0?4.7:5.8;
      const glow=ctx.createRadialGradient(n.x,n.y,0,n.x,n.y,17);glow.addColorStop(0,`rgba(111,229,189,${.24*strength*pulse})`);glow.addColorStop(1,'rgba(111,229,189,0)');ctx.fillStyle=glow;ctx.fillRect(n.x-17,n.y-17,34,34);
      ctx.beginPath();ctx.arc(n.x,n.y,radius,0,Math.PI*2);ctx.fillStyle=`rgba(117,228,189,${.25+strength*.66})`;ctx.fill();ctx.lineWidth=1;ctx.strokeStyle=`rgba(177,255,227,${.35+strength*.6})`;ctx.stroke();
      ctx.beginPath();ctx.arc(n.x,n.y,radius+4,0,Math.PI*2);ctx.strokeStyle=`rgba(104,214,181,${.18*strength})`;ctx.stroke();
    }));
  }
  function animate(now){if(now-lastFrame>=32){render(now);lastFrame=now;}frame=requestAnimationFrame(animate);}
  function resize(){const r=canvas.getBoundingClientRect(),dpr=Math.min(devicePixelRatio || 1,2);width=Math.max(1,r.width);height=Math.max(1,r.height);canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);if(ctx)ctx.setTransform(dpr,0,0,dpr,0,0);render(performance.now());}
  const ro=new ResizeObserver(resize);ro.observe(canvas);
  function motionChange(){cancelAnimationFrame(frame);if(!motion.matches && !document.hidden)frame=requestAnimationFrame(animate);else render(performance.now());}
  motion.addEventListener('change',motionChange); document.addEventListener('visibilitychange', motionChange);resize();setMode(enabled);motionChange();
  const filters=[...document.querySelectorAll('.filter')], projects=[...document.querySelectorAll('.project')];
  filters.forEach(button=>button.addEventListener('click',()=>{
    const value=button.dataset.filter;
    filters.forEach(b=>{const active=b===button;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active));});
    projects.forEach(p=>{p.hidden=value!=='all'&&!p.dataset.category.split(' ').includes(value);});
  }));
})();
