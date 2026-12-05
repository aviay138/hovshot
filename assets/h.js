(function(){
  var root=document.documentElement;
  try{var t=localStorage.getItem('hv-theme');if(t)root.setAttribute('data-theme',t);}catch(e){}
  document.addEventListener('DOMContentLoaded',function(){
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
