const menu=document.querySelector('nav'),button=document.querySelector('button'),lang=document.querySelector('.lang')
function openMenu(on){menu.classList.toggle('open',on);button.setAttribute('aria-expanded',String(on))}
button.onclick=()=>openMenu(!menu.classList.contains('open'))
document.addEventListener('click',e=>{if(!button.contains(e.target))openMenu(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.classList.contains('open')){openMenu(false);button.focus()}})
lang.onclick=()=>{lang.hash=location.hash==='#topics'?'#topics':location.hash}
