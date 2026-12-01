/**
 * Runs in <head> before first paint (see app/layout.tsx) so a saved light theme never flashes dark.
 * Dark is the default when nothing is saved.
 */
export const THEME_SCRIPT = `(function(){try{var t=localStorage.getItem("theme");if(t!=="light"&&t!=="dark")t="dark";document.documentElement.classList.toggle("dark",t==="dark")}catch(e){document.documentElement.classList.add("dark")}})()`;
