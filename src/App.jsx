import React,{Suspense,useRef,useState} from 'react';
import {Canvas} from '@react-three/fiber';
import {EffectComposer,Noise} from '@react-three/postprocessing';
import {useDetectGPU} from '@react-three/drei';
import {Mail,Phone,Linkedin,Download,Menu,X} from 'lucide-react';
import {Loader} from './components/Loader';
import {CustomCamera} from './components/Camera';
import {Overlay} from './components/Overlay';
import Models from './Models';
import {AboutContent,SkillsContent,ProjectsContent,ExperienceContent,AchievementsContent,ContactContent,SocialContent} from './components/PortfolioContent';
import './App.css';

export default function App(){
 const [overlayOpen,setOverlayOpen]=useState(false);const [overlayContent,setOverlayContent]=useState(null);const [menuOpen,setMenuOpen]=useState(false);const overlayItems=useRef([]);const gpu=useDetectGPU();
 const show=(content)=>{setOverlayContent(content);setOverlayOpen(true);setMenuOpen(false)};
 const setItems=(items)=>{overlayItems.current=items;setOverlayContent(items);setOverlayOpen(true)};
 const nav=[['About',<AboutContent/>],['Skills',<SkillsContent/>],['Projects',<ProjectsContent/>],['Experience',<ExperienceContent/>],['Achievements',<AchievementsContent/>],['Contact',<ContactContent/>]];
 return <main className="app-shell">
  <Canvas dpr={[1,2]} camera={{position:[0,2,4]}} gl={{antialias:true,alpha:false}}><ambientLight intensity={.9}/><directionalLight intensity={.5}/><Suspense fallback={<Loader/>}><Models setItems={setItems}/></Suspense>{gpu?.tier>2&&<EffectComposer><Noise opacity={.01}/></EffectComposer>}<CustomCamera/></Canvas>
  <header className="topbar"><a className="brand" href="#home" onClick={(e)=>{e.preventDefault();setOverlayOpen(false)}}><span>MH</span><span>Mohamed Halith S<small>Mechanical Engineering · CAD · Innovation</small></span></a><button className="menu-toggle" aria-label="Toggle navigation" onClick={()=>setMenuOpen(!menuOpen)}>{menuOpen?<X/>:<Menu/>}</button><nav className={menuOpen?'nav-links open':'nav-links'}>{nav.map(([label,content])=><button key={label} onClick={()=>show(content)}>{label}</button>)}</nav></header>
  <aside className="hint"><span className="hint-dot"/> Explore the room — click objects to discover my portfolio</aside>
  <div className="quick-actions"><a href="/resume.pdf" download="Mohamed_Halith_S_Resume.pdf" aria-label="Download resume"><Download/></a><a href="mailto:halithm560@gmail.com?subject=Portfolio%20Contact" aria-label="Email"><Mail/></a><a href="tel:+919092848112" aria-label="Call"><Phone/></a><a href="https://linkedin.com/in/mohamed-halith-s08" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin/></a></div>
  <Overlay overlayOpen={overlayOpen} setOverlayOpen={setOverlayOpen}>{overlayContent}</Overlay>
  <footer className="footer-note">Designed as an interactive 3D portfolio · Built with React, Three.js and Vite</footer>
 </main>;
}
