// set all animations to time t (ms)
window.seek=t=>{document.getAnimations().forEach(a=>{a.pause();a.currentTime=t})}
