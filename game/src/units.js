import {CLASS} from './config.js';
export function squad(){return[{id:'u1',type:'vanguard',x:1,y:2,hp:10,max:10,ap:2},{id:'u2',type:'lancer',x:1,y:4,hp:8,max:8,ap:2},{id:'u3',type:'medic',x:0,y:3,hp:8,max:8,ap:2},{id:'u4',type:'scout',x:2,y:6,hp:7,max:7,ap:2}]}
export function stats(u){return CLASS[u.type]||({raider:{hp:7,move:3,range:3,dmg:2,color:'#e67763',label:'RAIDER',shape:'wedge'},sentry:{hp:6,move:2,range:4,dmg:3,color:'#cf746d',label:'SENTRY',shape:'bar'},brute:{hp:11,move:2,range:1,dmg:4,color:'#b9544e',label:'BREAKER',shape:'diamond'}}[u.type])}
export function alive(a){return a.filter(u=>u.hp>0)}
