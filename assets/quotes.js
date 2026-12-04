(function(){var s=document.getElementById('ervaringen');if(!s)return;
var b=s.querySelectorAll('.r-foto'),q=s.querySelectorAll('.r-quote');
function toon(i){b.forEach(function(x,j){if(j===i)x.setAttribute('aria-current','true');else x.removeAttribute('aria-current')});q.forEach(function(x,j){x.classList.toggle('uit',j!==i);if(j===i)x.removeAttribute('aria-hidden');else x.setAttribute('aria-hidden','true')})}
b.forEach(function(x,j){x.addEventListener('click',function(){toon(j)})});
toon(0)})();
