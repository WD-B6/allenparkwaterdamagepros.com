(function(){
  "use strict";
  var btn=document.getElementById("menu-toggle"),menu=document.getElementById("mobile-menu");
  if(btn&&menu){
    btn.addEventListener("click",function(){
      var open=menu.classList.toggle("open");
      btn.setAttribute("aria-expanded",open?"true":"false");
      btn.textContent=open?"✕":"☰";
    });
  }
  var drops=document.querySelectorAll(".has-drop>button");
  function closeAll(except){
    document.querySelectorAll(".has-drop").forEach(function(li){
      if(li!==except){li.classList.remove("open");var b=li.querySelector("button");if(b){b.setAttribute("aria-expanded","false");}}
    });
  }
  drops.forEach(function(b){
    b.addEventListener("click",function(e){
      e.stopPropagation();
      var li=b.parentNode,open=!li.classList.contains("open");
      closeAll(li);
      li.classList.toggle("open",open);
      b.setAttribute("aria-expanded",open?"true":"false");
    });
  });
  document.addEventListener("click",function(){closeAll(null);});
  document.addEventListener("keydown",function(e){if(e.key==="Escape"){closeAll(null);}});
  window.addEventListener("resize",function(){
    if(window.innerWidth>900&&menu&&btn){menu.classList.remove("open");btn.setAttribute("aria-expanded","false");btn.textContent="☰";}
  });
  var fab=document.getElementById("fab-call"),foot=document.getElementById("site-footer");
  if(fab&&foot&&"IntersectionObserver" in window){
    new IntersectionObserver(function(en){
      fab.classList.toggle("hide",en[0].isIntersecting);
    },{threshold:0}).observe(foot);
  }
})();
