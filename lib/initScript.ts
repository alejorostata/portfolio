// Runs before the first paint, so a saved or system dark theme never flashes light
export const INIT_SCRIPT = `(function(){var h=document.documentElement;try{var t=localStorage.getItem('portfolio-theme');if(t==='dark'||(t!=='light'&&matchMedia('(prefers-color-scheme: dark)').matches)){h.classList.add('dark');h.classList.remove('light')}}catch(e){}})()`;
