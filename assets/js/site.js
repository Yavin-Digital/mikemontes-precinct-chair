(function(){var d=document,r=d.documentElement;r.classList.remove('nojs');
var t=d.querySelector('.toggle'),n=d.getElementById('nav');
function set(o){n.classList.toggle('open',o);t.setAttribute('aria-expanded',o);t.textContent=o?'Close':'Menu'}
t.addEventListener('click',function(){set(!n.classList.contains('open'))});
d.addEventListener('keydown',function(e){if(e.key==='Escape'&&n.classList.contains('open')){set(false);t.focus()}});
var m=d.getElementById('motion'),still=false;try{still=localStorage.getItem('mm-still')==='1'}catch(e){}
function sm(s){still=s;r.classList.toggle('still',s);m.setAttribute('aria-pressed',s);m.textContent=s?'Resume motion':'Pause motion'}
if(matchMedia('(prefers-reduced-motion: reduce)').matches){m.hidden=true}else{sm(still);m.addEventListener('click',function(){sm(!still);try{localStorage.setItem('mm-still',still?'1':'0')}catch(e){}});
if('IntersectionObserver'in window){var o=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in-v');o.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px'});
d.querySelectorAll('[data-rv]').forEach(function(el){if(el.getBoundingClientRect().top>innerHeight){el.classList.add('rv');o.observe(el)}})}}
d.querySelectorAll('form[data-proto]').forEach(function(f){f.addEventListener('submit',function(e){e.preventDefault();var s=f.querySelector('.status');
var lines=[];new FormData(f).forEach(function(v,k){if(v)lines.push(k+': '+v)});
s.textContent='This preview form is not connected yet, so nothing was sent. ';
var a=d.createElement('a');a.href='mailto:mike.montes@gmail.com?subject='+encodeURIComponent(f.dataset.proto)+'&body='+encodeURIComponent(lines.join('\n'));a.textContent='Send this by email instead';s.appendChild(a)})});
var q=new URLSearchParams(location.search).get('topic'),sel=d.getElementById('topic');if(q&&sel){for(var i=0;i<sel.options.length;i++)if(sel.options[i].dataset.k===q)sel.selectedIndex=i}
})();
