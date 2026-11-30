'use client';
import {useEffect,useRef} from 'react';
import {particleBudget,type Season} from '../lib/scene';
type Particle={x:number;y:number;r:number;speed:number;phase:number;rotation:number;spin:number;depth:number};

/** A single bounded canvas, in CSS pixels. Hidden/offscreen gardens don't run an animation loop. */
export default function SeasonParticles({season,paused,dark}:{season:Season;paused:boolean;dark:boolean}){
 const ref=useRef<HTMLCanvasElement>(null);
 useEffect(()=>{
  const canvas=ref.current;if(!canvas)return;
  const ctx=canvas.getContext('2d');if(!ctx)return;
  let width=0,height=0,frame=0,last=0,time=0,visible=true,particles:Particle[]=[];
  const media=window.matchMedia('(prefers-reduced-motion: reduce)');
  const seed=()=>{particles=Array.from({length:particleBudget(width,paused||media.matches)},(_,i)=>({x:Math.random()*width,y:Math.random()*height,r:2+(i%3)*1.5,speed:10+Math.random()*17,phase:Math.random()*Math.PI*2,rotation:Math.random()*6.28,spin:(Math.random()-.5)*1.4,depth:.45+(i%3)*.28}));canvas.dataset.particleCount=String(particles.length)};
  const resize=()=>{const rect=canvas.getBoundingClientRect();width=rect.width;height=rect.height;const dpr=Math.min(window.devicePixelRatio||1,2);canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);seed()};
  const draw=(stamp:number)=>{
   frame=0;if(paused||media.matches||document.hidden||!visible)return;
   const dt=Math.min((stamp-(last||stamp))/1000,.05);last=stamp;time+=dt;
   ctx.clearRect(0,0,width,height);
   for(const p of particles){
    const summer=season==='summer';const gust=season==='autumn'?Math.sin(time*.24)*17:0;
    p.x+=(Math.sin(time*.6+p.phase)*7+gust+(summer?2:5))*dt*p.depth;
    p.y+=(summer?Math.sin(time*.7+p.phase)*5:p.speed*p.depth)*dt;p.rotation+=p.spin*dt;
    if(p.y>height+12){p.y=-12;p.x=Math.random()*width}if(p.y< -14)p.y=height+10;if(p.x>width+12)p.x=-10;if(p.x< -14)p.x=width+10;
    ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.rotation);
    if(summer){const pulse=.3+.7*(.5+.5*Math.sin(time*1.6+p.phase));ctx.globalAlpha=pulse*(dark?.9:.65);const glow=ctx.createRadialGradient(0,0,0,0,0,p.r*4);glow.addColorStop(0,'#fff7bc');glow.addColorStop(.3,'#f7e78b99');glow.addColorStop(1,'#f7e78b00');ctx.fillStyle=glow;ctx.beginPath();ctx.arc(0,0,p.r*4,0,Math.PI*2);ctx.fill()}
    else if(season==='winter'){ctx.globalAlpha=.4+.5*(.5+.5*Math.sin(time+p.phase));ctx.fillStyle='#fffefa';ctx.beginPath();ctx.arc(0,0,p.r*p.depth,0,Math.PI*2);ctx.fill();if(p.r>4){ctx.strokeStyle='#eef8ff';ctx.lineWidth=.7;ctx.beginPath();ctx.moveTo(-p.r-2,0);ctx.lineTo(p.r+2,0);ctx.moveTo(0,-p.r-2);ctx.lineTo(0,p.r+2);ctx.stroke()}}
    else{ctx.globalAlpha=.68;ctx.fillStyle=season==='spring'?['#f6b9c8','#ffe4e9','#e9a5bc'][Math.floor(p.phase)%3]:['#c67a38','#c75239','#e9b04e'][Math.floor(p.phase)%3];ctx.beginPath();ctx.ellipse(0,0,p.r*(season==='autumn'?1.7:1.2),p.r*.65,Math.sin(time+p.phase)*.6,0,Math.PI*2);ctx.fill();if(season==='autumn'){ctx.strokeStyle='#8d593d88';ctx.lineWidth=.6;ctx.beginPath();ctx.moveTo(-p.r,0);ctx.lineTo(p.r,0);ctx.stroke()}}
    ctx.restore();
   }
   frame=requestAnimationFrame(draw);
  };
  const start=()=>{cancelAnimationFrame(frame);frame=0;last=0;if(!paused&&!media.matches&&!document.hidden&&visible)frame=requestAnimationFrame(draw);else ctx.clearRect(0,0,width,height)};
  const motion=()=>{seed();start()};
  const observer=new ResizeObserver(()=>{resize();start()});observer.observe(canvas);
  const intersection=new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;start()});intersection.observe(canvas);
  document.addEventListener('visibilitychange',start);media.addEventListener('change',motion);resize();start();
  return()=>{cancelAnimationFrame(frame);observer.disconnect();intersection.disconnect();document.removeEventListener('visibilitychange',start);media.removeEventListener('change',motion);ctx.clearRect(0,0,width,height)};
 },[season,paused,dark]);
 return <canvas ref={ref} className="season-particles" aria-hidden="true" data-season={season}/>;
}
