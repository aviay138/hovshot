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

// Private aggregate page-open measurement. Never send quiz state or URL parameters.
(function(){
  if(location.hostname==='aviay138.github.io'){if(/[?&]gc_off=1/.test(location.search))document.cookie='gc_off=1;path=/;domain=aviay138.github.io;max-age=315360000;samesite=lax';if(/(^|;\s*)gc_off=1/.test(document.cookie))return;}
  if(location.protocol!=='https:'||location.hostname!=='aviay138.github.io'||!location.pathname.startsWith('/hovshot/'))return;
  if(navigator.webdriver||navigator.globalPrivacyControl||navigator.doNotTrack==='1'||window.doNotTrack==='1')return;
  var path=location.pathname.slice('/hovshot'.length);
  if(!/^\/(?:index\.html|(?:all|quiz|numbers|order)\/(?:index\.html)?|p\/s[1-5]_\d+\/(?:index\.html)?|t\/(?:anatomy|cpr|trauma|routine|anamnesis)\/(?:summary\/)?(?:index\.html)?)?$/.test(path))return;
  path=path.replace(/index\.html$/,'');
  var count=new URL('https://hovshot.goatcounter.com/count');
  count.searchParams.set('p','/hovshot'+path);
  count.searchParams.set('rnd',String(Date.now()));
  fetch(count.href,{mode:'no-cors',credentials:'omit',referrerPolicy:'no-referrer',cache:'no-store',keepalive:true}).catch(function(){});
})();
