import React, {useRef} from 'react';
import {X} from 'lucide-react';

export function CincinnatiOrchestraLink(){
 const dialog=useRef<HTMLDialogElement>(null);
 const image=import.meta.env.BASE_URL+'assets/cincinnati-orchestra.webp';
 return <><a href={image} aria-haspopup="dialog" className="text-amber-900 underline underline-offset-4 hover:text-amber-700" onClick={event=>{event.preventDefault();dialog.current?.showModal();}}>Cincinnati Symphony Orchestra</a><dialog ref={dialog} aria-labelledby="cincinnati-orchestra-title" className="m-auto w-[calc(100%-2rem)] max-w-5xl max-h-[90dvh] overflow-y-auto rounded-lg border border-[#bda77e] bg-[#FAF8F5] p-0 text-stone-900 shadow-2xl backdrop:bg-stone-950/75" onKeyDown={event=>{if(event.key==='Escape'){event.preventDefault();event.stopPropagation();dialog.current?.close();}}} onClick={event=>{if(event.target===event.currentTarget){const bounds=event.currentTarget.getBoundingClientRect();if(event.clientX<bounds.left||event.clientX>bounds.right||event.clientY<bounds.top||event.clientY>bounds.bottom)dialog.current?.close();}}}>
 <div className="flex items-center justify-between gap-4 border-b border-stone-200 px-4 py-3"><h3 id="cincinnati-orchestra-title" className="font-serif text-xl">Cincinnati Symphony Orchestra</h3><button autoFocus type="button" aria-label="Close Cincinnati Symphony Orchestra photograph" onClick={()=>dialog.current?.close()} className="cursor-pointer rounded p-2 hover:bg-stone-100"><X className="size-6"/></button></div>
 <figure className="m-0 p-3"><img src={image} alt="Historic photograph of the Cincinnati Symphony Orchestra on stage" className="mx-auto max-h-[72dvh] w-full object-contain"/><figcaption className="pt-3 text-left font-serif text-base leading-relaxed">Founded in 1895, the Cincinnati Symphony Orchestra (CSO) is the sixth-oldest symphony orchestra in the United States and the oldest in Ohio. Driven by a group of civic-minded women, it grew from Cincinnati’s 19th-century European choral traditions into an internationally recognized ensemble based at Music Hall.</figcaption></figure>
 </dialog></>;
}
