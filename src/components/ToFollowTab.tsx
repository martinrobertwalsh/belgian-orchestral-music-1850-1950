import React,{useState} from 'react';
import {CardsCarousel,CarouselCard} from './CardsCarousel';
const GevaertPost=React.lazy(()=>import('./GevaertPost').then(module=>({default:module.GevaertPost})));
export const TO_FOLLOW_ARTICLES:CarouselCard[]=[
{id:'gevaert',name:'François-Auguste Gevaert',dates:'1828–1908',image:import.meta.env.BASE_URL+'assets/gevaert.webp',quote:'',notableWork:'Fantasia',category:'to-follow',tags:[]}
];
export function ToFollowTab(){const [selected,setSelected]=useState<string|null>(null);const back=()=>{setSelected(null);window.scrollTo({top:document.getElementById('site-hero')?.offsetHeight??0,behavior:'smooth'});};if(selected==='gevaert')return <GevaertPost onBack={back}/>;return <section className="w-full min-w-0"><CardsCarousel alphaIndexTitle="Sample Composers (A–Z)" cards={TO_FOLLOW_ARTICLES} centerControls showAlphaIndex onSelectCard={id=>{setSelected(id);window.scrollTo({top:document.getElementById('site-hero')?.offsetHeight??0,behavior:'smooth'});}}/></section>;}