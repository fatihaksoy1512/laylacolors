const T={ar:{dir:'rtl',title:'تلوين ليلى',lang:'EN',done:'برافو! 🎉',cleared:'اتمسح',next:'EN'},
en:{dir:'ltr',title:"Layla's Colors",lang:'TR',done:'Great job! 🎉'},
tr:{dir:'ltr',title:'Layla Boyama',lang:'AR',done:'Harika! 🎉'}};
const ORDER=['ar','en','tr'];
const COLORS=['#ff3b5c','#ff7a1a','#ffd21a','#8be04a','#1fb85a','#19c7b5','#3ec1ff','#2a6bff','#7b4dff','#c24dff','#ff6fc3','#ff9fb5','#a0522d','#f5cfa0','#9aa0a6','#2b2b2b','#ffffff'];
let lang=localStorage.getItem('lc_lang')||'ar',cur=null,color=COLORS[10];
let save=JSON.parse(localStorage.getItem('lc_save')||'{}');
const $=s=>document.querySelector(s);
const persist=()=>localStorage.setItem('lc_save',JSON.stringify(save));
function svgFor(p,fills){let i=0;const body=p.svg.replace(/class=r/g,()=>{const c=fills&&fills[i];const s=`class=r data-i=${i}${c?` style="fill:${c}"`:''}`;i++;return s});return `<svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">${body}</svg>`}
function setLang(l){lang=l;localStorage.setItem('lc_lang',l);document.documentElement.lang=l;document.documentElement.dir=T[l].dir;$('#lang').textContent=T[l].lang;render()}
function render(){$('#title').textContent=cur?(cur.name[lang]):'🎨 '+T[lang].title;
 if(!cur){$('#gallery').hidden=false;$('#paint').hidden=true;$('#undo').hidden=$('#clear').hidden=true;$('#home').hidden=true;
  $('#gallery').innerHTML=PICS.map(p=>`<div class=card data-id=${p.id}>${svgFor(p,save[p.id])}<div>${p.name[lang]}</div></div>`).join('');}
 else{$('#gallery').hidden=true;$('#paint').hidden=false;$('#undo').hidden=$('#clear').hidden=false;$('#home').hidden=false;
  $('#stage').innerHTML=svgFor(cur,save[cur.id]);
  $('#pal').innerHTML=COLORS.map(c=>`<button class="sw${c===color?' on':''}" data-c="${c}" style="background:${c}" aria-label="${c}"></button>`).join('');}}
let hist=[];
function toast(t){const e=$('#toast');e.textContent=t;e.hidden=false;clearTimeout(toast.t);toast.t=setTimeout(()=>e.hidden=true,1400)}
$('#gallery').addEventListener('click',e=>{const c=e.target.closest('.card');if(!c)return;cur=PICS.find(p=>p.id===c.dataset.id);hist=[];render()});
$('#home').onclick=()=>{cur=null;render()};
$('#lang').onclick=()=>setLang(ORDER[(ORDER.indexOf(lang)+1)%3]);
$('#pal').addEventListener('click',e=>{const b=e.target.closest('.sw');if(!b)return;color=b.dataset.c;document.querySelectorAll('.sw').forEach(x=>x.classList.toggle('on',x===b))});
$('#stage').addEventListener('click',e=>{const r=e.target.closest('.r');if(!r)return;const i=+r.dataset.i,f=save[cur.id]=save[cur.id]||{};
 hist.push([i,f[i]||null]);f[i]=color;r.style.fill=color;r.classList.remove('pop');void r.getBBox;r.classList.add('pop');persist();
 if(navigator.vibrate)navigator.vibrate(15);
 if(document.querySelectorAll('#stage .r').length===Object.keys(f).length)toast(T[lang].done)});
$('#undo').onclick=()=>{const h=hist.pop();if(!h)return;const f=save[cur.id];if(h[1])f[h[0]]=h[1];else delete f[h[0]];persist();render()};
$('#clear').onclick=()=>{if(!confirm('🗑️ ?'))return;save[cur.id]={};hist=[];persist();render()};
if('serviceWorker' in navigator)addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
setLang(lang);
