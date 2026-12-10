import React,{useState} from 'react';
import {CardsCarousel,CarouselCard} from './CardsCarousel';
const EduardLassenPost=React.lazy(()=>import('./EduardLassenPost').then(module=>({default:module.EduardLassenPost})));
export const ARCHIVE_ARTICLES:CarouselCard[]=[{id:'eduard-lassen',name:'Eduard Lassen',dates:'1830–1904',image:import.meta.env.BASE_URL+'assets/aistudio/eduard-lassen.webp',quote:'',notableWork:'Symphony in D (published 1868)',category:'archive',tags:[]}];
export function ArchiveTab(){const [selected,setSelected]=useState<string|null>(null);if(selected==='eduard-lassen')return <EduardLassenPost/>;return <section className="w-full min-w-0"><CardsCarousel cards={ARCHIVE_ARTICLES} centerControls showAlphaIndex onSelectCard={id=>{setSelected(id);window.scrollTo({top:document.getElementById('site-hero')?.offsetHeight??0,behavior:'smooth'});}}/></section>}
