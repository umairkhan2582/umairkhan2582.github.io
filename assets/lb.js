(function(){
var tabs=document.querySelectorAll('.dev-tabs button'),gals=document.querySelectorAll('.shots[data-dev]');
tabs.forEach(function(t){t.addEventListener('click',function(){tabs.forEach(function(b){b.setAttribute('aria-selected',b===t)});gals.forEach(function(g){g.hidden=g.dataset.dev!==t.dataset.dev;if(!g.hidden)g.scrollLeft=0})})});
var lb=document.getElementById('lb'),track=lb.querySelector('.lb-track'),count=lb.querySelector('.lb-count'),items=[],idx=0,last;
function show(i){idx=(i+items.length)%items.length;track.style.transform='translateX('+(-idx*100)+'%)';count.textContent=(idx+1)+' / '+items.length;
}
function open(g,i){last=document.activeElement;items=[].slice.call(g.querySelectorAll('img'));track.innerHTML='';
 items.forEach(function(im){var s=document.createElement('div');s.className='lb-slide';var b=document.createElement('img');b.dataset.src=im.dataset.full;b.alt=im.alt;s.appendChild(b);track.appendChild(s)});
 lb.hidden=false;document.body.style.overflow='hidden';track.style.transition='none';show(i);requestAnimationFrame(function(){track.style.transition='';lb.classList.add('on')});lb.querySelector('.lb-x').focus()}
function close(){lb.classList.remove('on');lb.hidden=true;document.body.style.overflow='';last&&last.focus()}
// lazy load real imgs inside slides
var _show=show;show=function(i){_show(i);[idx-1,idx,idx+1].forEach(function(k){var s=track.children[(k+items.length)%items.length];var im=s&&s.firstChild;if(im&&!im.getAttribute('src'))im.src=im.dataset.src})};
gals.forEach(function(g){g.querySelectorAll('.shot').forEach(function(b,i){b.addEventListener('click',function(){open(g,i)})})});
lb.querySelector('.lb-x').onclick=close;lb.querySelector('.lb-prev').onclick=function(){show(idx-1)};lb.querySelector('.lb-next').onclick=function(){show(idx+1)};
lb.addEventListener('click',function(e){if(e.target===lb||e.target.classList.contains('lb-slide'))close()});
document.addEventListener('keydown',function(e){if(lb.hidden)return;if(e.key==='Escape')close();if(e.key==='ArrowRight')show(idx+1);if(e.key==='ArrowLeft')show(idx-1)});
var x0=null,y0=0;lb.addEventListener('touchstart',function(e){x0=e.touches[0].clientX;y0=e.touches[0].clientY},{passive:true});
lb.addEventListener('touchend',function(e){if(x0===null)return;var dx=e.changedTouches[0].clientX-x0,dy=e.changedTouches[0].clientY-y0;x0=null;
 if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy))show(idx+(dx<0?1:-1));else if(dy>90)close()});
})();
(function(){var q=document.getElementById('qi');if(!q)return;
function close(){q.hidden=true;document.body.style.overflow=''}
document.querySelectorAll('[data-quick]').forEach(function(a){a.addEventListener('click',function(){setTimeout(function(){q.hidden=false;document.body.style.overflow='hidden';q.querySelector('.sheet-x').focus()},150)})});
q.querySelector('.sheet-x').onclick=close;q.addEventListener('click',function(e){if(e.target===q)close()});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!q.hidden)close()});})();
