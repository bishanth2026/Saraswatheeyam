
(() => {
  "use strict";
  const main = document.querySelector("main");
  const nav = document.querySelector(".nav");
  if (!main || !nav) return;
  const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)");
  const sections = Array.from(main.children);
  const routeSections = new Map(sections.filter(el=>el.matches("section[id]")).map(el=>[el.id,el]));
  if (!routeSections.has("home")) return;
  const navLinks = Array.from(nav.querySelectorAll("a[href^='#']"));
  let active = "home", requested = "home", generation = 0, animation = null;
  const getRoute = () => {
    const id = location.hash.slice(1);
    return routeSections.has(id) ? id : "home";
  };
  const goTop = () => window.scrollTo({top:0,behavior:"instant"});
  function visibleIn(el, route) {
    if (route === "home") return true; // Preserve the full original landing page.
    const target=routeSections.get(route);
    if (el===target) return true;
    // Keep the existing values panel on the About page.
    return route==="about" && el===target?.nextElementSibling && !el.id && el.classList.contains("aboutband");
  }
  function renderRoute(route) {
    for (const el of sections) {
      const hidden = !visibleIn(el,route);
      if (hidden && !el.classList.contains("page-transition-hidden")) {
        el.querySelectorAll("video,audio").forEach(media=>{if(!media.paused)media.pause()});
      }
      el.classList.toggle("page-transition-hidden",hidden);
    }
    for (const a of navLinks) {
      if (a.getAttribute("href")==="#"+route) a.setAttribute("aria-current","page");
      else a.removeAttribute("aria-current");
    }
    active=route;
  }
  function resetAnimation() {
    animation?.cancel();
    animation=null;
    document.documentElement.classList.remove("page-transition-moving");
  }
  function focusHeading(route) {
    const el=routeSections.get(route);
    const heading=el?.querySelector("h1,h2") || el;
    if (!heading) return;
    if (!heading.hasAttribute("tabindex")) {
      heading.setAttribute("tabindex","-1");
      heading.addEventListener("blur",()=>heading.removeAttribute("tabindex"),{once:true});
    }
    heading.focus({preventScroll:true});
  }
  async function switchPage(route,{animate=true,focus=false,force=false}={}) {
    if (!routeSections.has(route)) return;
    if (!force && requested===route) return;
    const token=++generation;
    requested=route;
    resetAnimation();
    const oldFocus=document.activeElement;
    if (route===active || !animate || reduced?.matches || typeof main.animate!=="function") {
      renderRoute(route);goTop();if(focus)focusHeading(route);
      return;
    }
    document.documentElement.classList.add("page-transition-moving");
    try {
      // Slide and fade out in the navigation direction.
      const ordered=Array.from(routeSections.keys());
      const forward=ordered.indexOf(route)>=ordered.indexOf(active);
      const distance=forward?36:-36;
      animation=main.animate([
        {opacity:1,transform:"translateX(0)"},
        {opacity:0,transform:"translateX("+(-distance)+"px)"}
      ],{duration:180,easing:"cubic-bezier(.4,0,1,1)",fill:"forwards"});
      try{await animation.finished}catch{}
      if(token!==generation)return;
      if (reduced?.matches) {resetAnimation();renderRoute(route);goTop();if(focus)focusHeading(route);return;}
      renderRoute(route);goTop();
      const focusWasHidden=sections.some(el=>el.classList.contains("page-transition-hidden")&&el.contains(oldFocus));
      animation.cancel();
      animation=main.animate([
        {opacity:0,transform:"translateX("+distance+"px)"},
        {opacity:1,transform:"translateX(0)"}
      ],{duration:360,easing:"cubic-bezier(.16,.72,.22,1)",fill:"both"});
      if (focus||focusWasHidden) focusHeading(route);
      try{await animation.finished}catch{}
    } catch {
      if (token===generation){renderRoute(route);goTop();if(focus)focusHeading(route);}
    } finally {
      if(token===generation)resetAnimation();
    }
  }
  document.addEventListener("click",event=>{
    const a=event.target.closest?.("a[href^='#']");
    if (!a || event.defaultPrevented || event.button!==0 || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey ||
        a.hasAttribute("download") || (a.target && a.target!=="_self")) return;
    const hash=a.getAttribute("href");
    const route=hash.slice(1);
    // Do not intercept WhatsApp, external links, or admin actions.
    if (!routeSections.has(route)) return;
    event.preventDefault();
    if(location.hash!==hash){
      try{history.pushState(history.state,"",hash)}catch{location.hash=hash;}
    }
    switchPage(route,{force:true,focus:event.detail===0});
  });
  const onHistory=()=>switchPage(getRoute());
  window.addEventListener("popstate",onHistory);
  window.addEventListener("hashchange",onHistory);
  reduced?.addEventListener?.("change",()=>{if(reduced.matches)switchPage(requested,{animate:false,force:true})});
  // Deep links still work; the original content is never removed from the HTML.
  active=requested=getRoute();
  renderRoute(active);
  if(active!=="home"){
    goTop();
    requestAnimationFrame(()=>{if(generation===0)goTop()});
  }
})();
