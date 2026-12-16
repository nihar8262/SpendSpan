import React from 'react';
import {createRoot} from 'react-dom/client';
import {LiquidGlassLogo} from './components/liquid-glass-logo';

const layer=document.querySelector<HTMLElement>('#intro-layer');
const mount=document.querySelector<HTMLElement>('#intro-mount');
const shell=document.querySelector<HTMLElement>('#app-shell');
const target=document.querySelector<HTMLElement>('#header-logo');
const wordmark=document.querySelector<HTMLElement>('#header-wordmark');
const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if(layer&&mount&&shell&&target&&wordmark){
  if(reduce){layer.hidden=true;shell.classList.add('intro-complete');}
  else{
    target.style.visibility='hidden';
    wordmark.style.visibility='hidden';
    const root=createRoot(mount);
    root.render(<LiquidGlassLogo logo="/omni-logo.png" ending="logo" theme="light" logoColor="original" background="#000000" style={{height:480}} aria-label="SendSpan logo" />);
    layer.hidden=false;
    layer.classList.add('playing');
    window.setTimeout(async()=>{
      shell.classList.add('intro-emerging');
      const from=mount.getBoundingClientRect();
      const to=target.getBoundingClientRect();
      const dx=to.left-from.left;
      const dy=to.top-from.top;
      const scale=to.width/from.width;
      try{await mount.animate([{transform:'translate(0, 0) scale(1)'},{transform:`translate(${dx}px, ${dy}px) scale(${scale})`}],{duration:650,easing:'cubic-bezier(.22,.7,.22,1)',fill:'forwards'}).finished;}catch{}
      shell.classList.add('intro-complete');
      wordmark.classList.add('type-in');
      target.style.visibility='';
      wordmark.style.visibility='';
      layer.hidden=true;
      root.unmount();
    },1800);
  }
}
