'use client';
import {useEffect,useRef,useState} from 'react';
import {AnimatePresence,motion,useReducedMotion} from 'framer-motion';
import {Home,Mail,Images,Gamepad2,Sprout,Settings2,Heart,Sun,Moon,Volume2,VolumeX,Pause,Play,X,CalendarDays,Stars,Armchair,UserRound,RefreshCw,Flower2,LoaderCircle,Gem,BookOpen} from 'lucide-react';
import {z} from 'zod';
import {places,shop,stageNames,thresholds,worldLight,type World,type Prop} from '../../lib/world';
import {assetConfig} from '../../lib/assets';
import {supabase} from '../../lib/supabase';
import {useWorld} from './useWorld';
import {useGardenAudio} from '../useGardenAudio';
import WorldGarden,{nextDecorationSpot} from './WorldGarden';
import './world.css';

const icons={cottage:Home,tree:Sprout,memories:Images,picnic:CalendarDays,games:Gamepad2,mailbox:Mail,stars:Stars,cinema:Play};
const titles={cottage:'Our space',tree:'Our tree',memories:'Memories',picnic:'Date night',games:'Play together',mailbox:'Messages',stars:'Wishes & questions',cinema:'Watch & listen'};
const panelTitles:Record<string,string>={settings:'Garden settings',avatar:'Your profile & presence',decorate:'Make it ours',moments:'A moment for us',tree:'Rooted in the little things',cottage:'Our cottage',memories:'Seasons of us',picnic:'A date, just for us',games:'A little friendly play',mailbox:'A little hello',stars:'Under the same sky',cinema:'The best seat is together'};
export function go(route:string){
 if(window.parent!==window)window.parent.postMessage({type:'nearly:world:navigate',route},location.origin);
 else location.href='/Nearly/#'+route;
}
export default function WorldPage(){return <WorldExperience {...useWorld()}/>}
type API=ReturnType<typeof useWorld>;
type Act=API['act'];

export function PartnerPortrait({avatar}:{avatar:Pick<World['avatars'][number],'skin'|'hair'|'outfit'>}){
 return <svg viewBox="0 0 48 48" className="world-portrait" aria-hidden="true"><circle cx="24" cy="24" r="24" fill="#eee5f1"/><path d="M8 48v-5c0-15 32-15 32 0v5" fill={avatar.outfit}/><ellipse cx="24" cy="22" rx="11" ry="13" fill={avatar.skin}/><path d="M13 23C8 3 39 2 36 24l-5-12c-3 6-11 3-16 9v6Z" fill={avatar.hair}/><circle cx="20" cy="24" r="1" fill="#59454a"/><circle cx="28" cy="24" r="1" fill="#59454a"/><path d="M21 29q3 3 6 0" fill="none" stroke="#a57372" strokeWidth="1.3" strokeLinecap="round"/></svg>;
}

