'use client';
import {useEffect} from 'react';

// Unit-mass damped spring: stiffness 320, damping 22.
export function SpringMotion(){
  useEffect(()=>{
    const media=matchMedia('(prefers-reduced-motion: reduce)');
    const running=new Map<HTMLElement,Animation>();
    const move=(event:PointerEvent,enter:boolean)=>{
      if(media.matches||event.pointerType==='touch')return;
      const target=(event.target as Element).closest<HTMLElement>('.expand-demo,.milestone-tabs button,.delivery-tabs button');
      if(!target||target.contains(event.relatedTarget as Node))return;
      const start=parseFloat(getComputedStyle(target).translate.split(' ')[1])||0;
      running.get(target)?.cancel();
      const end=enter?-3:0;
      let position=start,velocity=0;
      const frames:Keyframe[]=[];
      for(let i=0;i<72;i++){
        velocity+=(-320*(position-end)-22*velocity)/120;
        position+=velocity/120;
        frames.push({translate:`0 ${position}px`});
      }
      frames.push({translate:`0 ${end}px`});
      const animation=target.animate(frames,{duration:600,fill:'forwards'});
      running.set(target,animation);
    };
    const over=(e:PointerEvent)=>move(e,true),out=(e:PointerEvent)=>move(e,false);
    document.addEventListener('pointerover',over);document.addEventListener('pointerout',out);
    return()=>{document.removeEventListener('pointerover',over);document.removeEventListener('pointerout',out);running.forEach(a=>a.cancel())};
  },[]);
  return null;
}
