import{MAPS}from'./maps.js';import{squad,alive}from'./units.js';import{rng}from'./rng.js';import{enemyTurn}from'./ai.js';
export function createWorld(seed=1){return{seed,random:rng(seed),mapIndex:0,round:1,phase:'TITLE',players:[],enemies:[],selected:null,cursor:{x:4,y:3},terrain:null,feed:'',preview:null,anim:0,summary:false}}
export function begin(s,index=0){const m=MAPS[index];s.mapIndex=index;s.round=1;s.phase='PLAYER';s.players=squad();s.enemies=m.enemies.map(u=>({...u}));s.terrain=m.terrain;s.selected='u2';s.cursor={x:5,y:3};s.feed='LANCER selected · MARK a hostile to expose it';s.summary=false}
export function actEnd(s){if(alive(s.enemies).length===0){s.phase=s.mapIndex===MAPS.length-1?'WIN':'CLEAR';s.feed=s.phase==='WIN'?'ALL RELAYS DARK · OPERATION COMPLETE':'SITE SECURED · squad extraction ready';return}enemyTurn(s,s.random);if(s.phase==='LOSE')s.feed='SQUAD LOST · operation failed'}
export function nextMap(s){begin(s,s.mapIndex+1)}
