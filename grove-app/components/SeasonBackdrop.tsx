'use client';
import {useEffect,useRef,useState} from 'react';
import {assetConfig} from '../lib/assets';
import {seasonNames,type Season} from '../lib/scene';

/** All four registered images stay mounted so rapid previews can reverse a fade smoothly. */
export default function SeasonBackdrop({season}:{season:Season}){
 const images=useRef<Partial<Record<Season,HTMLImageElement>>>({});
 const [loaded,setLoaded]=useState<Partial<Record<Season,boolean>>>({}),[failed,setFailed]=useState<Partial<Record<Season,boolean>>>({});
 useEffect(()=>{const ready:Partial<Record<Season,boolean>>={};for(const s of seasonNames)if(images.current[s]?.complete&&images.current[s]!.naturalWidth>0)ready[s]=true;setLoaded(v=>({...v,...ready}))},[]);
 return <><div className="season-backdrops" aria-hidden="true">
  {seasonNames.map(s=><img ref={node=>{if(node)images.current[s]=node}} key={s} src={assetConfig.seasons[s]} alt="" draggable={false} decoding="async" loading="eager" className={'season-backdrop '+(season===s&&loaded[s]?'is-active':'')} data-season={s} onLoad={()=>setLoaded(v=>({...v,[s]:true}))} onError={()=>setFailed(v=>({...v,[s]:true}))}/>)}
 </div>{failed[season]&&<p className="season-image-notice" role="status">This season’s artwork couldn’t load. Your garden is still available. <button onClick={()=>window.location.reload()}>Reload</button></p>}</>;
}
