"use strict";
const worldButtons = [...document.querySelectorAll('.fa-world-toggle')];
function closeWorlds(except){worldButtons.forEach(b=>{if(b!==except){b.setAttribute('aria-expanded','false');document.getElementById(b.getAttribute('aria-controls')).hidden=true;}});}
worldButtons.forEach(b=>b.addEventListener('click',()=>{const open=b.getAttribute('aria-expanded')!=='true';closeWorlds();if(open){b.setAttribute('aria-expanded','true');document.getElementById(b.getAttribute('aria-controls')).hidden=false;}}));
document.addEventListener('click',e=>{if(!e.target.closest('.fa-navigation'))closeWorlds();});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){const b=worldButtons.find(b=>b.getAttribute('aria-expanded')==='true');if(b){closeWorlds();b.focus();e.stopImmediatePropagation();}}},true);
document.querySelector('.fa-menu-toggle')?.addEventListener('click',()=>closeWorlds());
matchMedia('(max-width:767px)').addEventListener('change',()=>closeWorlds());