export function WorldExperience({world,error,loading,busy,live,setLive,act,refresh}:API){
 const [paused,setPaused]=useState(false),[hidden,setHidden]=useState(false),[panel,setPanel]=useState<string|null>(null),[clock,setClock]=useState<Date|null>(null),[volume,setVolume]=useState(.5);
 const reduced=useReducedMotion(),close=useRef<HTMLButtonElement>(null),sheet=useRef<HTMLElement>(null),lastFocus=useRef<HTMLElement|null>(null);
 useEffect(()=>{
  const requested=new URLSearchParams(location.search).get('panel');
  if(requested&&['picnic','stars','moments'].includes(requested))setPanel(requested);
  setClock(new Date());
  try{setPaused(localStorage.getItem('nearly-grove-motion')==='paused')}catch{}
  const interval=setInterval(()=>setClock(new Date()),60000);
  const visibility=()=>setHidden(document.hidden);visibility();
  document.addEventListener('visibilitychange',visibility);
  return()=>{clearInterval(interval);document.removeEventListener('visibilitychange',visibility)};
 },[]);
 const light=worldLight(world?.environment||{season:'auto',time:'auto',weather:'auto'},clock||new Date('2026-01-01T12:00:00Z'),world?.zone||'UTC');
 const calm=!!reduced||paused||hidden,audio=useGardenAudio(light.season,light.dark,volume);
 useEffect(()=>{
  if(!panel)return;
  const previous=document.activeElement as HTMLElement;lastFocus.current=previous;
  close.current?.focus();
  const trap=(e:KeyboardEvent)=>{
   if(e.key==='Escape'){e.preventDefault();setPanel(null);return}
   if(e.key!=='Tab'||!sheet.current)return;
   const items=[...sheet.current.querySelectorAll<HTMLElement>('button:not(:disabled),input:not(:disabled),select:not(:disabled),textarea:not(:disabled),a[href]')];
   if(!items.length)return;
   const first=items[0],last=items[items.length-1];
   if(e.shiftKey&&(document.activeElement===first||!sheet.current.contains(document.activeElement))){e.preventDefault();last.focus()}
   else if(!e.shiftKey&&(document.activeElement===last||!sheet.current.contains(document.activeElement))){e.preventDefault();first.focus()}
  };
  document.addEventListener('keydown',trap);
  const overflow=document.body.style.overflow;document.body.style.overflow='hidden';
  return()=>{document.removeEventListener('keydown',trap);document.body.style.overflow=overflow;previous?.isConnected&&previous.focus()};
 },[panel]);
 useEffect(()=>{if(window.parent!==window)window.parent.postMessage({type:'nearly:world:panel',open:!!panel},location.origin)},[panel]);
 useEffect(()=>{if(!live)return;const timer=setTimeout(()=>setLive(''),5000);return()=>clearTimeout(timer)},[live,setLive]);
 function pause(value:boolean){setPaused(value);try{localStorage.setItem('nearly-grove-motion',value?'paused':'playing')}catch{}}
 if(loading&&!world)return <main className="world-page world-loading" role="status"><LoaderCircle/><h1>Opening our world</h1><p>Making a little room for the two of you.</p></main>;
 if(!world)return <main className="world-page world-empty"><Sprout/><h1>Your little world is waiting.</h1><p role="alert">{error||'Sign in and join your partner’s space to begin.'}</p><button className="world-primary" onClick={()=>go('home')}>Account & pairing</button><button onClick={()=>void refresh()}>Try again</button></main>;
 const stage=Math.max(1,Math.min(6,world.stage)),complete=stage===stageNames.length,next=thresholds[stage];
 const percent=complete?100:Math.max(0,Math.min(100,Math.round((world.growth_points-thresholds[stage-1])/(next-thresholds[stage-1])*100)));
 const selected=places.find(p=>p.id===panel),me=world.avatars.find(a=>a.user_id===world.user_id);
 const phaseText=light.phase==='golden'?'Our golden hour':light.dark?'Under the same sky':light.phase==='sunrise'?'A soft new morning':'A little sunlight for us';
 return <main className={'world-page world-season-'+light.season}>
  <div className="world-content">
   <header className="world-top">
    <div className="world-title"><p className="world-eyebrow">A little world for two</p><h1>Our little world</h1><button className="world-couple" onClick={()=>setPanel('avatar')} aria-label="Your profiles and presence"><span className="world-portraits">{world.avatars.slice(0,2).map(a=><PartnerPortrait key={a.user_id} avatar={a}/>)}</span><span>{world.names.join(' & ')}</span></button></div>
    <div className="world-tools"><button aria-label={audio.playing?'Mute garden sounds':'Enable garden sounds'} aria-pressed={audio.playing} onClick={()=>void audio.toggle()}>{audio.playing?<Volume2/>:<VolumeX/>}</button><button aria-label="World settings" onClick={()=>setPanel('settings')}><Settings2/></button></div>
   </header>
   {error&&<div className="world-error" role="alert"><p>{error}</p><button onClick={()=>void refresh()}><RefreshCw/>Retry</button></div>}
   {audio.error&&<p className="world-error" role="status">{audio.error}</p>}
   <div className="world-main-grid">
    <section className="world-garden-section" aria-label="Your shared illustrated garden">
     <WorldGarden world={world} {...light} paused={calm} onTree={()=>setPanel('tree')}/>
    </section>
    <aside className="world-care" aria-label="Our tree and little rituals">
     <p className="world-eyebrow">Growing together</p>
     <button className="world-tree-summary" onClick={()=>setPanel('tree')}><span className="world-summary-icon"><Sprout/></span><span><strong>{stageNames[stage-1]}</strong><small>{world.growth_points.toLocaleString()} shared growth points</small></span></button>
     <div className="world-growth" role="progressbar" aria-label="Growth to next tree milestone" aria-valuenow={percent} aria-valuemin={0} aria-valuemax={100}><span style={{width:percent+'%'}}/></div>
     <p className="world-progress-copy">{complete?'Your little moments keep this tree growing.':`${Math.max(0,next-world.growth_points).toLocaleString()} points to our next chapter`}</p>
     <div className="world-care-actions"><button className="world-primary" aria-label="Today’s check-in" onClick={()=>setPanel('moments')}><Heart/>Check in</button><button className="world-secondary" aria-label="Decorate our garden" onClick={()=>setPanel('decorate')}><Armchair/>Decorate</button></div>
     <div className="world-care-footer"><span><Gem/>{world.love_crystals.toLocaleString()} Love Crystals</span><button onClick={()=>setPanel('moments')} aria-label="Open our relationship journal"><BookOpen/>Journal</button></div>
     <p className="world-privacy-note">{me?.presence?'Presence is shared by your choice.':'A private space. Presence sharing is optional.'}</p>
    </aside>
   </div>
   <section className="world-explore" aria-labelledby="world-explore-title">
    <div className="world-section-heading"><h2 id="world-explore-title">A little time for us</h2><span>{light.dark?<Moon/>:<Sun/>}{phaseText}</span></div>
    <nav className="world-places" aria-label="World places">{places.map(p=>{const Icon=icons[p.id];return <button key={p.id} onClick={()=>setPanel(p.id)}><span className={'world-place-icon place-'+p.id}><Icon/></span><span><strong>{titles[p.id]}</strong><small>{p.hint}</small></span></button>})}</nav>
   </section>
  </div>
  <AnimatePresence>{panel&&<motion.div className="world-sheet-backdrop" initial={calm?false:{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={()=>setPanel(null)}><motion.section ref={sheet} className="world-sheet" role="dialog" aria-modal="true" aria-labelledby="world-sheet-title" initial={calm?false:{y:16,opacity:0}} animate={{y:0,opacity:1}} exit={{y:calm?0:16,opacity:0}} transition={{duration:.18}} onClick={e=>e.stopPropagation()}>
   <div className="world-sheet-heading"><h2 id="world-sheet-title">{panelTitles[panel]||'Our world'}</h2><button ref={close} aria-label="Close panel" onClick={()=>setPanel(null)}><X/></button></div>
   {busy&&<p className="world-inline-status" role="status"><LoaderCircle/>Saving to your shared world…</p>}
   {error&&<p className="world-inline-error" role="alert">{error}</p>}
   {panel==='settings'?<Settings world={world} volume={volume} setVolume={setVolume} sound={audio.playing} paused={paused} pause={pause} reduced={!!reduced} busy={busy} act={act} openProfile={()=>setPanel('avatar')}/>:panel==='avatar'?<AvatarEditor world={world} busy={busy} act={act}/>:panel==='decorate'?<DecorationEditor world={world} busy={busy} act={act}/>:panel==='moments'||panel==='stars'?<Moments world={world} act={act} busy={busy} wishes={panel==='stars'}/>:panel==='picnic'?<Dates world={world} act={act} busy={busy}/>:panel==='memories'?<Memories world={world}/>:panel==='tree'?<><div className="world-tree-preview"><img src={assetConfig.trees[Math.min(4,stage-1)].src} alt=""/><div><h3>{stageNames[stage-1]}</h3><p>{world.growth_points.toLocaleString()} points of care</p><p>{complete?'Growing with every little moment.':`${Math.max(0,next-world.growth_points)} to the next milestone`}</p></div></div><p>Your seasons change. Your shared growth stays. Daily check-ins, memories and shared questions help this tree grow.</p><button className="world-primary" onClick={()=>go('grove')}>Open tree rituals & memory seeds</button><button className="world-secondary" onClick={()=>setPanel('moments')}>Share today’s check-in</button></>:<><p className="world-sheet-lede">{selected?.hint}</p><div className={'world-room-art room-'+panel} style={{backgroundImage:`url(/Nearly/assets/activities/${({cottage:'focus',games:'chess',mailbox:'letter',cinema:'watch'} as Record<string,string>)[panel]||'questions'}.webp)`}}/><button className="world-primary" onClick={()=>go(selected?.route||'space')}>{({cottage:'Open our shared space',games:'Enter the game lounge',mailbox:'Open messages & letters',cinema:'Watch or listen together'} as Record<string,string>)[panel]||'Open'}</button>{panel==='cottage'&&<><button className="world-secondary" onClick={()=>setPanel('decorate')}>Arrange our garden</button><button className="world-secondary" onClick={()=>setPanel('moments')}>Our journal & shared goals</button></>}{panel==='cinema'&&<p className="world-note">YouTube and supported media can sync. Spotify embeds play independently; subscriptions and DRM restrictions still apply.</p>}</>}
  </motion.section></motion.div>}</AnimatePresence>
  {live&&<div className="world-toast" role="status"><Heart/>{live}<button aria-label="Dismiss update" onClick={()=>setLive('')}><X/></button></div>}
 </main>;
}

function Settings({world,volume,setVolume,sound,paused,pause,reduced,busy,act,openProfile}:{world:World;volume:number;setVolume:(v:number)=>void;sound:boolean;paused:boolean;pause:(v:boolean)=>void;reduced:boolean;busy:boolean;act:Act;openProfile:()=>void}){
 const [env,setEnv]=useState(world.environment);
 return <><p>Your illustrated garden follows the shared clock in {world.zone}. Seasons, daylight and weather are shared with your partner.</p>{(['season','time','weather'] as const).map(key=><label key={key}>{key==='time'?'Time of day':key[0].toUpperCase()+key.slice(1)}<select value={env[key]} onChange={e=>setEnv(v=>({...v,[key]:e.target.value}))}>{(key==='season'?['auto','spring','summer','autumn','winter']:key==='time'?['auto','sunrise','day','golden','night']:['auto','clear','rain','snow']).map(v=><option key={v} value={v}>{v==='auto'?'Automatic':v==='golden'?'Sunset':v[0].toUpperCase()+v.slice(1)}</option>)}</select></label>)}<button className="world-primary" disabled={busy} onClick={()=>void act('environment',{environment:env})}>Save our environment</button><div className="world-settings-section"><h3>Your comfort</h3><label className="world-checkbox"><input type="checkbox" checked={paused} onChange={e=>pause(e.target.checked)}/>Pause petals and ambient motion</label>{reduced&&<p className="world-note">Your device’s reduced-motion preference is also respected.</p>}<label>Ambient volume {Math.round(volume*100)}%<input type="range" min="0" max="1" step=".05" value={volume} onChange={e=>setVolume(Number(e.target.value))}/></label><p className="world-note">{sound?'Sound is on.':'Use the sound button to start audio.'} Sound and motion controls stay personal.</p><button className="world-secondary" onClick={openProfile}><UserRound/>Your profile & presence</button></div></>;
}
function AvatarEditor({world,busy,act}:{world:World;busy:boolean;act:Act}){
 const me=world.avatars.find(a=>a.user_id===world.user_id)!;
 const [draft,setDraft]=useState({skin:me?.skin||'#dfb592',outfit:me?.outfit||'#9982b5',hair:me?.hair||'#5e4035',presence:me?.presence||false});
 return <><p>A small portrait for your shared space. Presence sharing is optional and starts off.</p><div className="world-profile-preview"><PartnerPortrait avatar={draft}/><span>{me?.name||'You'}<small>{me?.online===null?'Presence is private':me?.online?'Here now':'Away'}</small></span></div><div className="world-avatar-colours">{(['skin','outfit','hair'] as const).map(k=><label key={k}>{k[0].toUpperCase()+k.slice(1)}<input type="color" value={draft[k]} onChange={e=>setDraft(v=>({...v,[k]:e.target.value}))}/></label>)}</div><label className="world-checkbox"><input type="checkbox" checked={draft.presence} onChange={e=>setDraft(v=>({...v,presence:e.target.checked}))}/>Let my partner see when I’m here</label><button className="world-primary" disabled={busy} onClick={()=>void act('avatar',draft)}>Save my profile</button><h3>Our presence</h3>{world.avatars.map(a=><div key={a.user_id} className="world-presence-row"><PartnerPortrait avatar={a}/><span>{a.name}<small>{a.online===null?'Presence is private':a.online?'Here now':'Away'}</small></span></div>)}<p className="world-note">This does not use your device’s location.</p></>;
}
function DecorationEditor({world,busy,act}:{world:World;busy:boolean;act:Act}){const [selected,setSelected]=useState<Prop|null>(null);const spot=nextDecorationSpot(world.props);return <><p>{world.love_crystals} Love Crystals. Your collection stays through every season. Starter pieces are already yours.</p><div className="world-shop">{Object.entries(shop).map(([kind,item])=>{const used=world.props.filter(p=>p.type===kind).length,owned=world.owned[kind]||0;return <article key={kind}><Flower2/><div><h3>{item.name}</h3><p>{owned-used} available, {owned} collected</p></div><button disabled={busy||owned<=used||!spot} onClick={()=>{if(spot)void act('place',{kind,...spot,rotation:0})}}>Place</button><button disabled={busy||world.love_crystals<item.price||owned>=12} onClick={()=>void act('purchase',{kind})}>Buy {item.price}</button></article>})}</div><h3>Placed in our garden</h3>{!spot&&<p>Move or return an existing piece to make room for another.</p>}{world.props.length===0?<p>No extra decorations yet. Place a piece from your collection above.</p>:world.props.map(p=><button key={p.id} className="world-prop-row" onClick={()=>setSelected({...p,x:Number(p.x),z:Number(p.z),rotation:Number(p.rotation)})}>{shop[p.type as keyof typeof shop]?.name||p.type}<span>Edit placement</span></button>)}{selected&&<form onSubmit={async e=>{e.preventDefault();if(await act('move',selected))setSelected(null)}}><h3>Move {shop[selected.type as keyof typeof shop]?.name}</h3>{(['x','z','rotation'] as const).map(k=><label key={k}>{k==='x'?'Across the clearing':k==='z'?'Along the clearing':'Rotation'}: {selected[k]}<input type="range" min={k==='rotation'?0:-7} max={k==='rotation'?360:7} step={k==='rotation'?15:.25} value={selected[k]} onChange={e=>setSelected(v=>v?{...v,[k]:Number(e.target.value)}:v)}/></label>)}<button type="submit" className="world-primary" disabled={busy}>Save placement</button><button type="button" disabled={busy} onClick={async()=>{if(await act('remove',{id:selected.id}))setSelected(null)}}>Return to collection</button></form>}</>}
const noteSchema=z.object({body:z.string().trim().min(1,'Write a little something first.').max(2000),title:z.string().max(120)});
function Moments({world,act,busy,wishes=false}:{world:World;act:Act;busy:boolean;wishes?:boolean}){const [kind,setKind]=useState(wishes?'wish':'mood'),[validation,setValidation]=useState('');const day=world.now.slice(0,10),done=world.moments.some(m=>m.user_id===world.user_id&&m.kind===kind&&m.created_at.slice(0,10)===day)&&['mood','question'].includes(kind);return <><p>{world.prompt}</p><form onSubmit={async e=>{e.preventDefault();const f=new FormData(e.currentTarget),parsed=noteSchema.safeParse({title:'',body:f.get('body')});if(!parsed.success){setValidation(parsed.error.issues[0].message);return}setValidation('');const form=e.currentTarget;if(await act('moment',{...parsed.data,kind}))form.reset()}}><label>A little moment<select value={kind} onChange={e=>setKind(e.target.value)}>{[['mood','Daily check-in'],['question','Today’s shared question'],['gratitude','Gratitude'],['wish','A shared wish'],['journal','A journal note'],['bucket','Our bucket list']].map(([v,t])=><option key={v} value={v}>{t}</option>)}</select></label><label>{kind==='mood'?'How are you feeling?':kind==='question'?world.prompt:'What would you like to leave here?'}<textarea name="body" required maxLength={2000} rows={4}/></label>{validation&&<p role="alert">{validation}</p>}<button className="world-primary" disabled={busy||done}>{done?'Saved for today':kind==='mood'?'Share check-in, grow together':'Save our moment'}</button><p className="world-note">Check-ins add 5 points once per partner each UTC day. Answering today’s question together adds 10 points once. There is no streak to lose.</p></form><h3>Little things we kept</h3><div className="world-journal">{world.moments.length?world.moments.filter(m=>m.kind!=='date').map(m=><article key={m.id}><time>{new Date(m.created_at).toLocaleDateString()}</time><h4>{m.user_id===world.user_id?'You':'Your partner'} shared {m.kind==='bucket'?'a future wish':m.kind==='mood'?'a check-in':m.kind}</h4><p>{m.body}</p>{m.user_id===world.user_id&&<button onClick={()=>{if(confirm('Remove this note? Its earned growth stays.'))void act('delete_moment',{id:m.id})}} disabled={busy}>Remove my note</button>}</article>):<p>Your first shared moment belongs here.</p>}</div></>}
function Dates({world,act,busy}:{world:World;act:Act;busy:boolean}){const dates=world.moments.filter(m=>m.kind==='date');return <><p>A little time set aside for us. Plan something lovely, then start your call from Nearly whenever you’re ready.</p><form onSubmit={async e=>{e.preventDefault();const f=new FormData(e.currentTarget);const form=e.currentTarget;if(await act('moment',{kind:'date',body:f.get('theme'),title:f.get('title'),event_date:new Date(String(f.get('date'))).toISOString()}))form.reset()}}><label>A name for our date<input name="title" required maxLength={120} placeholder="Friday, just us"/></label><label>Our atmosphere<select name="theme">{['Romantic picnic','Beach sunset','Cozy fireplace','Stargazing','Coffee shop','Movie night','Rainy evening','Winter cabin'].map(t=><option key={t}>{t}</option>)}</select></label><label>When shall we meet?<input type="datetime-local" name="date" required/></label><button className="world-primary" disabled={busy}>Plan our date</button></form><h3>Our next little hellos</h3>{dates.length?dates.map(d=><article className="world-date" key={d.id}><CalendarDays/><div><h4>{d.title}</h4><p>{d.body}</p><time>{d.event_date?new Date(d.event_date).toLocaleString():''}</time>{d.event_date&&<small>{Math.max(0,Math.ceil((Date.parse(d.event_date)-Date.now())/86400000))} days to go</small>}</div><button onClick={()=>go(d.body==='Movie night'?'entertainment':'prompts')}>Start together</button></article>):<p>No dates planned yet. A quiet half hour counts too.</p>}</>}
function Memories({world}:{world:World}){const [query,setQuery]=useState(''),[selected,setSelected]=useState<World['memories'][number]|null>(null),[url,setUrl]=useState(''),[error,setError]=useState('');useEffect(()=>{let current=true;setUrl('');setError('');if(selected?.image_path)void supabase.storage.from('grove-images').createSignedUrl(selected.image_path,300).then(({data,error})=>{if(!current)return;if(error)setError('The private photo could not load. Please try again.');else setUrl(data.signedUrl)});return()=>{current=false}},[selected]);return <><p>Photo seeds and notes, kept just between the two of you.</p><label>Find a memory<input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search our memories"/></label><div className="world-memory-list">{world.memories.filter(m=>(m.title+' '+m.note).toLowerCase().includes(query.toLowerCase())).map(m=><button key={m.id} onClick={()=>setSelected(m)}><Images/><span>{m.title}<small>{new Date(m.memory_date+'T12:00:00').toLocaleDateString()}</small></span></button>)}</div>{!world.memories.length&&<p>No memory seeds yet. Plant your first one in the grove.</p>}{selected&&<article className="world-memory-open"><h3>{selected.title}</h3>{url&&<a href={url} target="_blank" rel="noopener noreferrer"><img src={url} alt={selected.title}/></a>}{error&&<p role="alert">{error}</p>}<p>{selected.note}</p><button onClick={()=>setSelected(null)}>Close memory</button></article>}<button className="world-primary" onClick={()=>go('grove')}>Plant a memory seed</button><button onClick={()=>go('memories')}>Open our full scrapbook</button></>}
