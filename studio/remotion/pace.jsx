import React from 'react';
import {registerRoot,Composition,useCurrentFrame,AbsoluteFill,staticFile} from 'remotion';
const pi=Math.PI,s=Math.sin,c=Math.cos,cl=x=>Math.min(1,Math.max(0,x)),e=x=>cl(x)**2*(3-2*cl(x));
function Runner({t}){
 const a=t*pi*2*1.52, y=774-17*c(2*a),X=514;
 function limb(i,leg){
 let b=a+i*pi,A=leg?.18+.85*s(b):-.27-.84*s(b), B=leg? A-.38-1.6*(.5+.5*c(b)):A+1.55+.18*c(b);
 let x=X+(leg?0:38),h=y-(leg?0:151),l=leg?142:97,r=leg?148:98;
 let k=x+l*s(A),j=h+l*c(A),p=k+r*s(B),q=j+r*c(B),foot=Math.max(-1.28,Math.min(.38,B*.67));
 return <g stroke={i?'#fbfbfb':'#939393'} fill="none" strokeLinecap="round" strokeLinejoin="round">
 <path d={'M'+x+' '+h+' L'+k+' '+j+' L'+p+' '+q} strokeWidth={leg?27:18}/>
 {leg&&<path d={'M'+(p-5)+' '+q+' l'+(54*c(foot))+' '+(-54*s(foot))} strokeWidth="19"/>}
 <circle cx={k} cy={j} r={leg?8:5} fill="#222" strokeWidth="3"/></g>}
 return <g>{limb(0,true)}{limb(0,false)}<path d={'M514 '+y+' Q521 '+(y-80)+' 552 '+(y-151)+' l22 -29'} stroke="#eee" strokeWidth="40" fill="none" strokeLinecap="round"/><ellipse cx={590} cy={y-213} rx="34" ry="42" transform={'rotate(18 590 '+(y-213)+')'} fill="#fff"/>{limb(1,true)}{limb(1,false)}</g>
}
const Film=()=>{
let f=useCurrentFrame(),t=f/60,v=e((f-8)/42),q=e(f/24),z=1+.025*s(2*t);
return <AbsoluteFill style={{background:'#101010',color:'white',fontFamily:'Os',textAlign:'center'}}><style>{'@font-face{font-family:Os;src:url('+staticFile('b.ttf')+')}'}</style>
<svg width="1080" height="1920">
<defs><linearGradient id="glass" x2="0.7" y2="1"><stop stopColor="#424242"/><stop offset=".37" stopColor="#1c1c1c"/><stop offset=".74" stopColor="#101010"/><stop offset="1" stopColor="#363636"/></linearGradient></defs>
{Array.from({length:28},(_,i)=><path key={i} d={`M-50 ${1120+i*32} Q${420+180*s(t)} ${1510+i*32} 1140 ${885+i*34+100*s(t+i*.05)}`} stroke="#292929" strokeWidth="2" fill="none"/>)}
<g transform={`translate(530 760) scale(${z}) translate(-530 -760)`}>
<circle cx="530" cy="760" r="385" fill="url(#glass)" stroke="#888" strokeWidth="2"/>
{Array.from({length:120},(_,i)=><path key={i} transform={`rotate(${i*3} 530 760)`} d={'M530 388 v'+(i%5?10:21)} stroke={i/120<t/3.3?'white':'#757575'} strokeWidth={i%5?2:4}/>)}
<circle cx="530" cy="760" r="384" fill="none" stroke="white" strokeWidth="5" strokeDasharray={2413*cl(t/3.3)+' 2500'} transform="rotate(-90 530 760)"/>
<circle cx={530+384*s(t*2*pi/3.3)} cy={760-384*c(t*2*pi/3.3)} r="9" fill="#fff"/>
<g opacity={q}>{[5,3,1,0].map((i)=><g key={i} transform={'translate('+(-i*20)+' 0)'} opacity={i?.046+.13/i:1}><Runner t={t-i*.023}/></g>)}</g>
</g></svg>
<div style={{position:'absolute',top:269,width:1080,fontSize:38,letterSpacing:8,opacity:q}}>ДНЕВНИК МАРАФОНЦА</div>
<div style={{position:'absolute',left:155,width:750,top:1190+50*(1-v),height:280,opacity:v,background:'rgba(30,30,30,.77)',backdropFilter:'blur(11px)',borderRadius:73,border:'2px solid #888',boxShadow:'inset 1px 3px 6px #ffffff66,inset -2px -2px 8px #ffffff44,0 20px 34px #0009',overflow:'hidden'}}><div style={{fontSize:35,letterSpacing:7,color:'#ccc',marginTop:23}}>СРЕДНИЙ ТЕМП</div><div style={{fontSize:152,lineHeight:1.18,transform:'skewX(-6deg)'}}>4:38 <span style={{fontSize:60}}>МИН/КМ</span></div><div style={{position:'absolute',top:-70,left:-400+e((t-.45)/2)*1400,width:240,height:450,transform:'skewX(-26deg)',background:'linear-gradient(90deg,transparent,#ffffff16,transparent)'}}/></div></AbsoluteFill>};
registerRoot(()=> <Composition id="Pace" component={Film} durationInFrames={204} width={1080} height={1920} fps={60}/>)
