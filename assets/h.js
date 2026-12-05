(function(){
  var root=document.documentElement;
  try{var t=localStorage.getItem('hv-theme');if(t)root.setAttribute('data-theme',t);}catch(e){}
  var deferred=null;
  addEventListener('beforeinstallprompt',function(e){e.preventDefault();deferred=e;var box=document.querySelector('.install');if(box){box.classList.add('on');var t=box.querySelector('.how');if(t)t.textContent='בלחיצה אחת, כמו אפליקציה';}});
  if('serviceWorker' in navigator){addEventListener('load',function(){var b=document.querySelector('link[rel=manifest]');if(b)navigator.serviceWorker.register(new URL('sw.js',b.href)).catch(function(){});});}
  document.addEventListener('DOMContentLoaded',function(){
    var box=document.querySelector('.install');
    if(box){
      var standalone=matchMedia('(display-mode: standalone)').matches||navigator.standalone;
      var ios=/iphone|ipad|ipod/i.test(navigator.userAgent);
      if(!standalone&&ios){box.classList.add('on');box.querySelector('.how').textContent='באייפון: לוחצים על כפתור השיתוף ⬆︎ ואז "הוספה למסך הבית"';box.querySelector('button').hidden=true;}
      box.querySelector('button').addEventListener('click',function(){if(deferred){deferred.prompt();deferred.userChoice.finally(function(){deferred=null;box.classList.remove('on');});}else{alert('בתפריט הדפדפן בוחרים "הוספה למסך הבית" או "התקנת אפליקציה"');}});
    }
    var b=document.querySelector('.themebtn');
    if(b){
      var dark=function(){var a=root.getAttribute('data-theme');if(a)return a==='dark';return matchMedia('(prefers-color-scheme: dark)').matches;};
      var lab=function(){b.textContent=dark()?'☀ בהיר':'☾ כהה';};lab();
      b.addEventListener('click',function(){var n=dark()?'light':'dark';root.setAttribute('data-theme',n);try{localStorage.setItem('hv-theme',n);}catch(e){}lab();});
    }
    var up=document.querySelector('.tostop');
    if(up){addEventListener('scroll',function(){up.classList.toggle('on',scrollY>900);},{passive:true});up.addEventListener('click',function(){scrollTo({top:0,behavior:'smooth'});});}
  });
})();
