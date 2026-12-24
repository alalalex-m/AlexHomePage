
  /* rotating tagline with per-line hold */
  (function(){
    var taglines=(window.__SITE__ && window.__SITE__.taglines) || [];
    var el=document.getElementById('tagline'), idx=0;
    /* static copy of the first tagline for the PDF export; stays in sync with the array above */
    (function(){
      var tp=document.querySelector('.tagline-print'); if(!tp||!taglines.length)return;
      var t=taglines[0], sep=/[㐀-鿿]/.test(t.before+t.after)?'':' ';
      tp.appendChild(document.createTextNode(t.before+sep));
      var k=document.createElement('span'); k.className='kwtext'; k.textContent=t.kw; tp.appendChild(k);
      tp.appendChild(document.createTextNode(t.after));
    })();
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
    (function tick(){out.textContent=((Date.now()-birth)/msY).toFixed(9);requestAnimationFrame(tick);})();
  })();

  /* nav show on scroll */
  (function(){var nav=document.getElementById('nav');function s(){nav.classList.toggle('show',window.scrollY>window.innerHeight*0.55);}s();addEventListener('scroll',s,{passive:true});})();

  /* reveal on scroll */
  (function(){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{threshold:0.15,rootMargin:'0px 0px -60px 0px'});
    document.querySelectorAll('.reveal').forEach(function(e){io.observe(e);});
  })();

  /* halftone portrait + hover bolding */
  var PORTRAIT_B64=(window.__SITE__ && window.__SITE__.portrait_b64) || "";
  (function(){
    var canvas=document.getElementById('portrait'); if(!canvas)return;
    var ctx=canvas.getContext('2d'), W=canvas.width, H=canvas.height;
    var data=null;
    try{var bin=atob(PORTRAIT_B64);var v=new Uint8Array(bin.length);for(var i=0;i<bin.length;i++)v[i]=bin.charCodeAt(i);var sc=window.__SITE__||{};data={cols:sc.portrait_cols||80,rows:sc.portrait_rows||96,vals:v};}catch(e){}
    var cols=data?data.cols:74, rows=data?data.rows:Math.round(cols*H/W), cw=W/cols, ch=H/rows, rmax=Math.min(cw,ch)/2*0.86, MAXR=cw/2*2.2;
    function bright(c,r){
      if(data)return data.vals[r*cols+c]/255;
      var x=(c+0.5)/cols,y=(r+0.5)/rows,b=1,dx=(x-0.5)/0.2,dy=(y-0.36)/0.25;
      if(dx*dx+dy*dy<1)b=0.2; if(y>0.62&&Math.abs((x-0.5)/0.46)<1&&y<0.98)b=Math.min(b,0.25);
      return b;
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
      if(s>=1){dots.push({x:x,y:y,r:rd,e:0,a:1});continue;}
      var e=1-s;
      if(Math.random()>0.5*Math.pow(e,1.5)){
        dots.push(drift({x:x,y:y,r:rd*(0.6+0.4*s),e:e,a:1-0.3*e},Math.max(0,Math.min(4.5*e,room))));
      } else if(Math.random()<0.3){
        var amp=4+Math.random()*6, mg=amp+2;
        motes.push(drift({x:Math.max(mg,Math.min(W-mg,x)),y:Math.max(mg,Math.min(H-mg,y)),r:0.5+Math.random()*0.7,a:0.25+Math.random()*0.3},amp));
      }
    }

    // batched drawing: one path per opacity level instead of one fill per dot
    var NB=10, buckets=[]; for(var b=0;b<NB;b++)buckets.push([]);
    function reset(){for(var b=0;b<NB;b++)buckets[b].length=0;}
    function put(x,y,r,a){if(r>0.3&&a>0)buckets[Math.max(0,Math.min(NB-1,Math.ceil(a*NB)-1))].push(x,y,r);}
    function flush(c){
      c.fillStyle='#0a0a0a';
      for(var b=0;b<NB;b++){
        var L=buckets[b]; if(!L.length)continue;
        c.globalAlpha=(b+1)/NB; c.beginPath();
        for(var j=0;j<L.length;j+=3){c.moveTo(L[j]+L[j+2],L[j+1]);c.arc(L[j],L[j+1],L[j+2],0,6.2832);}
        c.fill();
      }
      c.globalAlpha=1;
    }
    // the still core of the face is drawn once and reused every frame
    var core=document.createElement('canvas'); core.width=W; core.height=H;
    reset(); dots.forEach(function(p){if(!p.e)put(p.x,p.y,p.r,1);}); flush(core.getContext('2d'));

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
        put(x,y,rip?Math.min(p.r*rippleK(x,y,t,now),MAXR):p.r,p.a);
      }
      for(var j=0;j<motes.length;j++){var m=motes[j]; put(m.x+m.amp*ampK*Math.sin(ts*m.w1+m.p1),m.y+m.amp*ampK*Math.cos(ts*m.w2+m.p2),m.r,m.a);}
      flush(ctx);
    }

    // one loop drives the edge drift and the ripples; it idles when the portrait is off screen
    var introOn=false, visible=true, raf=null, ampStart=null;
    function ampNow(){if(REDUCED||ampStart==null)return 0; var k=Math.min(1,(performance.now()-ampStart)/1400); return k*k*(3-2*k);}
    function tick(){raf=null; frame(ampNow()); kick();}
    function kick(){if(raf||introOn)return; if((!REDUCED&&visible)||mouse.active||scrollRipples.length)raf=requestAnimationFrame(tick);}
    if('IntersectionObserver' in window)new IntersectionObserver(function(es){visible=es[0].isIntersecting; kick();}).observe(canvas);

    // intro: every dot starts in a swirling 3D orb at the center, then spirals out to its spot in the face
    function runIntro(){
      var CX=W/2, CY=H*0.46, R=W*0.2, F=W*1.1, TILT=0.38, ct=Math.cos(TILT), st=Math.sin(TILT);
      var HOLD=1500, FLY=1050, el=0, last=null, pts=[], maxD=Math.sqrt(W*W+H*H)/2;
      function add(tx,ty,trad,ta){
        var stray=Math.random()<0.06, pr=stray?R*(1.05+Math.random()*0.45):R*Math.pow(Math.random(),0.7);
        var dn=Math.min(1,Math.sqrt((tx-CX)*(tx-CX)+(ty-CY)*(ty-CY))/maxD);
        pts.push({tx:tx,ty:ty,trad:trad,ta:ta,pr:pr,
          th:Math.random()*6.2832, ph:Math.acos(2*Math.random()-1), wob:Math.random()*6.2832,
          w:(0.9+Math.random()*0.9)*(1.25-0.5*Math.min(1,pr/R)),   // inner dots orbit faster
          sz:0.45+Math.pow(Math.random(),2.2)*2.1,
          dl:dn*520+Math.random()*260});                              // center opens first, edges last
      }
      dots.forEach(function(p){add(p.x,p.y,p.r,p.a);});
      motes.forEach(function(m){add(m.x,m.y,m.r,m.a);});
      introOn=true;
      function step(ts){
        if(!introOn)return;
        if(last==null)last=ts; el+=Math.min(50,ts-last); last=ts;    // clamp so a background tab doesn't skip the show
        var t=el/1000, g=Math.min(1,el/450), ge=1-Math.pow(1-g,3), breathe=0.94+0.06*Math.sin(t*2.1), done=true;
        reset();
        for(var i=0;i<pts.length;i++){
          var p=pts[i], a=p.th+p.w*t, ph=p.ph+0.25*Math.sin(t*1.3+p.wob);
          var sx=p.pr*Math.sin(ph)*Math.cos(a), sz=p.pr*Math.sin(ph)*Math.sin(a), sy=p.pr*Math.cos(ph);
          var y2=sy*ct-sz*st, z2=sy*st+sz*ct, k=F/(F+z2)*ge*breathe;
          var ox=CX+sx*k, oy=CY+y2*k, depth=Math.max(0,Math.min(1,(z2/R+1)/2));
          var oa=(0.8-0.6*depth)*ge, orad=p.sz*k, f=(el-HOLD-p.dl)/FLY, x, y, rd, al;
          if(f<=0){x=ox;y=oy;rd=orad;al=oa;done=false;}
          else if(f<1){
            var e=f<.5?4*f*f*f:1-Math.pow(-2*f+2,3)/2;
            var lx=ox+(p.tx-ox)*e, ly=oy+(p.ty-oy)*e, sw=e*(1-e)*2.4, cs=Math.cos(sw), sn=Math.sin(sw), dx=lx-CX, dy=ly-CY;
            x=CX+dx*cs-dy*sn; y=CY+dx*sn+dy*cs; rd=orad+(p.trad-orad)*e; al=oa+(p.ta-oa)*e; done=false;
          } else {x=p.tx;y=p.ty;rd=p.trad;al=p.ta;}
          put(x,y,rd,al);
        }
        ctx.clearRect(0,0,W,H); flush(ctx);
        if(done){introOn=false; ampStart=performance.now(); frame(0); kick(); return;}
        requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    }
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
    addEventListener('beforeprint',function(){introOn=false; mouse.active=false; scrollRipples=[]; if(ampStart==null)ampStart=performance.now(); frame(0); kick();});
  })();

  /* export as PDF: print prep + button */
  (function(){
    var btn=document.getElementById('exportPdf');
    if(btn)btn.addEventListener('click',function(){window.print();});
    /* contact line for the PDF, derived from the live social links */
    var pc=document.querySelector('.print-contact');
    if(pc){
      var parts=[];
      document.querySelectorAll('.socials a').forEach(function(a){
        var h=a.getAttribute('href')||'';
        parts.push(h.indexOf('mailto:')===0?h.slice(7):h.replace(/^https?:\/\/(www\.)?/,'').replace(/\/$/,''));
      });
      if(location.hostname&&location.hostname!=='localhost')parts.push(location.hostname);
      parts.forEach(function(p){var s=document.createElement('span');s.textContent=p;pc.appendChild(s);});
    }
    /* reveal-on-scroll content must exist on paper even if it was never scrolled to */
    var added=[];
    addEventListener('beforeprint',function(){
      document.querySelectorAll('.reveal:not(.in)').forEach(function(e){e.classList.add('in');added.push(e);});
    });
    addEventListener('afterprint',function(){
      added.forEach(function(e){e.classList.remove('in');}); added=[];
    });
  })();

