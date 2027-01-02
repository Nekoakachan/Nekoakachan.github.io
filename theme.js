// Nền trắng là mặc định, người xem bấm nút để sang nền đen. Nạp trong <head> để không chớp màu.
(()=>{const H=document.documentElement,K='neko-nen',C={light:'#ffffff',dark:'#1a2538'};
const meta=document.createElement('meta');meta.name='theme-color';document.head.append(meta);
const SUN='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.600 5.600l1.400 1.400M17 17l1.400 1.400M5.600 18.400l1.400-1.400M17 7l1.400-1.400"/></svg>',MOON='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.500A8.500 8.500 0 0 1 9.500 4a8.500 8.500 0 1 0 10.500 10.500z"/></svg>';
const isDark=()=>H.classList.contains('dark');
function paint(){const d=isDark(),t=d?'Đổi sang nền trắng':'Đổi sang nền đen';meta.content=H.classList.contains('music')?d?'#5a0f30':'#6b1238':document.querySelector('header .nav')?d?'#1b3b69':'#cfe6ff':d?C.dark:C.light;document.querySelectorAll('[data-theme-btn]').forEach(b=>{if(b.dataset.themeBtn==='chu')b.textContent=d?'Nền trắng':'Nền đen';else b.innerHTML=d?SUN:MOON;b.setAttribute('aria-label',t);b.title=t})}
function set(d){H.classList.toggle('dark',d);paint()}
let saved=null;try{saved=localStorage.getItem(K)}catch(e){}
set(saved==='den');
document.addEventListener('DOMContentLoaded',paint);document.addEventListener('doi-khu',paint);
document.addEventListener('click',e=>{if(!e.target.closest('[data-theme-btn]'))return;const d=!isDark();set(d);try{localStorage.setItem(K,d?'den':'trang')}catch(x){}});
addEventListener('storage',e=>{if(e.key===K)set(e.newValue==='den')});
// Lưu sẵn trang để mất mạng vẫn mở được khi cài thành app.
if('serviceWorker' in navigator)addEventListener('load',()=>navigator.serviceWorker.register('/sw.js',{updateViaCache:'none'}).catch(()=>{}));
})();
