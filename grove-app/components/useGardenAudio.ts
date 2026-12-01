'use client';
import {useEffect,useRef,useState} from 'react';
import {type Season} from '../lib/scene';
/** Locally composed soundscapes. No third-party media requests, autoplay or recordings. */
export function useGardenAudio(season:Season,dark:boolean,volume=1){
 const [playing,setPlaying]=useState(false),[error,setError]=useState('');
 const context=useRef<AudioContext|null>(null),retired=useRef<Set<ReturnType<typeof setTimeout>>>(new Set());
 const stop=()=>{const c=context.current;context.current=null;if(c)void c.close();setPlaying(false)};
 useEffect(()=>{const hide=()=>{if(document.hidden)stop()};document.addEventListener('visibilitychange',hide);const timers=retired.current;return()=>{document.removeEventListener('visibilitychange',hide);if(context.current)void context.current.close();timers.forEach(clearTimeout)}},[]);
 useEffect(()=>{
  const audio=context.current;if(!playing||!audio)return;
  const bus=audio.createGain(),now=audio.currentTime;bus.gain.setValueAtTime(0,now);bus.gain.linearRampToValueAtTime(volume,now+3);bus.connect(audio.destination);
  const buffer=audio.createBuffer(1,audio.sampleRate*5,audio.sampleRate),samples=buffer.getChannelData(0);
  // Smooth noise avoids the hiss of unfiltered white noise.
  let previous=0;for(let i=0;i<samples.length;i++){previous=(previous+.025*(Math.random()*2-1))/1.025;samples[i]=previous*9}
  const noise=audio.createBufferSource();noise.buffer=buffer;noise.loop=true;
  const filter=audio.createBiquadFilter();filter.type='lowpass';filter.frequency.value=season==='winter'?220:season==='autumn'?850:450;
  const gain=audio.createGain();gain.gain.value=season==='winter'?.035:season==='autumn'?.1:.055;
  const breeze=audio.createOscillator(),depth=audio.createGain();breeze.frequency.value=season==='autumn'?.17:.07;depth.gain.value=season==='winter'?.009:.022;
  breeze.connect(depth).connect(gain.gain);noise.connect(filter).connect(gain).connect(bus);noise.start();breeze.start();
  const tones=new Set<OscillatorNode>();
  function chirp(){if(audio!.state!=='running')return;const bird=season==='spring'&&!dark;const cricket=season==='summer'||(season==='spring'&&dark);if(!bird&&!cricket)return;
   const t=audio!.currentTime;for(let i=0;i<(bird?2:3);i++){const osc=audio!.createOscillator(),amp=audio!.createGain();tones.add(osc);const start=t+i*(bird?.22:.12);osc.frequency.setValueAtTime(bird?1550:2900,start);osc.frequency.exponentialRampToValueAtTime(bird?2400:3200,start+.09);amp.gain.setValueAtTime(.0001,start);amp.gain.exponentialRampToValueAtTime(bird?.018:.008,start+.025);amp.gain.exponentialRampToValueAtTime(.0001,start+.15);osc.connect(amp).connect(bus);osc.start(start);osc.stop(start+.18);osc.onended=()=>{tones.delete(osc);osc.disconnect();amp.disconnect()}}
  }
  chirp();const interval=setInterval(chirp,season==='summer'?4200:6500);
  return()=>{clearInterval(interval);if(audio.state==='closed')return;const t=audio.currentTime;bus.gain.cancelScheduledValues(t);bus.gain.setValueAtTime(bus.gain.value,t);bus.gain.linearRampToValueAtTime(0,t+3);const timer=setTimeout(()=>{retired.current.delete(timer);try{noise.stop();breeze.stop();tones.forEach(o=>o.stop())}catch{}noise.disconnect();breeze.disconnect();filter.disconnect();gain.disconnect();depth.disconnect();bus.disconnect()},3100);retired.current.add(timer)};
 },[playing,season,dark,volume]);
 async function toggle(){if(context.current){stop();return}setError('');try{const audio=new AudioContext();context.current=audio;await audio.resume();if(context.current===audio){audio.onstatechange=()=>{if(audio.state==='suspended'&&context.current===audio)stop()};setPlaying(true)}}catch{stop();setError('Sound could not start. Try again with your device volume enabled.')}}
 function sound(kind:'purr'|'bird'|'chime'|'creak'){
  const audio=context.current;if(!audio||audio.state!=='running')return;
  const base=kind==='purr'?78:kind==='bird'?1500:kind==='creak'?190:660,osc=audio.createOscillator(),gain=audio.createGain(),t=audio.currentTime,duration=kind==='purr'?1.1:.55;osc.type=kind==='creak'?'triangle':'sine';osc.frequency.setValueAtTime(base,t);osc.frequency.exponentialRampToValueAtTime(kind==='bird'?2300:base*.78,t+duration*.7);gain.gain.setValueAtTime(0,t);gain.gain.linearRampToValueAtTime(kind==='purr'?.045:.025,t+.05);gain.gain.exponentialRampToValueAtTime(.0001,t+duration);osc.connect(gain).connect(audio.destination);osc.start(t);osc.stop(t+duration+.05);osc.onended=()=>{osc.disconnect();gain.disconnect()};
 }
 return {playing,toggle,error,sound};
}

