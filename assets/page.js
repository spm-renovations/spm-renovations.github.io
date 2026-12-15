(function(){
var D=["gmail.com", "yahoo.com", "hotmail.com", "outlook.com", "icloud.com", "aol.com", "msn.com", "live.com", "verizon.net", "optonline.net", "comcast.net", "me.com"];
function dist(a,b){var p=[],c,i,j;for(j=0;j<=b.length;j++)p[j]=j;for(i=1;i<=a.length;i++){c=[i];for(j=1;j<=b.length;j++)
c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]!==b[j-1]?1:0));p=c;}return p[b.length];}
var m=document.getElementById('m'),h=document.getElementById('mhint');
function hint(){if(!m||!h)return;h.textContent='';var v=m.value.trim(),k=v.lastIndexOf('@');if(k<1)return;
var u=v.slice(0,k),d=v.slice(k+1).toLowerCase();if(D.indexOf(d)>=0)return;var b=D[0],bd=99;
D.forEach(function(x){var t=dist(d,x);if(t<bd){bd=t;b=x;}});if(bd<1||bd>2)return;
var s=u+'@'+b,btn=document.createElement('button');btn.type='button';btn.className='sugg';
btn.textContent='Did you mean '+s+'?';btn.onclick=function(){m.value=s;h.textContent='';m.focus();};h.appendChild(btn);}
if(m){m.addEventListener('blur',hint);m.addEventListener('change',hint);}
document.querySelectorAll('.car').forEach(function(c){var t=c.querySelector('.track'),dots=c.querySelectorAll('.dot');
function idx(){return Math.round(t.scrollLeft/t.clientWidth);}
function go(i){t.scrollTo({left:i*t.clientWidth,behavior:'smooth'});}
var p=c.querySelector('.prev'),n=c.querySelector('.next');
if(p)p.onclick=function(){go(Math.max(0,idx()-1));};if(n)n.onclick=function(){go(Math.min(dots.length-1,idx()+1));};
dots.forEach(function(d,i){d.onclick=function(){go(i);};});
t.addEventListener('scroll',function(){var i=idx();dots.forEach(function(d,k){if(k===i)d.setAttribute('aria-current','true');
else d.removeAttribute('aria-current');});
t.querySelectorAll('video').forEach(function(v){if(!v.paused&&v.closest('.slide')!==t.children[i])v.pause();});},{passive:true});});
document.querySelectorAll('input[data-mail]').forEach(function(x){var q=new URLSearchParams(location.search).get('m')||'';
q=q.toUpperCase().replace(/-/g,'');if(/^[2-9A-HJKMNP-Z]{8}$/.test(q))x.value=q;});
document.querySelectorAll('.cmp').forEach(function(x){var r=x.querySelector('input'),drag=false;function set(){x.style.setProperty('--pos',r.value+'%');
r.setAttribute('aria-valuetext',r.value+'% before');}r.addEventListener('input',set);set();
function move(e){var b=x.getBoundingClientRect();r.value=Math.round(Math.max(0,Math.min(100,(e.clientX-b.left)/b.width*100)));set();}
x.addEventListener('pointerdown',function(e){drag=true;try{x.setPointerCapture(e.pointerId);}catch(_){}move(e);});
x.addEventListener('pointermove',function(e){if(drag)move(e);});
['pointerup','pointercancel','lostpointercapture'].forEach(function(t){x.addEventListener(t,function(){drag=false;});});});
})();