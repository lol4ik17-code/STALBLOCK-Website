'use strict';
const nav=document.getElementById('nav'), menu=document.querySelector('.menubtn');
function closeMenu(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');}
menu.addEventListener('click',()=>menu.setAttribute('aria-expanded',String(nav.classList.toggle('open'))));
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu();});
const gallery=document.getElementById('gallery'), img=document.getElementById('gallery-img'), title=document.getElementById('gallery-title');
for(const tile of document.querySelectorAll('.media-tile'))tile.addEventListener('click',()=>{img.src=tile.dataset.image;img.alt=tile.querySelector('img').alt;title.textContent=tile.dataset.caption;gallery.showModal();});
document.getElementById('close-gallery').addEventListener('click',()=>gallery.close());
gallery.addEventListener('click',e=>{if(e.target===gallery)gallery.close();});
