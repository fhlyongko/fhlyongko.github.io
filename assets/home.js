const menu=document.querySelector('nav'),button=document.querySelector('button'),lang=document.querySelector('.lang')
function openMenu(on){menu.classList.toggle('open',on);button.setAttribute('aria-expanded',String(on))}
const mobile=matchMedia('(max-width:1100px)')
mobile.addEventListener('change',()=>openMenu(false))
button.onclick=()=>{
  const opening=!menu.classList.contains('open')
  openMenu(opening)
  if(opening)menu.querySelector('a').focus({preventScroll:true})
}
document.addEventListener('focusin',e=>{
  if(!menu.contains(e.target)&&e.target!==button)openMenu(false)
})
menu.addEventListener('keydown',e=>{
  const links=menu.querySelectorAll('a')
  if(!mobile.matches||e.key!=='Tab')return
  if((e.shiftKey&&e.target===links[0])||(!e.shiftKey&&e.target===links[links.length-1])){
    e.preventDefault()
    openMenu(false)
    button.focus()
  }
})
document.addEventListener('click',e=>{if(!button.contains(e.target))openMenu(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.classList.contains('open')){openMenu(false);button.focus()}})
const korean=document.documentElement.lang==='ko'
lang.setAttribute('aria-label',korean?'Switch to English':'한국어로 전환')
lang.title=korean?'English':'한국어'
if(korean){
  document.querySelectorAll('a[href^="yongjik-lee-academic-cv/"]').forEach(a=>{
    a.search='?from=ko'
    a.setAttribute('aria-label',a.textContent.trim()+' (영문)')
  })
}

// Keep a reader on the same paper even after switching languages.
const papers=[...document.querySelectorAll('#publications details')]
for(const paper of papers){
  const doi=paper.querySelector('.ref a').pathname.split('/').pop()
  paper.id='paper-'+doi
}
function showPaper(){
  const paper=papers.find(item=>'#'+item.id===location.hash)
  if(paper){
    paper.open=true
    paper.scrollIntoView()
  }
}
window.addEventListener('load',showPaper)
window.addEventListener('hashchange',showPaper)
const positions=[...document.querySelectorAll('main section, #top, #publications, article[id], details')]
function updateLanguageLink(){
  const top=document.querySelector('header').getBoundingClientRect().bottom
  const visible=positions.filter(el=>{
    const r=el.getBoundingClientRect()
    return r.top<innerHeight&&r.bottom>top
  })
  const current=visible.find(el=>el.open)||
    visible.filter(el=>el.getBoundingClientRect().top<=top+56).pop()||visible[0]
  const id=current?.id
  lang.hash=!id||id==='top'?'':id
}
lang.addEventListener('focus',updateLanguageLink)
lang.addEventListener('pointerdown',updateLanguageLink)
lang.addEventListener('click',updateLanguageLink)
