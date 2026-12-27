
  /* rotating tagline with per-line hold */
  (function(){
    var taglines=(window.__SITE__ && window.__SITE__.taglines) || [];
    var el=document.getElementById('tagline'), idx=0;
    if(!el||!taglines.length)return;
    function splitText(s){
      if(/[㐀-鿿]/.test(s)){
        var a=[]; for(var i=0;i<s.length;i++){var ch=s[i]; if(ch!==' '&&ch!=='　')a.push({w:ch,d:45});}
        return a;
      }
      return s.split(' ').filter(Boolean).map(function(w){return {w:w,d:70};});
    }
    function toks(t){var a=splitText(t.before);a.push({w:t.kw,kw:true,href:t.href,d:70});return a.concat(splitText(t.after));}
    function render(i){
      el.innerHTML=''; var t=taglines[i], delay=0;
      toks(t).forEach(function(tk){
        var node, punct=/^[.,!?;:]+$/.test(tk.w);
        if(tk.kw){
          if(tk.href){node=document.createElement('a');node.href=tk.href;node.target="_blank";node.rel="noopener";node.className="word kw";node.textContent=tk.w;}
          else{node=document.createElement('span');node.className="word";node.innerHTML='<span class="kwtext">'+tk.w+'</span>';}
        }else{node=document.createElement('span');node.className="word"+(punct?" punct":"");node.textContent=tk.w;}
        el.appendChild(node);
        el.appendChild(document.createElement('wbr'));
        (function(n,d){setTimeout(function(){n.classList.add('in');},d);})(node,delay); delay+=tk.d||70;
      });
      var cur=document.createElement('span');cur.className='cursor';setTimeout(function(){el.appendChild(cur);},delay);
      setTimeout(function(){
        el.style.transition='opacity .45s ease';el.style.opacity='0';
        setTimeout(function(){el.style.opacity='1';el.style.transition='';idx=(idx+1)%taglines.length;render(idx);},480);
      },delay+(t.hold_ms||t.hold||3500));
    }
    if(taglines.length)render(0);
  })();

  /* name: shake on hover (css), explode on click */
  (function(){
    var name=document.getElementById('name');
    if(!name)return;
    name.addEventListener('click',function(){
      if(name.classList.contains('boom'))return;
      var text=name.getAttribute('data-name');
      name.textContent=''; name.classList.add('boom');
      var spans=text.split('').map(function(ch){
        var s=document.createElement('span');s.className='ltr';s.textContent=ch;
        s.style.setProperty('--dx',((Math.random()*2-1)*70).toFixed(0)+'px');
        s.style.setProperty('--dy',((Math.random()*2-1)*55-10).toFixed(0)+'px');
        s.style.setProperty('--rot',((Math.random()*2-1)*70).toFixed(0)+'deg');
        name.appendChild(s); return s;
      });
      requestAnimationFrame(function(){spans.forEach(function(s){s.classList.add('out');});});
      setTimeout(function(){spans.forEach(function(s){s.classList.remove('out');});},640);
      setTimeout(function(){name.classList.remove('boom');name.textContent=text;},1240);
    });
  })();

  /* live age counter */
  (function(){
    var bd=window.__SITE__.birthday.split('-').map(Number);
    var birth=new Date(bd[0],bd[1]-1,bd[2],0,0,0).getTime(), msY=365.2425*24*3600*1000, out=document.getElementById('ageNum');
    if(!out)return;
    (function tick(){out.textContent=((Date.now()-birth)/msY).toFixed(9);requestAnimationFrame(tick);})();
  })();

  /* nav show on scroll — homepage reveals after hero, secondary pages right away */
  (function(){var nav=document.getElementById('nav');var th=document.querySelector('.hero')?function(){return window.innerHeight*0.55;}:function(){return 180;};function s(){nav.classList.toggle('show',window.scrollY>th());}s();addEventListener('scroll',s,{passive:true});})();

  /* dark hero nav theme on project detail pages */
  (function(){
    var nav=document.getElementById('nav'),hero=document.getElementById('caseHero');
    if(!nav||!hero)return;
    function s(){nav.classList.toggle('on-dark',window.scrollY<hero.getBoundingClientRect().bottom-60);}
    s();addEventListener('scroll',s,{passive:true});addEventListener('resize',s);
  })();

  /* reveal on scroll: rasterize text and logos into color dots that fly in from above and assemble the block — replays each time the block scrolls back into view */
  (function(){
    var els=Array.prototype.slice.call(document.querySelectorAll('.reveal'));
    var REDUCED=matchMedia('(prefers-reduced-motion:reduce)').matches;
    if(REDUCED||!els.length){els.forEach(function(e){e.classList.add('in');});return;}
    var fx=document.createElement('canvas'), fctx=fx.getContext('2d');
    fx.style.cssText='position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:55';
    document.body.appendChild(fx);
    var dpr=Math.min(2,window.devicePixelRatio||1);
    function resize(){fx.width=Math.round(innerWidth*dpr);fx.height=Math.round(innerHeight*dpr);fctx.setTransform(dpr,0,0,dpr,0,0);}
    resize(); addEventListener('resize',resize);
    var batch=createBatcher(6,6);

    function sample(el,r){
      var w=Math.min(1600,Math.max(1,Math.ceil(r.width))), h=Math.min(1600,Math.max(1,Math.ceil(r.height)));
      for(var step=3;step<=5;step++){
        var c=document.createElement('canvas'); c.width=w; c.height=h;
        var ctx=c.getContext('2d',{willReadFrequently:true});
        var range=document.createRange(), walker=document.createTreeWalker(el,NodeFilter.SHOW_TEXT,null), node;
        while((node=walker.nextNode())){
          var txt=node.nodeValue; if(!txt||!txt.trim())continue;
          if(node.parentElement.closest('.thumb'))continue;
          var cs=getComputedStyle(node.parentElement);
          if(cs.visibility==='hidden'||cs.display==='none')continue;
          ctx.font=cs.font||(cs.fontStyle+' '+cs.fontWeight+' '+cs.fontSize+' '+cs.fontFamily);
          ctx.fillStyle=cs.color; ctx.textBaseline='alphabetic';
          if('letterSpacing' in ctx)ctx.letterSpacing=cs.letterSpacing;
          var lines=[];
          for(var i=0;i<txt.length;i++){
            if(txt[i]==='\n'||txt[i]==='\r')continue;
            range.setStart(node,i); range.setEnd(node,i+1);
            var cr=range.getClientRects(); if(!cr.length)continue;
            var b=cr[0], key=Math.round(b.top*2)/2, last=lines[lines.length-1];
            if(last&&Math.abs(last.top-key)<3){last.text+=txt[i];last.left=Math.min(last.left,b.left);last.height=Math.max(last.height,b.height);}
            else lines.push({top:key,left:b.left,height:b.height,text:txt[i]});
          }
          for(var j=0;j<lines.length;j++){
            var L=lines[j];
            ctx.fillText(L.text,L.left-r.left,L.top-r.top+L.height*0.78);
          }
        }
        var imgs=el.querySelectorAll('img');
        for(var m=0;m<imgs.length;m++){
          var im=imgs[m]; if(im.closest('.thumb')||!im.complete||!im.naturalWidth)continue;
          try{if(new URL(im.currentSrc||im.src,location.href).origin!==location.origin)continue;}catch(e){continue;}
          var ir=im.getBoundingClientRect();
          try{ctx.drawImage(im,ir.left-r.left,ir.top-r.top,ir.width,ir.height);}catch(e){}
        }
        var data;
        try{data=ctx.getImageData(0,0,w,h).data;}catch(e){return [];}
        var pts=[];
        for(var y=0;y<h;y+=step)for(var x=0;x<w;x+=step){
          var k=(y*w+x)*4, a=data[k+3]; if(a<70)continue;
          pts.push({lx:x,ly:y,cr:data[k],cg:data[k+1],cb:data[k+2],trad:0.62+step*0.16+(a/255)*0.28});
        }
        if(pts.length<=2200||step===5)return pts;
      }
      return [];
    }

    var active=[], raf=null, states=new WeakMap();
    function cancel(el){
      states.set(el,'idle');
      el.classList.remove('in');
      for(var i=active.length-1;i>=0;i--)if(active[i].el===el)active.splice(i,1);
      if(!active.length&&!raf)fctx.clearRect(0,0,innerWidth,innerHeight);
    }
    function start(el){
      var st=states.get(el);
      if(st==='playing'||st==='shown')return;
      var r=el.getBoundingClientRect();
      if(r.bottom<0||r.top>innerHeight)return;
      el.classList.remove('in');
      var pts=sample(el,r);
      if(!pts.length){el.classList.add('in');states.set(el,'shown');return;}
      states.set(el,'playing');
      var h=Math.max(1,r.height), w=Math.max(1,r.width), objs=[];
      for(var i=0;i<pts.length;i++){
        var p=pts[i];
        objs.push({lx:p.lx,ly:p.ly,cr:p.cr,cg:p.cg,cb:p.cb,trad:p.trad,
          sx:(Math.random()-0.5)*Math.min(160,w*0.4),
          sy:-80-Math.random()*150,
          sw:(Math.random()-0.5)*22,
          dl:(p.ly/h)*140+Math.random()*60,
          dur:320+Math.random()*100});
      }
      active.push({el:el,pts:objs,t0:performance.now(),faded:false});
      kick();
    }
    function draw(now){
      fctx.clearRect(0,0,innerWidth,innerHeight); batch.reset();
      for(var i=active.length-1;i>=0;i--){
        var A=active[i], r=A.el.getBoundingClientRect(), ox=r.left, oy=r.top;
        var el=Math.min(820,now-A.t0), fade=el>560?Math.max(0,1-(el-560)/260):1;
        if(fade>0)for(var j=0;j<A.pts.length;j++){
          var p=A.pts[j], f=(el-p.dl)/p.dur; if(f<=0)continue;
          var e=f>=1?1:1-Math.pow(1-f,3);
          var x=ox+p.lx+p.sx*(1-e)+Math.sin(e*Math.PI)*p.sw;
          var y=oy+p.ly+p.sy*(1-e);
          batch.put(x,y,p.trad*(0.45+0.55*e),Math.min(1,e*1.5)*fade,p.cr,p.cg,p.cb);
        }
        if(el>=560&&!A.faded){A.faded=true;A.el.classList.add('in');states.set(A.el,'shown');}
        if(el>=820)active.splice(i,1);
      }
      batch.flush(fctx);
      if(active.length)raf=requestAnimationFrame(draw); else raf=null;
    }
    function kick(){if(!raf&&active.length)raf=requestAnimationFrame(draw);}
    if('IntersectionObserver' in window){
      var io=new IntersectionObserver(function(es){es.forEach(function(e){
        if(e.intersectionRatio>=0.06)start(e.target);
        else if(e.intersectionRatio===0)cancel(e.target);
      });},{threshold:[0,0.06]});
      els.forEach(function(e){io.observe(e);});
    } else els.forEach(function(e){e.classList.add('in');});
  })();

  /* shared color-halftone primitives: batched dot fills + 3D orb intro */
  function createBatcher(NB,Q){
    var buckets=new Map();
    return {
      reset:function(){buckets.forEach(function(B){B.pts.length=0;});},
      put:function(x,y,r,a,cr,cg,cb){
        if(r<=0.3||a<=0)return;
        var qr=Math.min(Q-1,(cr*Q)>>8), qg=Math.min(Q-1,(cg*Q)>>8), qb=Math.min(Q-1,(cb*Q)>>8);
        var ab=Math.max(0,Math.min(NB-1,Math.ceil(a*NB)-1)), key=((qr*Q+qg)*Q+qb)*NB+ab, B=buckets.get(key);
        if(!B){B={pts:[],color:'rgb('+Math.round((qr+0.5)*255/Q)+','+Math.round((qg+0.5)*255/Q)+','+Math.round((qb+0.5)*255/Q)+')',alpha:(ab+1)/NB};buckets.set(key,B);}
        B.pts.push(x,y,r);
      },
      flush:function(c){
        buckets.forEach(function(B){
          var L=B.pts; if(!L.length)return;
          c.fillStyle=B.color; c.globalAlpha=B.alpha; c.beginPath();
          for(var j=0;j<L.length;j+=3){c.moveTo(L[j]+L[j+2],L[j+1]);c.arc(L[j],L[j+1],L[j+2],0,6.2832);}
          c.fill();
        });
        c.globalAlpha=1;
      }
    };
  }
  function orbPoints(targets,CX,CY,R,maxD,delayScale){
    return targets.map(function(t){
      var stray=Math.random()<0.06, pr=stray?R*(1.05+Math.random()*0.45):R*Math.pow(Math.random(),0.7);
      var dn=Math.min(1,Math.sqrt((t.tx-CX)*(t.tx-CX)+(t.ty-CY)*(t.ty-CY))/maxD);
      return {tx:t.tx,ty:t.ty,trad:t.trad,ta:t.ta,cr:t.cr,cg:t.cg,cb:t.cb,pr:pr,
        th:Math.random()*6.2832, ph:Math.acos(2*Math.random()-1), wob:Math.random()*6.2832,
        w:(0.9+Math.random()*0.9)*(1.25-0.5*Math.min(1,pr/R)),
        sz:0.45+Math.pow(Math.random(),2.2)*2.1,
        dl:dn*520*delayScale+Math.random()*260*delayScale};
    });
  }
  function runOrbIntro(canvas,ctx,batcher,pts,o,onDone){
    var ct=Math.cos(o.TILT), st=Math.sin(o.TILT), F=o.F, HOLD=o.HOLD||1500, FLY=o.FLY||1050;
    var el=0, last=null, running=true;
    function step(ts){
      if(!running)return;
      if(last==null)last=ts; el+=Math.min(50,ts-last); last=ts;  // clamp so a background tab doesn't skip the show
      var t=el/1000, g=Math.min(1,el/450), ge=1-Math.pow(1-g,3), breathe=0.94+0.06*Math.sin(t*2.1), done=true;
      batcher.reset();
      for(var i=0;i<pts.length;i++){
        var p=pts[i], a=p.th+p.w*t, ph=p.ph+0.25*Math.sin(t*1.3+p.wob);
        var sx=p.pr*Math.sin(ph)*Math.cos(a), sz=p.pr*Math.sin(ph)*Math.sin(a), sy=p.pr*Math.cos(ph);
        var y2=sy*ct-sz*st, z2=sy*st+sz*ct, k=F/(F+z2)*ge*breathe;
        var ox=o.CX+sx*k, oy=o.CY+y2*k, depth=Math.max(0,Math.min(1,(z2/o.R+1)/2));
        var oa=(0.8-0.6*depth)*ge, orad=p.sz*k, f=(el-HOLD-p.dl)/FLY, x, y, rd, al;
        if(f<=0){x=ox;y=oy;rd=orad;al=oa;done=false;}
        else if(f<1){
          var e=f<.5?4*f*f*f:1-Math.pow(-2*f+2,3)/2;
          var lx=ox+(p.tx-ox)*e, ly=oy+(p.ty-oy)*e, sw=e*(1-e)*2.4, cs=Math.cos(sw), sn=Math.sin(sw), dx=lx-o.CX, dy=ly-o.CY;
          x=o.CX+dx*cs-dy*sn; y=o.CY+dx*sn+dy*cs; rd=orad+(p.trad-orad)*e; al=oa+(p.ta-oa)*e; done=false;
        } else {x=p.tx;y=p.ty;rd=p.trad;al=p.ta;}
        batcher.put(x,y,rd,al,p.cr,p.cg,p.cb);
      }
      ctx.clearRect(0,0,canvas.width,canvas.height); batcher.flush(ctx);
      if(done){running=false; onDone(); return;}
      requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
    return {stop:function(){running=false;}};
  }

  /* halftone portrait + hover bolding */
  var PORTRAIT_B64=(window.__SITE__ && window.__SITE__.portrait_b64) || "";
  (function(){
    var canvas=document.getElementById('portrait'); if(!canvas)return;
    var ctx=canvas.getContext('2d'), W=canvas.width, H=canvas.height;
    var data=null;
    try{var bin=atob(PORTRAIT_B64);var v=new Uint8Array(bin.length);for(var i=0;i<bin.length;i++)v[i]=bin.charCodeAt(i);var sc=window.__SITE__||{};var pc=sc.portrait_cols||80, pr=sc.portrait_rows||96, nch=sc.portrait_channels||Math.max(1,Math.round(v.length/(pc*pr)));data={cols:pc,rows:pr,ch:nch,vals:v};}catch(e){}
    var cols=data?data.cols:74, rows=data?data.rows:Math.round(cols*H/W), cw=W/cols, ch=H/rows, rmax=Math.min(cw,ch)/2*0.86, MAXR=cw/2*2.2;
    function bright(c,r){
      if(data){var v=data.vals, k=(r*cols+c)*data.ch;
        if(data.ch===4)return v[k+3]/255;
        if(data.ch===3)return (0.299*v[k]+0.587*v[k+1]+0.114*v[k+2])/255;
        return v[k]/255;
      }
      var x=(c+0.5)/cols,y=(r+0.5)/rows,b=1,dx=(x-0.5)/0.2,dy=(y-0.36)/0.25;
      if(dx*dx+dy*dy<1)b=0.2; if(y>0.62&&Math.abs((x-0.5)/0.46)<1&&y<0.98)b=Math.min(b,0.25);
      return b;
    }
    function dotColor(c,r){
      if(data&&data.ch>=3){var v=data.vals, k=(r*cols+c)*data.ch;return [v[k],v[k+1],v[k+2]];}
      return [29,29,31];
    }
    var REDUCED=matchMedia('(prefers-reduced-motion:reduce)').matches;

    // soft edge on the bottom half: one narrow, even feather along the shoulders and where the shirt meets the
    // canvas border, so it never reads as a hard crop. Dots there shrink a little, thin out slightly and drift; a few
    // loose motes float nearby. The head keeps its crisp outline.
    var EMPTY=0.837, BAND=4.5, N=cols*rows, bg=new Uint8Array(N), dist=new Float32Array(N), stack=[];
    // background = empty cells connected to the border (bright spots inside the face don't count as edges)
    for(var r=0;r<rows;r++)for(var c=0;c<cols;c++){
      if((r==0||c==0||r==rows-1||c==cols-1)&&bright(c,r)>=EMPTY){bg[r*cols+c]=1;stack.push(c,r);}
    }
    while(stack.length){
      var sr0=stack.pop(), sc0=stack.pop(), nb=[[1,0],[-1,0],[0,1],[0,-1]];
      for(var q=0;q<4;q++){var c2=sc0+nb[q][0], r2=sr0+nb[q][1]; if(c2<0||r2<0||c2>=cols||r2>=rows)continue; var k2=r2*cols+c2; if(!bg[k2]&&bright(c2,r2)>=EMPTY){bg[k2]=1;stack.push(c2,r2);}}
    }
    // distance (in cells) to the background or to just past the canvas border, via a two-pass chamfer transform
    for(var r=0;r<rows;r++)for(var c=0;c<cols;c++){var k=r*cols+c; dist[k]=bg[k]?0:Math.min(c+1,cols-c,rows-r,r+1);}
    var D2=1.4142;
    for(var r=0;r<rows;r++)for(var c=0;c<cols;c++){var k=r*cols+c, m=dist[k];
      if(c>0)m=Math.min(m,dist[k-1]+1); if(r>0){m=Math.min(m,dist[k-cols]+1); if(c>0)m=Math.min(m,dist[k-cols-1]+D2); if(c<cols-1)m=Math.min(m,dist[k-cols+1]+D2);} dist[k]=m;}
    for(var r=rows-1;r>=0;r--)for(var c=cols-1;c>=0;c--){var k=r*cols+c, m=dist[k];
      if(c<cols-1)m=Math.min(m,dist[k+1]+1); if(r<rows-1){m=Math.min(m,dist[k+cols]+1); if(c<cols-1)m=Math.min(m,dist[k+cols+1]+D2); if(c>0)m=Math.min(m,dist[k+cols-1]+D2);} dist[k]=m;}
    function wob(x,y){return (Math.sin(x*0.11+1.3)+Math.sin(y*0.13+0.7)+Math.sin((x+y)*0.07+2.1))/3*0.7;}   // +/-0.7 cell, so the line isn't ruler-straight
    function drift(o,amp){o.amp=amp;o.w1=0.35+Math.random()*0.6;o.w2=0.35+Math.random()*0.6;o.p1=Math.random()*6.2832;o.p2=Math.random()*6.2832;return o;}
    var dots=[], motes=[];
    for(var r=0;r<rows;r++)for(var c=0;c<cols;c++){
      var base=(1-bright(c,r))*rmax; if(base<=0.5)continue;
      var x=c*cw+cw/2, y=r*ch+ch/2, rd=Math.min(base,MAXR), room=Math.min(x,W-x,H-y,y)-rd-1;
      var s=Math.max(0,Math.min(1,(dist[r*cols+c]-0.5+wob(x,y))/BAND)); s=s*s*(3-2*s);
      var zt=Math.max(0,Math.min(1,(y-H*0.5)/(H*0.1))); zt=zt*zt*(3-2*zt); s=1-(1-s)*zt;   // eases in below the chin
      var col=dotColor(c,r);
      if(s>=1){dots.push({x:x,y:y,r:rd,e:0,a:1,cr:col[0],cg:col[1],cb:col[2]});continue;}
      var e=1-s;
      if(Math.random()>0.5*Math.pow(e,1.5)){
        dots.push(drift({x:x,y:y,r:rd*(0.6+0.4*s),e:e,a:1-0.3*e,cr:col[0],cg:col[1],cb:col[2]},Math.max(0,Math.min(4.5*e,room))));
      } else if(Math.random()<0.3){
        var amp=4+Math.random()*6, mg=amp+2;
        motes.push(drift({x:Math.max(mg,Math.min(W-mg,x)),y:Math.max(mg,Math.min(H-mg,y)),r:0.5+Math.random()*0.7,a:0.25+Math.random()*0.3,cr:col[0],cg:col[1],cb:col[2]},amp));
      }
    }

    // batched drawing: one path per (quantized color, opacity) bucket rather than one fill per dot
    var batch=createBatcher(6,6), reset=batch.reset, put=batch.put, flush=batch.flush;
    // the still core of the face is drawn once and reused every frame
    var core=document.createElement('canvas'); core.width=W; core.height=H;
    reset(); dots.forEach(function(p){if(!p.e)put(p.x,p.y,p.r,1,p.cr,p.cg,p.cb);}); flush(core.getContext('2d'));

    // cursor-following ripple (mouse) and scroll wavefront (touch) enlarge nearby dots
    var mouse={x:0,y:0,active:false}, t0=performance.now(), scrollRipples=[];
    var SCROLL_RIPPLE_MS=900, SCROLL_RIPPLE_BAND=H*0.35, HR=W*0.24;
    function rippleK(x,y,t,now){
      var k=1;
      if(mouse.active){var dx=x-mouse.x,dy=y-mouse.y,dd=Math.sqrt(dx*dx+dy*dy); if(dd<HR){var f=1-dd/HR,wave=0.5+0.5*Math.cos(dd*0.05-t*0.0026); k*=1+f*f*(0.16+0.8*wave);}}
      for(var i=0;i<scrollRipples.length;i++){
        var sr=scrollRipples[i], prog=(now-sr.t0)/SCROLL_RIPPLE_MS, fy=sr.dir>0?prog*H:H-prog*H, dist=Math.abs(y-fy);
        if(dist<SCROLL_RIPPLE_BAND){var f2=1-dist/SCROLL_RIPPLE_BAND; k*=1+f2*f2*0.4*(1-prog);}
      }
      return k;
    }
    function frame(ampK){
      var now=performance.now(), t=now-t0, ts=t/1000;
      if(scrollRipples.length)scrollRipples=scrollRipples.filter(function(sr){return now-sr.t0<SCROLL_RIPPLE_MS;});
      var rip=mouse.active||scrollRipples.length>0;
      ctx.clearRect(0,0,W,H); reset();
      if(!rip)ctx.drawImage(core,0,0);
      for(var i=0;i<dots.length;i++){
        var p=dots[i]; if(!p.e&&!rip)continue;
        var x=p.x, y=p.y; if(p.e){x+=p.amp*ampK*Math.sin(ts*p.w1+p.p1); y+=p.amp*ampK*Math.cos(ts*p.w2+p.p2);}
        put(x,y,rip?Math.min(p.r*rippleK(x,y,t,now),MAXR):p.r,p.a,p.cr,p.cg,p.cb);
      }
      for(var j=0;j<motes.length;j++){var m=motes[j]; put(m.x+m.amp*ampK*Math.sin(ts*m.w1+m.p1),m.y+m.amp*ampK*Math.cos(ts*m.w2+m.p2),m.r,m.a,m.cr,m.cg,m.cb);}
      flush(ctx);
    }

    // one loop drives the edge drift and the ripples; it idles when the portrait is off screen
    var introOn=false, visible=true, raf=null, ampStart=null, intro=null;
    function ampNow(){if(REDUCED||ampStart==null)return 0; var k=Math.min(1,(performance.now()-ampStart)/1400); return k*k*(3-2*k);}
    function tick(){raf=null; frame(ampNow()); kick();}
    function kick(){if(raf||introOn)return; if((!REDUCED&&visible)||mouse.active||scrollRipples.length)raf=requestAnimationFrame(tick);}

    // intro: every dot starts in a swirling 3D orb at the center, then spirals out to its spot in the face
    function runIntro(){
      var CX=W/2, CY=H*0.46, R=W*0.2, maxD=Math.sqrt(W*W+H*H)/2, targets=[];
      dots.forEach(function(p){targets.push({tx:p.x,ty:p.y,trad:p.r,ta:p.a,cr:p.cr,cg:p.cg,cb:p.cb});});
      motes.forEach(function(m){targets.push({tx:m.x,ty:m.y,trad:m.r,ta:m.a,cr:m.cr,cg:m.cg,cb:m.cb});});
      introOn=true; mouse.active=false; scrollRipples=[];
      intro=runOrbIntro(canvas,ctx,batch,orbPoints(targets,CX,CY,R,maxD,1),
        {CX:CX,CY:CY,R:R,F:W*1.1,TILT:0.38,HOLD:1500,FLY:1050},
        function(){introOn=false; intro=null; ampStart=performance.now(); frame(0); kick();});
    }
    function stopIntro(){
      if(intro){intro.stop();intro=null;}
      introOn=false; mouse.active=false; scrollRipples=[];
      ctx.clearRect(0,0,W,H);
    }
    if('IntersectionObserver' in window)new IntersectionObserver(function(es){
      visible=es[0].isIntersecting;
      if(visible&&!REDUCED&&!introOn)runIntro();
      else if(!visible&&introOn)stopIntro();
      kick();
    },{threshold:0.02}).observe(canvas);
    if(REDUCED)frame(0); else runIntro();

    function relpos(e){var b=canvas.getBoundingClientRect();mouse.x=(e.clientX-b.left)/b.width*W;mouse.y=(e.clientY-b.top)/b.height*H;}
    function onFigure(){
      var cc=Math.floor(mouse.x/cw), rr=Math.floor(mouse.y/ch), mn=1;
      for(var dr=-1;dr<=1;dr++)for(var dc=-1;dc<=1;dc++){
        var r2=rr+dr,c2=cc+dc; if(r2<0||c2<0||r2>=rows||c2>=cols)continue;
        var bb=bright(c2,r2); if(bb<mn)mn=bb;
      }
      return mn<0.9;
    }
    function hoverOff(){if(!mouse.active)return; mouse.active=false; canvas.style.cursor='default'; frame(ampNow()); kick();}
    function update(e){
      if(introOn)return;
      relpos(e);
      if(onFigure()){mouse.active=true; canvas.style.cursor='pointer'; kick();}
      else hoverOff();
    }
    var hasMouse=matchMedia('(hover:hover) and (pointer:fine)').matches;
    if(hasMouse){
      canvas.addEventListener('mouseenter',update);
      canvas.addEventListener('mousemove',update);
      canvas.addEventListener('mouseleave',function(){if(!introOn)hoverOff();});
    } else {
      // scroll ripple: a wavefront sweeps across the portrait each time the page scrolls, direction-matched
      var lastScrollY=window.scrollY;
      addEventListener('scroll',function(){
        var y=window.scrollY, dy=y-lastScrollY; lastScrollY=y;
        if(Math.abs(dy)<4||introOn)return;
        var rect=canvas.getBoundingClientRect();
        if(rect.bottom<-200||rect.top>innerHeight+200)return;
        scrollRipples.push({dir:dy>0?1:-1,t0:performance.now()});
        if(scrollRipples.length>6)scrollRipples.shift();
        kick();
      },{passive:true});
    }
  })();

  /* project thumbnails: same color-halftone engine, orb intro on scroll-in + hover ripple */
  (function(){
    var list=(window.__SITE__ && window.__SITE__.projects_halftone)||[];
    var byId={}; list.forEach(function(item){byId[item.id]=item;});
    var REDUCED=matchMedia('(prefers-reduced-motion:reduce)').matches;
    var HAS_MOUSE=matchMedia('(hover:hover) and (pointer:fine)').matches;
    var canvases=document.querySelectorAll('canvas.proj-halftone');
    if(!canvases.length)return;

    Array.prototype.forEach.call(canvases,function(canvas){
      var item=byId[canvas.getAttribute('data-project')]; if(!item)return;
      var bin;
      try{bin=atob(item.halftone_b64);}catch(e){return;}
      var v=new Uint8Array(bin.length); for(var i=0;i<bin.length;i++)v[i]=bin.charCodeAt(i);
      var cols=item.cols, rows=item.rows, W=canvas.width, H=canvas.height;
      var ctx=canvas.getContext('2d'), batch=createBatcher(5,6);
      var cw=Math.min(W/cols,H/rows)*0.82, ox=(W-cols*cw)/2, oy=(H-rows*cw)/2, rmax=cw/2*0.94;
      var dots=[], targets=[];
      for(var r=0;r<rows;r++)for(var c=0;c<cols;c++){
        var k=(r*cols+c)*4, a=v[k+3]/255; if(a<=0.03)continue;
        var x=ox+(c+0.5)*cw, y=oy+(r+0.5)*cw, rad=rmax*a;
        if(rad<=0.3)continue;
        var p={x:x,y:y,r:rad,cr:v[k],cg:v[k+1],cb:v[k+2]};
        dots.push(p); targets.push({tx:x,ty:y,trad:rad,ta:1,cr:p.cr,cg:p.cg,cb:p.cb});
      }
      if(!dots.length)return;
      canvas.parentElement.classList.add('has-halftone');

      var mouse={x:0,y:0,active:false}, t0=performance.now(), raf=null, introOn=false, started=false, intro=null;
      var HR=W*0.36, CX=W/2, CY=H/2;
      function rippleK(x,y,now){
        var dx=x-mouse.x, dy=y-mouse.y, dd=Math.sqrt(dx*dx+dy*dy);
        if(dd>=HR)return 1;
        var f=1-dd/HR, wave=0.5+0.5*Math.cos(dd*0.07-(now-t0)*0.003);
        return 1+f*f*(0.18+0.75*wave);
      }
      function draw(now){
        batch.reset();
        var rip=mouse.active;
        for(var i=0;i<dots.length;i++){
          var p=dots[i];
          batch.put(p.x,p.y,rip?Math.min(p.r*rippleK(p.x,p.y,now),rmax*1.3):p.r,1,p.cr,p.cg,p.cb);
        }
        ctx.clearRect(0,0,W,H); batch.flush(ctx);
      }
      function tick(){raf=null; if(!mouse.active)return; draw(performance.now()); raf=requestAnimationFrame(tick);}
      function kick(){if(raf||introOn||!mouse.active||!started)return; raf=requestAnimationFrame(tick);}
      function hoverOff(){if(!mouse.active||introOn)return; mouse.active=false; draw(performance.now());}
      function update(e){
        if(introOn||!HAS_MOUSE)return;
        var b=canvas.getBoundingClientRect();
        mouse.x=(e.clientX-b.left)/b.width*W; mouse.y=(e.clientY-b.top)/b.height*H;
        mouse.active=true; kick();
      }
      function startIntro(){
        if(introOn)return; started=true;
        if(REDUCED){draw(performance.now());return;}
        ctx.clearRect(0,0,W,H); mouse.active=false;
        introOn=true;
        intro=runOrbIntro(canvas,ctx,batch,orbPoints(targets,CX,CY,W*0.14,Math.sqrt(W*W+H*H)/2,0.4),
          {CX:CX,CY:CY,R:W*0.14,F:W*0.9,TILT:0.35,HOLD:500,FLY:650},
          function(){introOn=false; intro=null; draw(performance.now());});
      }
      function stopIntro(){
        if(intro){intro.stop();intro=null;}
        introOn=false; mouse.active=false; started=false;
        ctx.clearRect(0,0,W,H);
      }
      if('IntersectionObserver' in window){
        new IntersectionObserver(function(es){es.forEach(function(e){
          if(e.intersectionRatio>=0.25)startIntro();
          else if(e.intersectionRatio===0)stopIntro();
        });},{threshold:[0,0.25]}).observe(canvas);
      } else startIntro();
      if(HAS_MOUSE){
        var thumb=canvas.parentElement;
        thumb.addEventListener('mouseenter',update);
        thumb.addEventListener('mousemove',update);
        thumb.addEventListener('mouseleave',hoverOff);
      }
    });
  })();

  /* project detail: scroll-progress timeline measured between first and last dot centers */
  (function(){
    var tl=document.getElementById('caseTimeline'); if(!tl)return;
    var steps=Array.prototype.slice.call(tl.querySelectorAll('.tl-step'));
    if(!steps.length)return;
    var REDUCED=matchMedia('(prefers-reduced-motion:reduce)').matches, raf=null;
    function center(el){return el.getBoundingClientRect().top+window.scrollY;}
    function update(){
      raf=null;
      var a=center(steps[0].querySelector('.tl-dot')), b=center(steps[steps.length-1].querySelector('.tl-dot'));
      var anchor=window.scrollY+innerHeight*0.45;
      var p=b>a?Math.min(1,Math.max(0,(anchor-a)/(b-a))):1;
      tl.style.setProperty('--tl-progress',REDUCED?'1':p.toFixed(4));
      for(var i=0;i<steps.length;i++)steps[i].classList.toggle('active',anchor>=center(steps[i].querySelector('.tl-dot'))-4);
    }
    function kick(){if(!raf)raf=requestAnimationFrame(update);}
    update();addEventListener('scroll',kick,{passive:true});addEventListener('resize',kick);
  })();

