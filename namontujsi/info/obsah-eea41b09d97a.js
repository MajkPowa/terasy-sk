(()=>{
  'use strict'
  const menu=document.querySelector('.mobile')
  const contents=document.querySelector('.contents')
  const desktop=matchMedia('(min-width:951px)')
  const reflow=()=>{
    if(contents)contents.open=desktop.matches
    if(desktop.matches)menu.open=false
  }
  reflow()
  desktop.addEventListener('change',reflow)
  document.addEventListener('click',event=>{
    if(!menu.contains(event.target)||event.target.closest('a'))menu.open=false
    if(!desktop.matches&&contents?.contains(event.target)&&event.target.closest('a'))contents.open=false
  })
  document.addEventListener('keydown',event=>{
    if(event.key==='Escape'&&menu.open){
      menu.open=false
      menu.querySelector('summary').focus()
    }
  })
  document.querySelectorAll('button[data-youtube]').forEach(button=>{
    button.addEventListener('click',()=>{
      const frame=document.createElement('iframe')
      frame.title=button.getAttribute('aria-label')
      frame.referrerPolicy='strict-origin-when-cross-origin'
      frame.allow='autoplay; encrypted-media; picture-in-picture; fullscreen'
      frame.src='https://www.youtube-nocookie.com/embed/'+button.dataset.youtube+'?autoplay=1'
      frame.allowFullscreen=true
      button.nextElementSibling.remove()
      button.replaceWith(frame)
      frame.focus()
    },{once:true})
  })

  const dialog=document.querySelector('.viewer')
  if(!dialog?.showModal)return
  const image=dialog.querySelector('img')
  const count=dialog.querySelector('.counter')
  const photos=[...document.querySelectorAll('[data-photo]')]
  let current=0
  function select(index){
    current=(index+photos.length)%photos.length
    image.alt=photos[current].querySelector('img').alt
    image.src=photos[current].href
    count.textContent=(current+1)+' / '+photos.length
  }
  photos.forEach((link,index)=>link.addEventListener('click',event=>{
    if(event.altKey||event.metaKey||event.ctrlKey||event.shiftKey)return
    event.preventDefault()
    select(index)
    dialog.showModal()
  }))
  dialog.querySelector('[data-close]').onclick=()=>dialog.close()
  dialog.querySelector('[data-prev]').onclick=()=>select(current-1)
  dialog.querySelector('[data-next]').onclick=()=>select(current+1)
  if(photos.length<2)for(const button of dialog.querySelectorAll('[data-prev],[data-next]'))button.hidden=true
  dialog.addEventListener('click',event=>{if(event.target===dialog)dialog.close()})
  dialog.addEventListener('keydown',event=>{
    if(event.key==='ArrowRight')select(current+1)
    if(event.key==='ArrowLeft')select(current-1)
  })
  let start
  image.addEventListener('touchstart',event=>{
    start=event.touches.length===1?event.touches[0]:null
  },{passive:true})
  image.addEventListener('touchend',event=>{
    if(!start||event.touches.length)return
    const end=event.changedTouches[0]
    const dx=end.clientX-start.clientX
    if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(end.clientY-start.clientY))select(current+(dx<0?1:-1))
    start=null
  },{passive:true})
})()
