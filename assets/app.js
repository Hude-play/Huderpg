const privacyNotice=document.getElementById('privacy-notice');
if(privacyNotice){
 const closePrivacy=privacyNotice.querySelector('[data-close-privacy]');
 const privacyKey='huderpg-privacy-notice-v1';
 closePrivacy.hidden=false;
 try{privacyNotice.hidden=sessionStorage.getItem(privacyKey)==='dismissed';}catch{}
 document.querySelectorAll('[data-open-privacy]').forEach(link=>link.addEventListener('click',event=>{event.preventDefault();privacyNotice.classList.add("is-open");privacyNotice.hidden=false;document.getElementById('privacy-title').focus({preventScroll:true});}));
 closePrivacy.addEventListener('click',()=>{privacyNotice.hidden=true;try{sessionStorage.setItem(privacyKey,'dismissed');}catch{}const link=document.querySelector('[data-open-privacy]');if(link)link.focus({preventScroll:true});});
}


const contactDialog=document.getElementById('contact-dialog');
if(contactDialog&&typeof contactDialog.showModal==='function'){
 const mode=contactDialog.querySelector('[data-toggle-contact-focus]');
 let lastContactTrigger;
 function setMode(focused){contactDialog.classList.toggle('is-focused',focused);mode.setAttribute('aria-pressed',String(focused));mode.textContent=focused?mode.dataset.dockLabel:mode.dataset.focusLabel;}
 function closeContact(){contactDialog.close();if(lastContactTrigger)lastContactTrigger.focus({preventScroll:true});}
 document.querySelectorAll('[data-open-contact]').forEach(link=>link.addEventListener('click',event=>{event.preventDefault();lastContactTrigger=link;if(!contactDialog.open){setMode(false);contactDialog.show();}contactDialog.querySelector('[data-close-contact]').focus({preventScroll:true});}));
 contactDialog.querySelector('[data-close-contact]').addEventListener('click',closeContact);
 mode.addEventListener('click',()=>{const focused=!contactDialog.classList.contains('is-focused');contactDialog.close();setMode(focused);if(focused)contactDialog.showModal();else contactDialog.show();mode.focus({preventScroll:true});});
 contactDialog.addEventListener('cancel',event=>{event.preventDefault();closeContact();});
 contactDialog.addEventListener('keydown',event=>{if(event.key==='Escape'){event.preventDefault();closeContact();}});
 contactDialog.addEventListener('click',event=>{if(event.target===contactDialog&&contactDialog.classList.contains('is-focused')){const box=contactDialog.getBoundingClientRect();if(event.clientX<box.left||event.clientX>box.right||event.clientY<box.top||event.clientY>box.bottom)closeContact();}});
}


// Local image galleries: keyboard navigation and native modal focus management.
const imageDialog=document.getElementById('image-dialog');
if(imageDialog&&typeof imageDialog.showModal==='function'){
 const full=imageDialog.querySelector('#image-full');
 const caption=imageDialog.querySelector('#image-caption');
 const count=imageDialog.querySelector('#image-count');
 let gallery=[],current=0,trigger;
 function renderImage(){imageDialog.classList.remove('is-zoomed');imageDialog.querySelector('[data-image-zoom]').setAttribute('aria-pressed','false');const item=gallery[current];full.src=item.href;full.alt=item.dataset.caption;caption.textContent=item.dataset.caption;count.textContent=`${current+1} / ${gallery.length}`;imageDialog.querySelector('.image-canvas').scrollTo(0,0);}
 function moveImage(step){current=(current+step+gallery.length)%gallery.length;renderImage();}
 document.querySelectorAll('[data-gallery]').forEach(link=>link.addEventListener('click',event=>{event.preventDefault();trigger=link;gallery=[...document.querySelectorAll('[data-gallery]')].filter(item=>item.dataset.gallery===link.dataset.gallery);current=gallery.indexOf(link);renderImage();imageDialog.showModal();}));
 imageDialog.querySelector('[data-image-zoom]').addEventListener('click',event=>{const zoomed=imageDialog.classList.toggle('is-zoomed');event.currentTarget.setAttribute('aria-pressed',String(zoomed));});
 imageDialog.querySelector('[data-close-image]').addEventListener('click',()=>imageDialog.close());
 imageDialog.querySelector('[data-image-prev]').addEventListener('click',()=>moveImage(-1));
 imageDialog.querySelector('[data-image-next]').addEventListener('click',()=>moveImage(1));
 imageDialog.addEventListener('keydown',event=>{if(event.key==='ArrowLeft'||event.key==='ArrowRight'){event.preventDefault();moveImage(event.key==='ArrowLeft'?-1:1);}});
 imageDialog.addEventListener('close',()=>{full.removeAttribute('src');if(trigger)trigger.focus({preventScroll:true});});
}

// Fit the official local module to its contents as tabs and records change.
document.querySelectorAll('.official-implants').forEach(frame=>{
 frame.addEventListener('load',()=>{
  const content=frame.contentDocument?.querySelector('.content');
  if(!content)return;
  const fit=()=>{if(content.getBoundingClientRect().width)frame.style.height=Math.ceil(content.getBoundingClientRect().height+24)+'px';};
  new ResizeObserver(fit).observe(content);fit();
 });
});

// A direct link to a gallery also opens it if the visitor collapsed it.
function openGallery(hash) {
 if (hash !== '#sheets' && hash !== '#systems') return;
 const section = document.getElementById(hash.slice(1));
 if (section) section.open = true;
}
openGallery(location.hash);
window.addEventListener('hashchange', () => openGallery(location.hash));
document.querySelectorAll('.project-paths a, .jump a').forEach(link => {
 link.addEventListener('click', () => openGallery(link.hash));
});

const roller = document.querySelector('[data-roll-hude]');
if (roller) {
 const result = roller.parentElement.querySelector('output');
 const art = roller.querySelector('img');
 const reduced = matchMedia('(prefers-reduced-motion: reduce)');
 let hideResult;
 roller.hidden = false;
 roller.addEventListener('click', () => {
  const value = Math.floor(Math.random() * 20) + 1;
  result.textContent = '1d20 → ' + value + (value === 20 ? ' ✦' : '');
  clearTimeout(hideResult);
  hideResult = setTimeout(() => { result.textContent = ''; }, 4800);
  if (!reduced.matches && art.animate) {
   art.animate([
    { transform: 'translateY(0) rotate(5deg)' },
    { transform: 'translateY(4px) scale(1.08,.9)' },
    { transform: 'translateY(-20px) rotate(-12deg)' },
    { transform: 'translateY(0) rotate(5deg)' }
   ], { duration: 420, easing: 'ease-out' });
  }
 });
}
