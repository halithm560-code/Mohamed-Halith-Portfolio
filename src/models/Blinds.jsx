import React,{useEffect,useState} from 'react';
import {useSpring,a} from '@react-spring/three';
import {SocialContent} from '../components/PortfolioContent';
export function Blinds({materials,nodes,setItems}){
 const [label,setLabel]=useState(false);const ani=useSpring({rot:label?[0,0,0]:[.2,0,0],config:{mass:.1,tension:200,friction:10}});
 useEffect(()=>{document.body.style.cursor=label?'pointer':'auto'},[label]);
 return <group><group onPointerEnter={()=>setLabel(true)} onPointerLeave={()=>setLabel(false)} onClick={()=>setItems(<SocialContent/>)}><mesh visible={false} material={materials.Material} geometry={nodes.Blinds_HitBox.geometry}/></group>{Array(25).fill(undefined).map((m,i)=><a.mesh key={i} material={materials.Default_White} geometry={nodes.Blinds.geometry} position={[-.05,.68+(i-1)/40,-.95]} rotation={ani.rot}/>)}<mesh material={materials.Default_White} geometry={nodes.Top.geometry}/><mesh material={materials.Default_White} geometry={nodes.Bottom.geometry}/><mesh material={materials.Default_White} geometry={nodes.StringL.geometry}/><mesh material={materials.Default_White} geometry={nodes.StringR.geometry}/><group visible={label}><mesh material={materials.Default_Color} geometry={nodes.Blinds_Label_1.geometry}/><mesh material={materials.Default_White} geometry={nodes.Blinds_Label_2.geometry}/><mesh material={materials.Default_Color} geometry={nodes.Blinds_Text.geometry} position={[-.54,1.02,-.89]} rotation={[Math.PI/2,0,0]}><mesh material={materials.Default_Color} geometry={nodes.Blinds_CTV.geometry} position={[.01,0,.04]}/></mesh></group></group>;
}
