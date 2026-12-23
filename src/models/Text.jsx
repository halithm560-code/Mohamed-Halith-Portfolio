import React from 'react';
import { Text } from '@react-three/drei';
export function TextHeaders(){
 return <group>
  <Text fontSize={.105} color="#6d5aef" anchorX="left" anchorY="middle" position={[-.83,1.18,.73]} rotation={[Math.PI/2,0,-Math.PI/2]}>HELLO</Text>
  <Text fontSize={.105} color="#6d5aef" anchorX="left" anchorY="middle" position={[-.83,.95,.14]} rotation={[Math.PI/2,0,-Math.PI/2]}>I'M HALITH</Text>
  <Text fontSize={.085} color="#6d5aef" anchorX="left" anchorY="middle" position={[-.83,.87,.14]} rotation={[Math.PI/2,0,-Math.PI/2]}>MECHANICAL ENGINEER</Text>
  <Text fontSize={.08} color="#6d5aef" anchorX="center" anchorY="middle" position={[.21,.41,-.9]} rotation={[1.56,0,0]}>LOOK AROUND</Text>
 </group>;
}
