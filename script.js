const memories=document.getElementById("memories");
document.getElementById("openMemories").addEventListener("click",()=>memories.scrollIntoView({behavior:"smooth"}));
const box=document.getElementById("lightbox"), big=document.getElementById("lightboxImg");
document.querySelectorAll(".card img").forEach(img=>img.addEventListener("click",()=>{big.src=img.src;big.alt=img.alt;box.classList.add("open");box.setAttribute("aria-hidden","false")}));
function closeBox(){box.classList.remove("open");box.setAttribute("aria-hidden","true")}
document.getElementById("closeLightbox").addEventListener("click",closeBox);
box.addEventListener("click",e=>{if(e.target===box)closeBox()});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeBox()});