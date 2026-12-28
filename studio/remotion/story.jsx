import React from "react";
import {AbsoluteFill, Composition, registerRoot, useCurrentFrame, interpolate, Easing} from "remotion";

const Story = ({distance, pace, time, kcal}) => {
  const frame = useCurrentFrame();
  const reveal = start => interpolate(frame,[start,start+32],[0,1],{
    easing:Easing.out(Easing.cubic),extrapolateLeft:"clamp",extrapolateRight:"clamp"
  });
  const a = reveal(0);
  return <AbsoluteFill style={{background:"#101010",color:"#fff",fontFamily:"Oswald, Arial, sans-serif",fontWeight:700}}>
    <div style={{position:"absolute",left:135,top:460,width:790,height:820,overflow:"hidden",
      borderRadius:56,border:"2px solid #ffffff44",background:"#ffffff0d",boxShadow:"inset 0 2px 6px #ffffff25,0 30px 60px #0007",
      opacity:a,transform:'translateY('+((1-a)*55)+'px)'}}>
      <div style={{position:"absolute",left:reveal(18)*1200-300,top:0,height:"100%",width:180,background:"#ffffff08",transform:"skewX(-20deg)"}}/>
      <div style={{padding:58,fontSize:42}}>STRAVA</div>
      <div style={{textAlign:"center",fontSize:126,opacity:reveal(6)}}>{distance}</div>
      {[["ТЕМП",pace],["ВРЕМЯ",time],["КАЛОРИИ",kcal]].map(([label,value],i)=>
        <div key={label} style={{display:"flex",justifyContent:"space-between",alignItems:"center",margin:"0 58px",height:132,borderTop:"1px solid #ffffff33",opacity:reveal(14+i*6)}}>
          <span style={{color:"#aaa",fontSize:36}}>{label}</span><span style={{fontSize:58}}>{value}</span>
        </div>)}
    </div>
  </AbsoluteFill>;
};
registerRoot(()=> <Composition id="Story" component={Story} width={1080} height={1920} fps={60} durationInFrames={225}
  defaultProps={{distance:"2,20 КМ",pace:"4:38 /КМ",time:"10:12",kcal:"164 ККАЛ"}}/>);
