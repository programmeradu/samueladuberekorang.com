(function(){
  var d=document,h=d.documentElement;
  /* menu */
  var mb=d.querySelector('.menu-btn'),nav=d.getElementById('nav');
  if(mb&&nav){mb.addEventListener('click',function(){var o=nav.classList.toggle('open');mb.setAttribute('aria-expanded',o);mb.querySelector('.ti').className='ti '+(o?'ti-x':'ti-menu-2');});
    d.addEventListener('keydown',function(e){if(e.key==='Escape'&&nav.classList.contains('open')){mb.click();mb.focus();}});}
  /* closed notebook cover, home page, first visit */
  if(h.classList.contains('intro')){
    var cv=d.querySelector('.cover'),done=false;
    var open=function(){if(done)return;done=true;h.classList.add('opening');
      setTimeout(function(){h.classList.add('opened');},1050);
      setTimeout(function(){h.classList.remove('intro','opening','opened');},1600);
      try{sessionStorage.setItem('nb-open','1')}catch(e){}};
    if(cv){cv.addEventListener('click',open);}
    setTimeout(open,1200);
  }
  /* things I've built, one leaf at a time on wide screens */
  var idx=d.querySelectorAll('.idx a[data-item]');
  if(idx.length){
    var wide=window.matchMedia('(min-width:861px)');
    var show=function(id,anim){
      idx.forEach(function(a){a.setAttribute('aria-current',a.dataset.item===id?'true':'false');});
      d.querySelectorAll('.item').forEach(function(it){
        var on=it.id===id; it.hidden=!on; it.classList.remove('turned');
        if(on&&anim){void it.offsetWidth;it.classList.add('turned');}
      });
    };
    idx.forEach(function(a){a.addEventListener('click',function(e){
      if(!wide.matches)return; e.preventDefault(); show(a.dataset.item,true);
      history.replaceState(null,'','#'+a.dataset.item);
    });});
    var start=(location.hash||'').slice(1);
    show(d.getElementById(start)&&d.getElementById(start).classList.contains('item')?start:idx[0].dataset.item,false);
  }
  /* copy email */
  var cp=d.querySelector('[data-copy]');
  if(cp){cp.addEventListener('click',function(){
    var t=cp.getAttribute('data-copy'),lab=cp.querySelector('span'),ic=cp.querySelector('.ti');
    var ok=function(){lab.textContent='Copied';ic.className='ti ti-check';setTimeout(function(){lab.textContent='Copy address';ic.className='ti ti-copy';},1800);};
    if(navigator.clipboard){navigator.clipboard.writeText(t).then(ok,function(){});}
  });}
})();
/* direction of the page turn */
(function(){
  var order=['/','/about','/built','/how-i-work','/off-the-clock','/hello'];
  var pos=function(u){try{var p=new URL(u,location.href).pathname.replace(/\.html$/,'').replace(/\/$/,'')||'/';return order.indexOf(p);}catch(e){return -1}};
  window.addEventListener('pagereveal',function(e){
    if(!e.viewTransition)return;
    var from=window.navigation&&navigation.activation&&navigation.activation.from;
    if(!from){return;}
    var a=pos(from.url),b=pos(location.href);
    if(a>-1&&b>-1&&a>b){e.viewTransition.types.add('back');}
  });
})();
