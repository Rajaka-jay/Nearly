import type {ReactNode} from 'react';
/** Small, replaceable garden props; positions remain server-owned records. */
export default function GardenDecoration({type}:{type:string}){
 const drawings:Record<string,ReactNode>={
  bench:<><path d="M13 31h54v13H13zM17 15h46v13H17z" fill="#bc8f68"/><path d="M19 44v19m42-19v19M10 28v16m60-16v16" stroke="#70513b" strokeWidth="5"/></>,
  lantern:<><path d="M35 15v-5q5-8 10 0v5M25 23l15-11 15 11v35l-15 9-15-9z" fill="#705336"/><path d="M29 27h22v26H29z" fill="#ffdf90"/><path d="M40 29v23" stroke="#bd8f45"/><circle cx="40" cy="42" r="6" fill="#fff5c8"/></>,
  blanket:<><path d="M7 28 57 17 76 56 25 69Z" fill="#f2d9bf"/><path d="m20 25 18 39m-3-42 18 39M14 41l50-11M20 54l50-12" stroke="#c98189" strokeWidth="8" opacity=".65"/><path d="M42 31q0-25 20-10v11" stroke="#8d6a46" strokeWidth="4" fill="none"/><path d="M38 29h29l-3 22H41Z" fill="#bb915f"/></>,
  swing:<><path d="M13 68 23 8h35l13 60M21 12h38" stroke="#8b6746" strokeWidth="5" fill="none"/><g className="swing-seat"><path d="m31 12-1 39m19-39 2 39" stroke="#d7c49a" strokeWidth="2"/><path d="M24 50h34v7H24Z" fill="#bb895d"/></g></>,
  flowers:<>{[18,39,60].map((x,i)=><g key={x}><path d={`M${x} 64v-${25+i*7}`} stroke="#6d8b4d" strokeWidth="3"/><path d={`M${x} 56q-15-16-15-4q7 7 15 4`} fill="#8ba26c"/><g fill={i===1?'#e8b77c':'#eaa8b3'}>{[0,72,144,216,288].map(a=><ellipse key={a} cx={x} cy={25-i*3} rx="5" ry="9" transform={`rotate(${a} ${x} ${32-i*3})`}/>)}</g><circle cx={x} cy={32-i*3} r="4" fill="#fff1ba"/></g>)}</>,
  stars:<><path d="M5 16q35 36 70 0" stroke="#786448" fill="none"/>{[16,31,48,65].map((x,i)=><path key={x} d="m0-7 2 5 6 1-5 3 1 6-4-3-5 3 2-6-5-3 6-1z" transform={`translate(${x} ${i===0||i===3?28:39})`} fill="#ffe2a0"/>)}</>,
  frame:<><path d="M17 10h47v53H17z" fill="#b58a65"/><path d="M22 15h37v42H22z" fill="#efe5d3"/><path d="m23 49 12-19 12 13 11-8v21H23" fill="#9aac8b"/><circle cx="48" cy="25" r="5" fill="#edc599"/></>,
  pumpkin:<><path d="m42 26 3-13" stroke="#6b8255" strokeWidth="5"/><ellipse cx="40" cy="47" rx="28" ry="22" fill="#d89b5b"/><ellipse cx="40" cy="47" rx="15" ry="22" fill="#e6ae6f"/><path d="M39 27v40" stroke="#c98951" strokeWidth="2"/></>,
  snowman:<><circle cx="40" cy="52" r="22" fill="#e9f0ef"/><circle cx="40" cy="24" r="15" fill="#f5f6f0"/><path d="M25 35h30v8H25Z" fill="#ba8998"/><path d="m41 24 12 4-12 3" fill="#d6a071"/><circle cx="35" cy="20" r="1.7" fill="#665565"/><path d="m20 48-15-9m55 9 15-9" stroke="#a08a74" strokeWidth="3"/>{[49,57].map(y=><circle key={y} cx="40" cy={y} r="2" fill="#817586"/>)}</>,
  kite:<><path d="m40 7 21 25-20 26-22-25Z" fill="#c7a7c8"/><path d="m40 7 1 51M19 33h42" stroke="#f5e5cb" strokeWidth="2"/><path d="M41 58q-18 7-4 16" fill="none" stroke="#96816d" strokeWidth="2"/><path d="m30 61 9 3-7 7" fill="#dcb1a6"/></>,
  lemonade:<><path d="M16 20h48v9H16ZM19 28h5v39h-5m37-39h5v39h-5" fill="#a98561"/><path d="M13 9h54v14H13Z" fill="#eed1a0"/><path d="M17 45h47v22H17Z" fill="#c7a57a"/><path d="M30 31h16l-2 14H32Z" fill="#edce83"/><path d="m37 32 7-10" stroke="#a5b3a0" strokeWidth="2"/><circle cx="51" cy="40" r="5" fill="#f2d58c"/></>,
  fence:<><path d="M9 29h62v7H9Zm0 20h62v7H9Z" fill="#bd9a76"/>{[16,40,64].map(x=><path key={x} d={`M${x-4} 65V20l4-7 4 7v45Z`} fill="#d9b998"/>)}</>,
  statue:<><path d="M22 57h36v9H22Zm5-9h26v10H27Z" fill="#b9b2b0"/><path d="M40 43C6 24 30 4 40 20 51 4 75 24 40 43Z" fill="#d8c4c8" stroke="#ad959e" strokeWidth="2"/></>
 };
 return <svg viewBox="0 0 80 80" className={'garden-prop prop-'+type} aria-hidden="true">{drawings[type]||drawings.flowers}</svg>;
}

