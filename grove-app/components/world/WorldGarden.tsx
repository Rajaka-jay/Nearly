'use client';
import {useEffect,useState,type CSSProperties} from 'react';
import {assetConfig} from '../../lib/assets';
import {shop,stageNames,type World,type Prop} from '../../lib/world';
import type {Season} from '../../lib/scene';
import GardenDecoration from '../GardenDecoration';
import SeasonParticles from '../SeasonParticles';

/** Keep the existing server coordinates; project them onto the illustrated clearing. */
export function decorationPosition(prop:Prop){
 return {left:50+Number(prop.x)*4,top:57+Number(prop.z)*3,rotate:Number(prop.rotation)};
}

/** Start new pieces in separate places instead of stacking every item on the tree. */
export function nextDecorationSpot(props:Prop[]){
 const slots=[[-5,3],[5,3],[-4,6],[4,6],[-6,-1],[6,-1],[-2,6],[2,6],[-5,-4],[5,-4],[-6,6],[6,6]];
 const open=slots.find(([x,z])=>!props.some(p=>Math.hypot(Number(p.x)-x,Number(p.z)-z)<1.5));
 return open?{x:open[0],z:open[1]}:null;
}

type Props={world:World;season:Season;phase:string;dark:boolean;weather:string;paused:boolean;onTree:()=>void};
export default function WorldGarden({world,season,phase,dark,weather,paused,onTree}:Props){
 const [loaded,setLoaded]=useState(''),[failed,setFailed]=useState(false);
 const artwork=assetConfig.seasons[season],stage=Math.max(1,Math.min(6,world.stage));
 const tree=assetConfig.trees[Math.min(4,stage-1)];
 useEffect(()=>setFailed(false),[artwork]);
 return <figure className="world-postcard">
  <div className={'world-garden phase-'+phase+(paused?' is-paused':'')} aria-busy={loaded!==artwork&&!failed}>
   <img className="world-garden-background" src={artwork} alt={'A quiet '+season+' garden with a cottage and an open clearing.'} decoding="async" draggable={false} onLoad={()=>setLoaded(artwork)} onError={()=>setFailed(true)}/>
   <div className="world-garden-shade" aria-hidden="true"/>
   <div className="world-tree-shadow" aria-hidden="true"/>
   <button className={'world-illustrated-tree tree-stage-'+stage} style={{'--tree-size':[.5,.63,.78,.88,.96,1][stage-1]} as CSSProperties} onClick={onTree} aria-label={'Open our relationship tree: '+stageNames[stage-1]}>
    <img src={tree.src} alt="" draggable={false} decoding="async" onError={()=>setFailed(true)}/>
   </button>
   <div className="world-garden-decorations" aria-hidden="true">
    {world.props.map(prop=>{const pos=decorationPosition(prop);return <div key={prop.id} className="world-garden-prop" title={shop[prop.type as keyof typeof shop]?.name} style={{left:pos.left+'%',top:pos.top+'%',transform:`translate(-50%,-75%) rotate(${pos.rotate}deg)`}}><GardenDecoration type={prop.type}/></div>})}
   </div>
   <SeasonParticles season={weather==='snow'?'winter':season} paused={paused||weather==='rain'} dark={dark}/>
   {weather==='rain'&&!paused&&<div className="world-soft-rain" aria-hidden="true">{Array.from({length:14},(_,i)=><i key={i} style={{left:(i*7.3)+'%',animationDelay:-(i*.31)+'s'}}/>)}</div>}
  </div>
  <figcaption><span className="world-season-label">{season} garden</span><span>{dark?'A little light, just for us.':'Rooted in the little things.'}</span></figcaption>
  {failed&&<p className="world-art-error" role="status">Some garden artwork couldn’t load. Your saved garden is safe. <button onClick={()=>window.location.reload()}>Reload artwork</button></p>}
 </figure>;
}
