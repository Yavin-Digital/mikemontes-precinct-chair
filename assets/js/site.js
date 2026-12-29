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
d.querySelectorAll('form[data-mail]').forEach(function(f){
var s=f.querySelector('.status'),sum=f.querySelector('.ferr-sum');
var fields=[].slice.call(f.querySelectorAll('input[id],textarea[id],select[id]'));
f.noValidate=true;
function label(el){var l=f.querySelector('label[for="'+el.id+'"]');return l?l.textContent.replace(/\s*\(optional\)\s*$/,''):el.name}
function problem(el){var v=el.value.trim(),l=label(el).toLowerCase();
if(el.required&&!v)return 'Enter '+(el.id==='msg'?'a message':el.type==='email'?'your email address':'your '+l)+'.';
if(v&&el.type==='email'&&(el.validity.typeMismatch||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)))return 'Enter an email address in the format name@example.com.';
if(v&&el.type==='tel'){var digits=v.replace(/\D/g,'');if(!/^[+\d\s().-]+$/.test(v)||digits.length<10||digits.length>15)return 'Enter a phone number with at least 10 digits, or leave this field blank.'}
return ''}
function mark(el,msg){var e=d.getElementById(el.id+'-error');if(!e)return;e.textContent=msg;e.hidden=!msg;if(msg)el.setAttribute('aria-invalid','true');else el.removeAttribute('aria-invalid')}
f.addEventListener('input',function(e){var el=e.target;if(el.getAttribute&&el.getAttribute('aria-invalid')==='true')mark(el,problem(el));if(s.textContent)s.textContent=''});
f.addEventListener('change',function(){if(s.textContent)s.textContent=''});
f.addEventListener('submit',function(e){e.preventDefault();var errors=[];
fields.forEach(function(el){var msg=problem(el);mark(el,msg);if(msg)errors.push({el:el,msg:msg})});
s.textContent='';sum.textContent='';
if(errors.length){var p=d.createElement('p');p.textContent=errors.length===1?'Please correct 1 error before continuing.':'Please correct '+errors.length+' errors before continuing.';sum.appendChild(p);
var ul=d.createElement('ul');errors.forEach(function(x){var li=d.createElement('li'),a=d.createElement('a');a.href='#'+x.el.id;a.textContent=label(x.el)+': '+x.msg;
a.addEventListener('click',function(ev){ev.preventDefault();x.el.focus()});li.appendChild(a);ul.appendChild(li)});sum.appendChild(ul);sum.hidden=false;sum.setAttribute('aria-label','Form errors');sum.focus();return}
sum.hidden=true;
var data={},order=[];new FormData(f).forEach(function(v,k){v=String(v).trim();if(!v)return;if(!data[k]){data[k]=[];order.push(k)}data[k].push(v)});
var lines=order.map(function(k){return k+': '+data[k].join(', ')});
var subject=f.dataset.mail,topic=f.querySelector('#topic');if(topic&&topic.value)subject+=': '+topic.value;
var body=lines.join('\n').replace(/\r?\n/g,'\r\n');
var url='mailto:'+f.dataset.to+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);
var p=d.createElement('p');p.textContent='Your email app should open with your message addressed to '+f.dataset.to+'. Your message has not been sent yet. Review the draft and press Send in your email app.';s.appendChild(p);
if(url.length>1800){var w=d.createElement('p');w.textContent='This is a long message. If your email app cuts it off or does not open, copy your message and email Mike directly.';s.appendChild(w)}
var a=d.createElement('a');a.href=url;a.textContent='Open the prefilled email';s.appendChild(a);
window.location.href=url;
});
});
var q=new URLSearchParams(location.search).get('topic'),sel=d.getElementById('topic');if(q&&sel){for(var i=0;i<sel.options.length;i++)if(sel.options[i].dataset.k===q)sel.selectedIndex=i}
})();
