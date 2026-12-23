import React,{useEffect,useState} from 'react';
import {useSpring,a} from '@react-spring/three';
import {SkillsContent} from '../components/PortfolioContent';
export function Lamp({materials,nodes,setItems}){
 const [label,setLabel]=useState(false),[active,setActive]=useState(false);
 const sProps=useSpring({pos:active?[0,0,0]:[0,1,0],rot:active?[0,0,0]:[0,Math.PI,0],config:{mass:5,tension:400,friction:150}});
 const ani=useSpring({rot:label?[.2,0,0]:[0,0,0],config:{mass:.1,tension:50,friction:10}});
 useEffect(()=>{setActive(true)},[]);useEffect(()=>{document.body.style.cursor=label?'pointer':'auto'},[label]);
 return <a.group position={sProps.pos}><a.group onPointerEnter={()=>setLabel(true)} onPointerLeave={()=>setLabel(false)} onClick={()=>setItems(<SkillsContent/>)} position={[-.71,.66,.22]} rotation={sProps.rot}><mesh material={materials.Default_Color} geometry={nodes.Body_1.geometry}/><mesh material={materials.Default_White} geometry={nodes.Body_2.geometry}/><mesh visible={false} material={materials.Material} geometry={nodes.Lamp_HitBox.geometry} position={[.71,-.66,-.22]}/><a.group position={[0,.06,.03]} rotation={ani.rot}><mesh material={materials.Default_Color} geometry={nodes.Hood_1.geometry}/><mesh material={materials.Default_White} geometry={nodes.Hood_2.geometry}/></a.group><group position={[.71,-.66,-.22]} visible={label}><mesh material={materials.Default_Color} geometry={nodes.Lamp_Label_1.geometry}/><mesh material={materials.Default_White} geometry={nodes.Lamp_Label_2.geometry}/><mesh material={materials.Default_Color} geometry={nodes.Lamp_Text.geometry} position={[-.68,.88,.09]} rotation={[Math.PI/2,0,-Math.PI/2]}><mesh material={materials.Default_Color} geometry={nodes.Lamp_CTV.geometry} position={[-.02,0,.03]}/></mesh></group></a.group></a.group>;
}
