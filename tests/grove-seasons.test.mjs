import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createRequire} from 'node:module';
const require=createRequire(new URL('../grove-app/package.json',import.meta.url));
const ts=require('typescript');
const source=readFileSync(new URL('../grove-app/lib/scene.ts',import.meta.url),'utf8');
const compiled=ts.transpileModule(source,{compilerOptions:{module:ts.ModuleKind.ES2022}}).outputText;
const {gardenMoment,particleBudget}=await import('data:text/javascript;base64,'+Buffer.from(compiled).toString('base64'));
test('calendar season boundaries, including New Year and leap day',()=>{
 for(const year of [2024,2026,2027])for(let month=0;month<12;month++){
  const expected=['winter','winter','spring','spring','spring','summer','summer','summer','autumn','autumn','autumn','winter'][month];
  for(const day of [1,new Date(year,month+1,0).getDate()])assert.equal(gardenMoment(new Date(year,month,day,12)).season,expected);
 }
});
test('daylight boundaries are independent of season',()=>{
 for(const month of [0,3,6,9])for(const [hour,phase,dark]of [[0,'night',true],[5,'sunrise',false],[8,'day',false],[17,'golden',false],[19,'dusk',true],[21,'night',true],[23,'night',true]])assert.deepEqual(gardenMoment(new Date(2026,month,15,hour)),{season:['winter','spring','summer','autumn'][month/3],phase,dark});
});
test('mobile budgets and reduced motion are bounded',()=>{
 assert.equal(particleBudget(390,false),22);assert.equal(particleBudget(768,false),38);assert.equal(particleBudget(1400,false),60);
 for(const width of [320,600,1000,3840])assert.equal(particleBudget(width,true),0);
});
