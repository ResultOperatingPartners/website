(function(){var s=document.getElementById('ervaringen');if(!s)return;
var b=s.querySelectorAll('.r-foto'),q=s.querySelectorAll('.r-quote'),cur=0,timer,stil=matchMedia('(prefers-reduced-motion: reduce)').matches;
function toon(i){cur=i;b.forEach(function(x,j){if(j===i)x.setAttribute('aria-current','true');else x.removeAttribute('aria-current')});q.forEach(function(x,j){x.classList.toggle('uit',j!==i);if(j===i)x.removeAttribute('aria-hidden');else x.setAttribute('aria-hidden','true')})}
function start(){if(stil)return;clearInterval(timer);timer=setInterval(function(){toon((cur+1)%b.length)},9000)}
b.forEach(function(x,j){x.addEventListener('click',function(){toon(j);start()})});
s.addEventListener('mouseenter',function(){clearInterval(timer)});s.addEventListener('mouseleave',start);
start()})();
