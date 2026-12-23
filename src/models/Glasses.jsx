import React, { useEffect, useState } from 'react';
import { useSpring, a } from '@react-spring/three';
import { AboutContent } from '../components/PortfolioContent';
export function Glasses({ materials, nodes, setItems }) {
 const [label,setLabel]=useState(false); const [active,setActive]=useState(false);
 const sProps=useSpring({pos:active?[0,0,0]:[0,1,0],config:{mass:5,tension:400,friction:150}});
 const ani=useSpring({pos:label?[0,.01,0]:[0,0,0],config:{mass:.1,tension:50,friction:10}});
 useEffect(()=>{const t=setTimeout(()=>setActive(true),100);return()=>clearTimeout(t)},[]);
 useEffect(()=>{document.body.style.cursor=label?'pointer':'auto'},[label]);
 return <a.group position={sProps.pos}><mesh material={materials.Material} geometry={nodes.Glasses_HitBox.geometry} visible={false} onPointerEnter={()=>setLabel(true)} onPointerLeave={()=>setLabel(false)} onClick={()=>setItems(<AboutContent/>)} /><a.group position={ani.pos}><mesh material={materials.Default_White} geometry={nodes.Glasses_1.geometry}/><mesh material={materials.Default_Color} geometry={nodes.Glasses_2.geometry}/></a.group><group position={[0,.01,0]} visible={label}><mesh material={materials.Default_Color} geometry={nodes.Glasses_Label_1.geometry}/><mesh material={materials.Default_White} geometry={nodes.Glasses_Label_2.geometry}/><mesh material={materials.Default_Color} geometry={nodes.Glasses_Text.geometry} position={[-.72,.69,-.43]} rotation={[Math.PI/2,0,-Math.PI/2]}><mesh material={materials.Default_Color} geometry={nodes.Glasses_CTV.geometry} position={[-.01,0,.04]}/></mesh></group></a.group>;
}
